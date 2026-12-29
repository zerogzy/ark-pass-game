// 打包安卓 APP，不依赖 Gradle：需要 JDK 17 以上，以及安卓 SDK 的 platforms/android-35 和 build-tools/35.0.0。
// 用法：node android/build.mjs <游戏网址> <签名文件> [更新说明]
//   例：node android/build.mjs https://example.com/_v024/minigames/pass/ D:/keys/ark-pass.keystore "修复若干问题"
// 产物是安装包和 release.json，两个文件一起放进服务器的 data/app/ 就算发布。
// 签名密码从环境变量 ARK_KEYSTORE_PASSWORD 读取；签名文件不存在时会新建一个。
// 同一个 APP 的每次更新都必须用同一个签名文件，丢了就只能让玩家卸载重装。
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const VERSION_NAME = '1.31.0';
const VERSION_CODE = 37;
const MIN_SDK = '26';
const TARGET_SDK = '35';

const here = path.dirname(fileURLToPath(import.meta.url));
const [site, keystore, notes = ''] = process.argv.slice(2);
const password = process.env.ARK_KEYSTORE_PASSWORD || '';
if (!site || !keystore || password.length < 6) {
  console.error('用法：ARK_KEYSTORE_PASSWORD=至少六位 node android/build.mjs <游戏网址> <签名文件> [更新说明]');
  process.exit(1);
}
const url = new URL(site);
if (!['http:', 'https:'].includes(url.protocol)) throw new Error('游戏网址要以 http:// 或 https:// 开头');

const sdk = process.env.ANDROID_HOME || path.join(os.homedir(), process.platform === 'win32' ? 'AppData/Local/Android/Sdk' : 'Android/Sdk');
const tools = path.join(sdk, 'build-tools', '35.0.0');
const platform = path.join(sdk, 'platforms', 'android-35', 'android.jar');
const exe = (name) => path.join(tools, process.platform === 'win32' ? `${name}.exe` : name);
const run = (command, ...args) => execFileSync(command, args, { stdio: 'inherit' });

// 安卓打包工具不认中文路径，所以拷到系统临时目录里打包。
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-pass-'));
for (const name of ['res', 'assets', 'src', 'AndroidManifest.xml']) fs.cpSync(path.join(here, name), path.join(out, name), { recursive: true });
for (const dir of ['gen/res/values', 'gen/res/xml', 'java', 'classes', 'dex']) fs.mkdirSync(path.join(out, dir), { recursive: true });

// 网址只在打包时写入，不进仓库。http 站点只对这一个域名放行明文连接。
const xml = (text) => text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
fs.writeFileSync(path.join(out, 'gen/res/values/site.xml'), `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="home_url" translatable="false">${xml(url.href)}</string>
    <string name="version" translatable="false">${VERSION_NAME}</string>
    <integer name="version_code">${VERSION_CODE}</integer>
</resources>
`);
fs.writeFileSync(path.join(out, 'gen/res/xml/network.xml'), `<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
    <base-config cleartextTrafficPermitted="false" />${url.protocol === 'http:' ? `
    <domain-config cleartextTrafficPermitted="true"><domain includeSubdomains="false">${xml(url.hostname)}</domain></domain-config>` : ''}
</network-security-config>
`);

const file = (name) => path.join(out, name);
run(exe('aapt2'), 'compile', '--dir', file('res'), '-o', file('res.zip'));
run(exe('aapt2'), 'compile', '--dir', file('gen/res'), '-o', file('gen.zip'));
run(exe('aapt2'), 'link', '-I', platform, '--manifest', file('AndroidManifest.xml'), '-A', file('assets'),
  '--java', file('java'), '--min-sdk-version', MIN_SDK, '--target-sdk-version', TARGET_SDK,
  '--version-name', VERSION_NAME, '--version-code', String(VERSION_CODE), '-o', file('base.apk'), file('res.zip'), file('gen.zip'));
run('javac', '-encoding', 'UTF-8', '-Xlint:-options', '-nowarn', '--release', '11', '-classpath', platform, '-d', file('classes'),
  ...fs.readdirSync(file('src/app/arkpass')).map((name) => file(`src/app/arkpass/${name}`)), file('java/app/arkpass/R.java'));
const classes = fs.readdirSync(file('classes/app/arkpass')).map((name) => file(`classes/app/arkpass/${name}`));
run('java', '-cp', path.join(tools, 'lib/d8.jar'), 'com.android.tools.r8.D8', '--release', '--min-api', MIN_SDK, '--lib', platform, '--output', file('dex'), ...classes);
run('jar', 'uf0', file('base.apk'), '-C', file('dex'), 'classes.dex');
run(exe('zipalign'), '-f', '4', file('base.apk'), file('aligned.apk'));

if (!fs.existsSync(keystore)) {
  fs.mkdirSync(path.dirname(path.resolve(keystore)), { recursive: true });
  run('keytool', '-genkeypair', '-keystore', keystore, '-storetype', 'PKCS12', '-storepass:env', 'ARK_KEYSTORE_PASSWORD',
    '-alias', 'ark-pass', '-keyalg', 'RSA', '-keysize', '3072', '-validity', '18250', '-dname', 'CN=ark-pass');
  console.log(`已新建签名文件：${keystore}，请备份好它和密码`);
}
const signed = file('signed.apk');
run('java', '-jar', path.join(tools, 'lib/apksigner.jar'), 'sign', '--ks', keystore, '--ks-pass', 'env:ARK_KEYSTORE_PASSWORD', '--out', signed, file('aligned.apk'));
const apk = path.join(here, 'build', `ark-pass-${VERSION_NAME}.apk`);
fs.mkdirSync(path.dirname(apk), { recursive: true });
fs.copyFileSync(signed, apk);
fs.writeFileSync(path.join(here, 'build', 'release.json'), `${JSON.stringify({ version_code: VERSION_CODE, version_name: VERSION_NAME, file: path.basename(apk), notes }, null, 2)}\n`);
fs.rmSync(out, { recursive: true, force: true });
console.log(`完成：${apk}（${(fs.statSync(apk).size / 1024).toFixed(0)} KB）`);

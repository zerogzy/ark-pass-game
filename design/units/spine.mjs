// 离线读官方战斗模型：把 Spine 3.8 运行库（放在仓库外）装进沙箱，读 .skel / .atlas，返回骨架数据。
import fs from 'node:fs';
import vm from 'node:vm';

let core;

/** 运行库是老式全局脚本，放进独立的上下文里跑，不污染这边的全局变量。 */
export function loadRuntime(file) {
  if (core) return core;
  const box = { console, Math, Float32Array, Uint8Array, DataView, window: {}, document: {} };
  vm.createContext(box);
  vm.runInContext(`${fs.readFileSync(file, 'utf8')}\nthis.spine = spine;`, box);
  core = box.spine;
  return core;
}

/** base 是不带扩展名的路径。个别官方文件是 JSON 骨骼，按开头字符区分。 */
export function readModel(spine, base) {
  // 部件的贴图坐标按图片实际尺寸算，PNG 的宽高在文件头固定的位置。
  const picture = fs.readFileSync(`${base}.png`);
  const size = { width: picture.readUInt32BE(16), height: picture.readUInt32BE(20) };
  const atlas = new spine.TextureAtlas(fs.readFileSync(`${base}.atlas`, 'utf8'), () => ({
    setFilters() {}, setWraps() {}, dispose() {}, getImage: () => size,
  }));
  const loader = new spine.AtlasAttachmentLoader(atlas);
  const raw = fs.readFileSync(`${base}.skel`);
  const isJson = raw[0] === 0x7b;
  const reader = isJson ? new spine.SkeletonJson(loader) : new spine.SkeletonBinary(loader);
  const data = reader.readSkeletonData(isJson ? raw.toString('utf8') : new Uint8Array(raw));
  return { atlas, data };
}

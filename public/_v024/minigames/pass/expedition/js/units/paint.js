// 小人的 WebGL 部分：一个着色器、一块顶点缓冲，每个小人一次绘制。上下文丢了会重建。
import { STRIDE } from './cut.js?v=20261230-87';

const VERTEX = `
attribute vec2 spot; attribute vec2 uv; attribute vec4 color;
uniform vec2 size; varying vec2 vUv; varying vec4 vColor;
void main() {
  vUv = uv;
  vColor = color;
  gl_Position = vec4(spot.x / size.x * 2.0 - 1.0, 1.0 - spot.y / size.y * 2.0, 0.0, 1.0);
}`;
// 染色保留明暗：先把颜色压成灰度再乘目标色；闪白直接往目标色靠。两样都乘透明度，边缘不会发亮。
const FRAGMENT = `
precision mediump float;
uniform sampler2D map; uniform vec4 flash; uniform vec4 tint; uniform float alpha;
varying vec2 vUv; varying vec4 vColor;
void main() {
  vec4 c = texture2D(map, vUv) * vColor;
  float light = dot(c.rgb, vec3(0.3, 0.59, 0.11));
  c.rgb = mix(c.rgb, tint.rgb * (light * 1.3 + c.a * 0.12), tint.a);
  c.rgb = mix(c.rgb, flash.rgb * c.a, flash.a);
  gl_FragColor = c * alpha;
}`;
const CLEAR = [0, 0, 0, 0];

/** 会自己变大的顶点缓冲，整场共用。 */
export function createMesh() {
  let buffer = new ArrayBuffer(8192 * STRIDE * 4);
  const mesh = {
    floats: new Float32Array(buffer),
    whole: new Uint32Array(buffer),
    order: new Uint16Array(24576),
    vertices: 0,
    indices: 0,
    reserve(points, indices) {
      if ((mesh.vertices + points) * STRIDE > mesh.floats.length) {
        const old = mesh.whole;
        buffer = new ArrayBuffer(old.length * 8);
        mesh.floats = new Float32Array(buffer);
        mesh.whole = new Uint32Array(buffer);
        mesh.whole.set(old);
      }
      if (mesh.indices + indices > mesh.order.length) {
        const wider = new Uint16Array(mesh.order.length * 2);
        wider.set(mesh.order);
        mesh.order = wider;
      }
      return mesh;
    },
    /** 一张摆正的图：影子、整块合成用。 */
    quad(x, y, width, height, color = 0xffffffff, flip = false) {
      mesh.reserve(4, 6);
      const base = mesh.vertices;
      [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([u, v], i) => {
        const at = (base + i) * STRIDE;
        mesh.floats.set([x + width * u, y + height * v, u, flip ? 1 - v : v], at);
        mesh.whole[at + 4] = color;
      });
      mesh.order.set([base, base + 1, base + 2, base, base + 2, base + 3], mesh.indices);
      mesh.vertices += 4;
      mesh.indices += 6;
      return 6;
    },
  };
  return mesh;
}

/** 脚下的影子：一小块柔边椭圆，拉到需要的大小。 */
function shadowPicture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const pen = canvas.getContext('2d');
  const fade = pen.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade.addColorStop(0, 'rgba(0,0,0,.42)');
  fade.addColorStop(0.55, 'rgba(0,0,0,.26)');
  fade.addColorStop(1, 'rgba(0,0,0,0)');
  pen.fillStyle = fade;
  pen.fillRect(0, 0, 64, 64);
  return canvas;
}

export function createPainter(canvas) {
  const options = { alpha: true, premultipliedAlpha: true, antialias: true, depth: false, stencil: false, powerPreference: 'high-performance' };
  const gl = canvas.getContext('webgl2', options) || canvas.getContext('webgl', options);
  if (!gl) return null;
  const modern = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;
  let kit = null;

  function shader(type, text) {
    const one = gl.createShader(type);
    gl.shaderSource(one, text);
    gl.compileShader(one);
    return one;
  }

  function build() {
    const program = gl.createProgram();
    gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
    ['spot', 'uv', 'color'].forEach((name, i) => gl.bindAttribLocation(program, i, name));
    gl.linkProgram(program);
    gl.useProgram(program);
    const at = Object.fromEntries(['size', 'map', 'flash', 'tint', 'alpha'].map((name) => [name, gl.getUniformLocation(program, name)]));
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    [[2, gl.FLOAT, false, 0], [2, gl.FLOAT, false, 8], [4, gl.UNSIGNED_BYTE, true, 16]].forEach(([count, type, whole, from], i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, count, type, whole, STRIDE * 4, from);
    });
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    kit = { at, layer: null, shadow: null };
    kit.shadow = painter.texture(shadowPicture());
  }

  /** 半透明的小人先整个画到这一层，再一次叠上去，不然会透出里面重叠的部件。 */
  function layer() {
    if (kit.layer?.width === canvas.width && kit.layer.height === canvas.height) return kit.layer;
    if (kit.layer) {
      gl.deleteTexture(kit.layer.texture);
      gl.deleteFramebuffer(kit.layer.frame);
    }
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    smooth(gl.LINEAR);
    const frame = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    kit.layer = { texture, frame, width: canvas.width, height: canvas.height };
    return kit.layer;
  }

  function smooth(small) {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, small);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  function strip({ texture, first, count, flash = CLEAR, tint = CLEAR, alpha = 1 }) {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform4fv(kit.at.flash, flash);
    gl.uniform4fv(kit.at.tint, tint);
    gl.uniform1f(kit.at.alpha, alpha);
    gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, first * 2);
  }

  const painter = {
    build,
    lost: () => gl.isContextLost(),
    shadow: () => kit.shadow,

    /** 缩得小的时候靠多级贴图，不闪不糊；老的 WebGL 只有边长是 2 的幂才能用。 */
    texture(picture) {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
      const levels = modern || (Math.log2(picture.width) % 1 === 0 && Math.log2(picture.height) % 1 === 0);
      if (levels) gl.generateMipmap(gl.TEXTURE_2D);
      smooth(levels ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      return texture;
    },
    drop: (texture) => gl.deleteTexture(texture),
    /** 离开作战就把大块显存还回去，不等浏览器回收。上下文留着，同一个画布还能再用。 */
    destroy() {
      gl.deleteTexture(kit.shadow);
      if (!kit.layer) return;
      gl.deleteTexture(kit.layer.texture);
      gl.deleteFramebuffer(kit.layer.frame);
      kit.layer = null;
    },

    /** strips 按先后画；ghost 是半透明小人的整块合成，first 指向盖满全场的方块。 */
    draw(mesh, strips, width, height) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(kit.at.size, width, height);
      gl.bufferData(gl.ARRAY_BUFFER, mesh.whole.subarray(0, mesh.vertices * STRIDE), gl.DYNAMIC_DRAW);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.order.subarray(0, mesh.indices), gl.DYNAMIC_DRAW);
      const ghosts = strips.some((one) => one.ghost) && layer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      for (const one of strips) {
        if (!one.ghost) {
          strip(one);
          continue;
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER, ghosts.frame);
        gl.clear(gl.COLOR_BUFFER_BIT);
        strip({ ...one, alpha: 1 });
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        strip({ texture: ghosts.texture, first: one.ghost, count: 6, alpha: one.alpha });
      }
    },
  };
  build();
  return painter;
}

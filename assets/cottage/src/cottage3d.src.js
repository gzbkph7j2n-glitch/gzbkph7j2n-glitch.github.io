/* 情侣小屋 · 3D 复式小木屋（第三页 08）—— 源码。
   构建：cd <装了 three@0.170 与 esbuild 的目录> && NODE_PATH=./node_modules npx esbuild <本文件> --bundle --minify --format=esm --target=es2020 --outfile=assets/cottage/cottage3d.js
   结构参考 birthday-cafe-template（MIT）：剖面房间 + 点物件镜头飞过去 + 站点；模型来自 Poly Haven（CC0），见 ../LICENSES.md。
   第一期：房子、植物、家具、镜头（限角拖动/双指缩放/点物件飞近）、7 个站点、灯绳切换昼夜。
   第二期：蛋糕上的蜡烛（点燃/吹灭/火苗跳动）与「第 N 天」小插牌、阁楼梁下的拍立得麻绳（挂照片、新照片晃两下）、
   信箱（真实照片贴图）小旗与露出的信、便签墙上的便签写字（画在一张贴图里）、常春藤改成有折痕的三裂叶 + 藤茎。 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* ---------------- 小工具 ---------------- */
const rng = (seed) => { let s = (seed >>> 0) || 1; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const hashStr = (t) => { let h = 2166136261; for (const c of String(t || '')) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const texOf = (c, { rep = [1, 1], srgb = true, aniso = 4 } = {}) => {
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
};
const ease = (t) => (t < 0 ? 0 : t > 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;

/* ---------------- 画出来的材质贴图 ---------------- */
function noiseFill(g, w, h, base, amp, R, n = 2600, sz = 2) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const v = (R() - 0.5) * amp; g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(R() * w, R() * h, sz * (0.5 + R()), sz * (0.5 + R())); }
}
function texPlanks(base = '#a98461', { w = 512, rows = 8, R = rng(3), vertical = false, gap = '#5e4632', grain = 0.12 } = {}) {
  const c = cnv(w, w), g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, w, w);
  const rh = w / rows;
  for (let r = 0; r < rows; r++) {
    let x = -R() * w;
    while (x < w) {
      const len = w * (0.35 + R() * 0.55), tone = (R() - 0.5) * 26;
      g.fillStyle = `rgba(${tone > 0 ? 255 : 0},${tone > 0 ? 240 : 0},${tone > 0 ? 220 : 0},${Math.abs(tone) / 120})`;
      g.fillRect(x, r * rh, len, rh);
      for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(60,40,25,${grain * R()})`; g.lineWidth = 0.6 + R(); const yy = r * rh + R() * rh; g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + len * 0.3, yy + (R() - 0.5) * 6, x + len * 0.7, yy + (R() - 0.5) * 6, x + len, yy + (R() - 0.5) * 4); g.stroke(); }
      g.fillStyle = gap; g.globalAlpha = 0.5; g.fillRect(x, r * rh, 1.5, rh); g.globalAlpha = 1; x += len;
    }
    g.fillStyle = gap; g.globalAlpha = 0.55; g.fillRect(0, r * rh, w, 1.6); g.globalAlpha = 1;
  }
  if (vertical) { const c2 = cnv(w, w), g2 = c2.getContext('2d'); g2.translate(w / 2, w / 2); g2.rotate(Math.PI / 2); g2.drawImage(c, -w / 2, -w / 2); return c2; }
  return c;
}
function texPlaster(base = '#ebe7df', R = rng(9)) { const c = cnv(256, 256), g = c.getContext('2d'); noiseFill(g, 256, 256, base, 0.05, R, 3000, 2); return c; }
function texLinen(base = '#d9d2c5', R = rng(5)) {
  const c = cnv(256, 256), g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 2) { g.fillStyle = `rgba(0,0,0,${0.03 + R() * 0.05})`; g.fillRect(0, i, 256, 1); g.fillStyle = `rgba(255,255,255,${0.03 + R() * 0.05})`; g.fillRect(i, 0, 1, 256); }
  noiseFill(g, 0, 0, base, 0, R, 0); return c;
}
function texShingle(R = rng(11)) {
  const c = cnv(256, 256), g = c.getContext('2d'); g.fillStyle = '#4a4c47'; g.fillRect(0, 0, 256, 256);
  const rh = 32;
  for (let r = 0; r < 8; r++) for (let x = (r % 2) * -16; x < 256; x += 32) {
    const v = 64 + R() * 26 | 0, gg = v + 3; g.fillStyle = `rgb(${v},${gg},${v - 2})`; g.fillRect(x + 1, r * rh + 1, 30, rh - 2);
    if (R() < 0.18) { g.fillStyle = `rgba(86,112,72,${0.35 + R() * 0.3})`; g.beginPath(); g.ellipse(x + 8 + R() * 16, r * rh + rh - 6, 6 + R() * 8, 3 + R() * 4, 0, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, r * rh + rh - 3, 32, 3);
  }
  return c;
}
function texGrass(R = rng(21)) {
  const c = cnv(512, 512), g = c.getContext('2d'); g.fillStyle = '#5d7550'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9000; i++) { const t = R(); g.fillStyle = t < 0.4 ? `rgba(47,98,51,${0.25 + R() * 0.3})` : t < 0.75 ? `rgba(122,142,96,${0.2 + R() * 0.3})` : `rgba(160,160,120,${0.1 + R() * 0.15})`; const x = R() * 512, y = R() * 512; g.fillRect(x, y, 1 + R() * 2, 2 + R() * 5); }
  return c;
}
function texCork(R = rng(31)) { const c = cnv(256, 256), g = c.getContext('2d'); noiseFill(g, 256, 256, '#b89a74', 0.22, R, 6000, 2); return c; }
function texSoil(R = rng(41)) {
  const c = cnv(64, 256), g = c.getContext('2d'); const bands = ['#cfcac0', '#b9b2a5', '#a29a8c', '#8b8376', '#77705f'];
  for (let i = 0; i < 256; i++) { const b = bands[Math.min(4, Math.floor(i / 256 * 5 + (R() - 0.5) * 0.2))]; g.fillStyle = b; g.fillRect(0, i, 64, 1); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(255,255,255,${R() * 0.12})`; g.fillRect(R() * 64, R() * 256, 1 + R() * 3, 1); }
  return c;
}

/* ---------------- 叶子（常春藤 / 垂吊植物） ---------------- */
// 常春藤叶：参数网格（沿主脉 u、横向 v），带三裂的叶缘、沿主脉的 V 形折痕、叶尖微卷；顶点色让主脉亮、叶缘暗
function leafGeo(s = 0.06) {
  const U = 8, Vn = 6, pos = [], col = [], idx = [];
  const wOf = (u) => { const body = Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.04)), 0.75) * (1 - 0.45 * u * u); const lobe = 0.32 * Math.exp(-Math.pow((u - 0.3) / 0.11, 2)); return 0.5 * (body + lobe) + 0.02; };
  for (let i = 0; i <= U; i++) { const u = i / U, w = wOf(u);
    for (let j = 0; j <= Vn; j++) { const v = (j / Vn) * 2 - 1, x = v * w, y = u * 1.15, z = Math.abs(v) * w * 0.42 - u * u * 0.16 + Math.sin(u * Math.PI) * 0.04;
      pos.push(x * s, y * s, z * s); const k = 0.7 + 0.42 * Math.pow(1 - Math.abs(v), 2.2) - 0.08 * u; col.push(k, k * 1.02, k * 0.96); } }
  for (let i = 0; i < U; i++) for (let j = 0; j < Vn; j++) { const a = i * (Vn + 1) + j, b = a + Vn + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const LEAF_COLS = ['#3f6a3c', '#4d7a45', '#2f6233', '#5e8a52', '#3a5a36', '#6b8f5c'];

/* ================================================================ */
export async function mount(host, opts = {}) {
  const O = Object.assign({ night: false, seed: 1, name: '', base: '', reduced: false }, opts);
  const BASE = O.base || '';
  const W0 = () => host.clientWidth || 390, H0 = () => host.clientHeight || 844;
  const lowEnd = (navigator.hardwareConcurrency || 4) <= 4;
  const pr = Math.min(window.devicePixelRatio || 1, lowEnd ? 1.5 : 2);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(pr); renderer.setSize(W0(), H0());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  const cv = renderer.domElement; cv.className = 'ct-cv'; host.appendChild(cv);

  const scene = new THREE.Scene();
  const BG_D = new THREE.Color('#eceee9'), BG_N = new THREE.Color('#0b0b0c');
  scene.background = BG_D.clone();
  scene.fog = new THREE.Fog(BG_D.clone(), 30, 60);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environment = envTex; pmrem.dispose();
  // three r170：environmentIntensity 在场景上
  scene.environmentIntensity = 0.35;

  const camera = new THREE.PerspectiveCamera(32, W0() / H0(), 0.1, 120);

  /* ---------- 材质 ---------- */
  const M = {};
  const std = (o) => new THREE.MeshStandardMaterial(o);
  M.floor = std({ map: texOf(texPlanks('#b08a66', { rows: 6 }), { rep: [2.2, 2.2] }), roughness: 0.62, metalness: 0 });
  M.loftFloor = std({ map: texOf(texPlanks('#b08a66', { rows: 6, R: rng(7) }), { rep: [2.2, 1] }), roughness: 0.62 });
  M.ceil = std({ map: texOf(texPlanks('#c9b394', { rows: 10, R: rng(8), grain: 0.06 }), { rep: [1, 1] }), roughness: 0.8 });
  M.plaster = std({ map: texOf(texPlaster('#ece8e0'), { rep: [3, 3] }), roughness: 0.95 });
  M.clad = std({ map: texOf(texPlanks('#cfc5b5', { rows: 14, vertical: true, R: rng(12), gap: '#8c7f6c', grain: 0.07 }), { rep: [1.2, 1] }), roughness: 0.85 });
  M.timber = std({ color: '#ffffff', roughness: 0.7, map: texOf(texPlanks('#8d7058', { rows: 4, R: rng(13), grain: 0.18 }), { rep: [1, 1] }) });
  M.timberLight = std({ color: '#ffffff', roughness: 0.65, map: texOf(texPlanks('#b39373', { rows: 4, R: rng(14), grain: 0.14 }), { rep: [1, 1] }) });
  M.roof = std({ map: texOf(texShingle(), { rep: [5, 2.2] }), roughness: 0.9 });
  M.grass = std({ map: texOf(texGrass(), { rep: [3, 3] }), roughness: 1 });
  M.soil = std({ map: texOf(texSoil(), { rep: [1, 1] }), roughness: 1 });
  M.stone = std({ color: '#b9b6ae', roughness: 0.9 });
  M.glass = new THREE.MeshPhysicalMaterial({ color: '#dfe7e4', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.16, envMapIntensity: 1.2, depthWrite: false });
  M.frame = std({ color: '#3a3b38', roughness: 0.5, metalness: 0.2 });
  M.linenWhite = std({ map: texOf(texLinen('#ece6da'), { rep: [2, 2] }), roughness: 0.95 });
  M.rug = std({ map: texOf(texLinen('#d6cdbd', rng(17)), { rep: [3, 3] }), roughness: 1 });
  M.cork = std({ map: texOf(texCork(), { rep: [1, 1] }), roughness: 1 });
  M.terracotta = std({ color: '#b9846a', roughness: 0.8 });
  M.potWhite = std({ color: '#e9e6df', roughness: 0.55 });
  M.potGrey = std({ color: '#8b8c87', roughness: 0.7 });
  M.rope = std({ color: '#cbb895', roughness: 1 });
  M.metal = std({ color: '#c9cbc6', roughness: 0.35, metalness: 0.8 });
  M.darkMetal = std({ color: '#2d2f2c', roughness: 0.45, metalness: 0.6 });
  M.leaf = std({ color: '#ffffff', roughness: 0.55, side: THREE.DoubleSide, vertexColors: true });
  M.stem = std({ color: '#4a4a36', roughness: 0.9 });
  M.bulb = std({ color: '#fff4e0', emissive: new THREE.Color('#ffcf8a'), emissiveIntensity: 0.0, roughness: 0.4 });
  M.shade = std({ color: '#efe9dd', emissive: new THREE.Color('#ffc27a'), emissiveIntensity: 0.0, roughness: 0.8, side: THREE.DoubleSide });
  M.paper = std({ color: '#f4f1ea', roughness: 0.9 });
  M.ink = std({ color: '#1d2b22', roughness: 0.6 });
  M.cream = std({ color: '#ece6d8', roughness: 0.45, metalness: 0.05 });
  M.moss = std({ color: '#2f6233', roughness: 0.8 });

  /* ---------- 房子 ---------- */
  const root = new THREE.Group(); scene.add(root);
  const HW = 2.6, HD = 2.1, T = 0.14, H1 = 2.5, EAVE = 3.8, RIDGE = 5.45, LOFT_Z = -0.15;
  const add = (geo, mat, x = 0, y = 0, z = 0, p = root, { cast = true, recv = true } = {}) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = recv; p.add(m); return m; };
  const box = (w, h, d, mat, x, y, z, p, o) => add(new THREE.BoxGeometry(w, h, d), mat, x, y, z, p, o);

  // 地台：三层退台（和岛上的分层断面一个意思）
  function slab(w, d, r, h, mat, matSide, y) {
    const s = new THREE.Shape(); const x0 = -w / 2, z0 = -d / 2;
    s.moveTo(x0 + r, z0); s.lineTo(x0 + w - r, z0); s.quadraticCurveTo(x0 + w, z0, x0 + w, z0 + r); s.lineTo(x0 + w, z0 + d - r); s.quadraticCurveTo(x0 + w, z0 + d, x0 + w - r, z0 + d); s.lineTo(x0 + r, z0 + d); s.quadraticCurveTo(x0, z0 + d, x0, z0 + d - r); s.lineTo(x0, z0 + r); s.quadraticCurveTo(x0, z0, x0 + r, z0);
    const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 10 });
    g.rotateX(Math.PI / 2); // 往下长
    const uv = g.attributes.uv, pos = g.attributes.position; for (let i = 0; i < uv.count; i++) { const yy = pos.getY(i); if (Math.abs(yy) > 1e-4 && Math.abs(yy + h) > 1e-4) { } }
    const m = new THREE.Mesh(g, [mat, matSide]); m.position.y = y; m.receiveShadow = true; m.castShadow = false; root.add(m); return m;
  }
  const GY = -0.32;
  slab(10.2, 9.4, 1.4, 0.32, M.grass, M.soil, GY).position.z = 0.7;
  slab(9.8, 9.0, 1.3, 0.34, M.soil, M.soil, GY - 0.32).position.z = 0.7;
  slab(9.3, 8.5, 1.2, 0.36, M.soil, M.soil, GY - 0.66).position.z = 0.7;
  // 房基
  box(2 * HW + 0.12, 0.32, 2 * HD + 0.12, M.stone, 0, -0.16, 0);
  // 地板
  add(new THREE.PlaneGeometry(2 * HW - 2 * T, 2 * HD - T).rotateX(-Math.PI / 2), M.floor, 0, 0.002, T / 2, root, { cast: false });
  // 门廊（前面）
  const PORCH_Z0 = HD, PORCH_Z1 = HD + 1.15;
  box(3.9, 0.08, PORCH_Z1 - PORCH_Z0, M.timberLight, -0.65, -0.04, (PORCH_Z0 + PORCH_Z1) / 2);
  for (let k = 0; k < 3; k++) box(1.0, 0.1, 0.28, M.timberLight, 1.85, -0.09 - k * 0.1 + 0.04, PORCH_Z0 + 0.18 + k * 0.28 - 0.05).scale.y = 1;
  // 门廊柱 + 栏杆
  for (const z of [PORCH_Z0 + 0.06, PORCH_Z1 - 0.06]) box(0.09, 0.95, 0.09, M.timber, -2.55, 0.47, z);
  box(0.06, 0.05, PORCH_Z1 - PORCH_Z0, M.timber, -2.55, 0.92, (PORCH_Z0 + PORCH_Z1) / 2);
  for (let z = PORCH_Z0 + 0.2; z < PORCH_Z1 - 0.1; z += 0.18) box(0.03, 0.88, 0.03, M.timberLight, -2.55, 0.45, z, root, { cast: false });
  // 踏脚石小路
  for (let k = 0; k < 5; k++) { const r = 0.22 + (k % 2) * 0.05; add(new THREE.CylinderGeometry(r, r * 1.05, 0.06, 14), M.stone, 1.85 + Math.sin(k * 1.3) * 0.25, GY + 0.02, PORCH_Z1 + 0.6 + k * 0.62, root, { cast: false }); }

  // 墙：带洞的挤出面（内侧灰泥 + 外侧木板）
  function wall(outline, holes, depthIn, depthOut, place) {
    const mk = (d, mat) => {
      const s = new THREE.Shape(outline.map(([a, b]) => new THREE.Vector2(a, b)));
      holes.forEach(([a0, b0, a1, b1]) => s.holes.push(new THREE.Path([new THREE.Vector2(a0, b0), new THREE.Vector2(a1, b0), new THREE.Vector2(a1, b1), new THREE.Vector2(a0, b1)])));
      const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
      const m = new THREE.Mesh(g, [mat, M.timberLight]); m.castShadow = true; m.receiveShadow = true; return m;
    };
    const gIn = mk(depthIn, M.plaster), gOut = mk(depthOut, M.clad);
    const grp = new THREE.Group(); grp.add(gIn); gOut.position.z = -depthOut; grp.add(gOut); place(grp); root.add(grp);
    // 窗：框 + 玻璃 + 中梃
    holes.forEach(([a0, b0, a1, b1]) => {
      const w = a1 - a0, h = b1 - b0, cx = (a0 + a1) / 2, cy = (b0 + b1) / 2, ft = 0.05, fd = depthIn + depthOut + 0.02, zc = (depthIn - depthOut) / 2;
      const f = new THREE.Group(); f.position.set(cx, cy, zc); grp.add(f);
      box(w + ft, ft, fd, M.frame, 0, h / 2, 0, f); box(w + ft, ft, fd, M.frame, 0, -h / 2, 0, f);
      box(ft, h, fd, M.frame, -w / 2, 0, 0, f); box(ft, h, fd, M.frame, w / 2, 0, 0, f);
      const nv = Math.max(1, Math.round(w / 0.55)), nh = Math.max(1, Math.round(h / 0.6));
      for (let i = 1; i < nv; i++) box(0.022, h, 0.03, M.frame, -w / 2 + (w * i) / nv, 0, 0, f, { cast: false });
      for (let i = 1; i < nh; i++) box(w, 0.022, 0.03, M.frame, 0, -h / 2 + (h * i) / nh, 0, f, { cast: false });
      const gl = add(new THREE.PlaneGeometry(w, h), M.glass, 0, 0, 0, f, { cast: false, recv: false }); gl.renderOrder = 2; gl.userData.glass = true;
      // 窗台
      box(w + 0.16, 0.035, depthIn + 0.14, M.timberLight, 0, -h / 2 - 0.02, (depthIn + 0.14) / 2 - 0.01 - zc + 0.0, f);
    });
    return grp;
  }
  // 后墙（z=-HD），局部坐标 x→x, y→y，挤出朝 +z（屋内）
  wall([[-HW, 0], [HW, 0], [HW, EAVE], [-HW, EAVE]], [[-2.05, 0.55, -0.55, 2.1], [0.55, 1.05, 2.05, 2.05], [-1.75, 2.82, -0.35, 3.5], [0.7, 2.82, 1.6, 3.5]], 0.05, T - 0.05,
    (g) => { g.position.set(0, 0, -HD); });
  // 左山墙（x=-HW）：局部 x = z
  const gable = [[-HD, 0], [HD, 0], [HD, EAVE], [0, RIDGE], [-HD, EAVE]];
  wall(gable, [[0.35, 0.55, 1.7, 4.05], [-1.7, 2.85, -0.75, 3.55]], 0.05, T - 0.05, (g) => { g.rotation.y = Math.PI / 2; g.position.set(-HW, 0, 0); });
  // 右山墙（x=+HW）
  wall(gable.map(([a, b]) => [-a, b]).reverse(), [[-1.7, 2.8, -0.7, 3.6], [0.25, 0.9, 1.25, 2.05]], 0.05, T - 0.05, (g) => { g.rotation.y = -Math.PI / 2; g.position.set(HW, 0, 0); });
  // 前面剖开：角柱 + 地梁 + 阁楼梁
  for (const x of [-HW, HW]) box(0.18, EAVE, 0.18, M.timber, x, EAVE / 2, HD);
  box(2 * HW + 0.18, 0.16, 0.18, M.timber, 0, EAVE - 0.08, HD);
  // 阁楼（后半）
  const loftD = LOFT_Z - (-HD + T);
  box(2 * HW - 2 * T, 0.16, loftD, M.ceil, 0, H1 - 0.08, (-HD + T + LOFT_Z) / 2);
  add(new THREE.PlaneGeometry(2 * HW - 2 * T, loftD).rotateX(-Math.PI / 2), M.loftFloor, 0, H1 + 0.002, (-HD + T + LOFT_Z) / 2, root, { cast: false });
  box(2 * HW, 0.22, 0.16, M.timber, 0, H1 - 0.11, LOFT_Z + 0.02); // 阁楼前沿的梁
  for (let x = -2.1; x <= 2.11; x += 0.7) box(0.08, 0.12, loftD, M.timber, x, H1 - 0.22, (-HD + T + LOFT_Z) / 2, root, { cast: false }); // 托梁
  box(0.16, H1 - 0.22, 0.16, M.timber, -1.05, (H1 - 0.22) / 2, LOFT_Z + 0.02); // 支柱
  // 阁楼栏杆（楼梯口留空）
  const RAIL_X1 = 1.66;
  box(RAIL_X1 + HW - T, 0.05, 0.06, M.timberLight, (-HW + T + RAIL_X1) / 2, H1 + 0.92, LOFT_Z);
  for (let x = -HW + T + 0.1; x < RAIL_X1; x += 0.16) box(0.025, 0.9, 0.025, M.timberLight, x, H1 + 0.45, LOFT_Z, root, { cast: false });
  box(0.07, 0.98, 0.07, M.timber, RAIL_X1, H1 + 0.49, LOFT_Z);
  // 楼梯：右墙边，从前往后升到阁楼（踏板之间是空的，透光）
  const STEPS = 12, sx0 = 1.75, sx1 = HW - T, sz0 = 1.95, sz1 = LOFT_Z + 0.05;
  const stair = new THREE.Group(); root.add(stair);
  for (let i = 0; i < STEPS; i++) { const y = (H1 / STEPS) * (i + 1), z = sz0 + ((sz1 - sz0) / STEPS) * (i + 0.5); box(sx1 - sx0, 0.05, 0.24, M.timberLight, (sx0 + sx1) / 2, y - 0.025, z, stair); }
  { const len = Math.hypot(sz0 - sz1, H1), ang = Math.atan2(H1, sz0 - sz1); const s = box(0.05, 0.2, len + 0.2, M.timber, sx0 - 0.02, H1 / 2, (sz0 + sz1) / 2, stair); s.rotation.x = ang; 
    const hr = box(0.04, 0.04, len, M.timber, sx0 - 0.02, H1 / 2 + 0.85, (sz0 + sz1) / 2, stair); hr.rotation.x = ang;
    for (let i = 1; i < STEPS; i += 2) { const y = (H1 / STEPS) * (i + 1), z = sz0 + ((sz1 - sz0) / STEPS) * (i + 0.5); box(0.022, 0.85, 0.022, M.timberLight, sx0 - 0.02, y + 0.42, z, stair, { cast: false }); } }

  // 屋顶：后坡（前坡剖开，只留椽子）
  const slope = Math.hypot(HD + 0.4, RIDGE - EAVE + 0.25), sAng = Math.atan2(RIDGE - EAVE + 0.25, HD + 0.4);
  { const r = box(2 * HW + 0.5, 0.12, slope, M.roof, 0, (RIDGE + EAVE - 0.25) / 2 + 0.08, -(HD + 0.4) / 2); r.rotation.x = -sAng; 
    const r2 = box(2 * HW + 0.5, 0.04, slope, M.ceil, 0, (RIDGE + EAVE - 0.25) / 2 - 0.0, -(HD + 0.4) / 2 + 0.03); r2.rotation.x = -sAng; r2.castShadow = false; }
  box(2 * HW + 0.5, 0.16, 0.16, M.timber, 0, RIDGE + 0.02, 0); // 脊梁
  for (const x of [-HW + 0.05, HW - 0.05]) { const r = box(0.09, 0.12, slope, M.timber, x, (RIDGE + EAVE - 0.25) / 2 - 0.02, (HD + 0.4) / 2); r.rotation.x = sAng; }
    // 山墙上沿的封檐板
  for (const s of [-1, 1]) for (const side of [-1, 1]) { const b = box(0.06, 0.18, slope, M.timber, s * (HW + 0.25), (RIDGE + EAVE - 0.25) / 2 + 0.04, side * (HD + 0.4) / 2); b.rotation.x = side * sAng; }

  /* ---------- 灯与光 ---------- */
  const hemi = new THREE.HemisphereLight('#f3f1ea', '#7d7a6c', 1.1); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#fff0d8', 2.6); sun.position.set(-9, 11, 5); sun.target.position.set(0, 1, 0); scene.add(sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(lowEnd ? 1024 : 2048, lowEnd ? 1024 : 2048); const sc = sun.shadow.camera; sc.left = -7; sc.right = 7; sc.top = 8; sc.bottom = -6; sc.near = 1; sc.far = 30; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  const fill = new THREE.DirectionalLight('#e7eef0', 0.55); fill.position.set(6, 5, 12); scene.add(fill);
  const moon = new THREE.DirectionalLight('#9fb0c8', 0.0); moon.position.set(-6, 9, 8); scene.add(moon);
  const warm = [];
  const pl = (x, y, z, i, d = 6) => { const l = new THREE.PointLight('#ffc98f', 0, d, 1.6); l.position.set(x, y, z); l.userData.on = i; scene.add(l); warm.push(l); return l; };

  // 吊灯（餐桌上方）+ 灯绳
  const TABLE = new THREE.Vector3(-0.55, 0, 0.95);
  const pend = new THREE.Group(); pend.position.set(TABLE.x, 0, TABLE.z); root.add(pend);
  add(new THREE.CylinderGeometry(0.006, 0.006, EAVE + 0.75 - 2.35, 4), M.darkMetal, 0, (EAVE + 0.75 + 2.35) / 2, 0, pend, { cast: false });
  { const sh = add(new THREE.ConeGeometry(0.26, 0.2, 28, 1, true), M.shade, 0, 2.28, 0, pend); sh.castShadow = false;
    add(new THREE.SphereGeometry(0.06, 16, 12), M.bulb, 0, 2.2, 0, pend, { cast: false }); }
  pl(TABLE.x, 2.05, TABLE.z, 3.2, 7);
  const candleLight = new THREE.PointLight('#ffb978', 0, 1.6, 1.8); candleLight.position.set(TABLE.x, 1.12, TABLE.z); scene.add(candleLight);
  const cord = new THREE.Group(); cord.position.set(TABLE.x + 0.22, 0, TABLE.z + 0.05); root.add(cord); cord.userData.st = 'cord';
  const cordLine = add(new THREE.CylinderGeometry(0.004, 0.004, 0.62, 4), M.rope, 0, 2.18 - 0.31, 0, cord, { cast: false });
  const bead = add(new THREE.SphereGeometry(0.03, 14, 10), M.timberLight, 0, 1.55, 0, cord, { cast: false });
  const cordHit = add(new THREE.CylinderGeometry(0.09, 0.09, 0.75, 6), new THREE.MeshBasicMaterial({ visible: false }), 0, 1.85, 0, cord, { cast: false, recv: false }); cordHit.userData.hit = true;

  /* ---------- 模型 ---------- */
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const NAMES = ['sofa_03', 'throw_pillows_01', 'coffee_table_round_01', 'round_wooden_table_02', 'ArmChair_01', 'Rockingchair_01', 'side_table_01', 'ClassicNightstand_01', 'vintage_day_bed',
    'wooden_bookshelf_worn', 'vintage_oil_lamp', 'wooden_lantern_01', 'wicker_basket_01', 'ceramic_vase_03', 'hanging_picture_frame_01', 'wooden_stool_02',
    'potted_plant_01', 'potted_plant_02', 'potted_plant_04', 'pachira_aquatica_01', 'fern_02', 'anthurium_botany_01', 'calathea_orbifolia_01', 'shrub_03', 'shrub_sorrel_01', 'planter_box_01', 'planter_pot_clay'];
  const lib = {}; let done = 0;
  await Promise.all(NAMES.map((n) => loader.loadAsync(`${BASE}glb/${n}.glb`).then((g) => { lib[n] = g.scene; }).catch((e) => console.warn('cottage model', n, e && e.message)).finally(() => { done++; O.onProgress && O.onProgress(done / NAMES.length); })));
  const prep = (o) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; const ms = Array.isArray(m.material) ? m.material : [m.material]; ms.forEach((mt) => { if (mt.alphaTest > 0 || mt.alphaMode === 'MASK') mt.side = THREE.DoubleSide; if (mt.transparent && /glass/i.test(mt.name)) { mt.depthWrite = false; } }); } }); return o; };
  Object.values(lib).forEach(prep);
  // 取一个模型（或模型里名字含 part 的那几个子物体，居中到原点、落地）
  function part(name, sub) {
    const src = lib[name]; if (!src) return new THREE.Group();
    let o;
    if (sub) { o = new THREE.Group(); src.traverse((c) => { if (c.isMesh && sub.test(c.name)) { const m = c.clone(); c.updateWorldMatrix(true, false); m.applyMatrix4(c.matrixWorld); o.add(m); } }); }
    else o = src.clone(true);
    const b = new THREE.Box3().setFromObject(o), c = b.getCenter(new THREE.Vector3());
    const w = new THREE.Group(); o.position.sub(new THREE.Vector3(c.x, b.min.y, c.z)); w.add(o); return w;
  }
  function put(name, { x = 0, y = 0, z = 0, ry = 0, s = 1, sub, tint, p = root } = {}) {
    const o = part(name, sub); o.scale.setScalar(s); o.rotation.y = ry; o.position.set(x, y, z);
    if (tint) o.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.multiply(new THREE.Color(tint)); } });
    p.add(o); return o;
  }
  const subs = (name) => { const s = new Set(); lib[name] && lib[name].traverse((c) => { if (c.isMesh) s.add(c.name); }); return [...s]; };

  /* ---------- 一楼：客厅（阁楼下）---------- */
  // 地毯
  add(new THREE.CircleGeometry(1.15, 40).rotateX(-Math.PI / 2), M.rug, 0.85, 0.006, -0.55, root, { cast: false });
  const sofa = put('sofa_03', { x: 0.85, z: -1.55, s: 0.8 }); sofa.traverse((m) => { if (m.isMesh && !m.material.transparent) { m.material = m.material.clone(); m.material.map = null; m.material.color.set('#cbc3b4'); m.material.roughness = 0.95; m.material.metalness = 0; } else if (m.isMesh) m.visible = false; });
  const pillowMat = []; const pil = put('throw_pillows_01', { x: 0.85, y: 0.42, z: -1.62, s: 0.95 }); pil.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.map = null; m.material.roughness = 1; pillowMat.push(m.material); } });
  const ctab = put('coffee_table_round_01', { x: 0.85, z: -0.5, s: 0.62 });
  put('wooden_bookshelf_worn', { x: -HW + T + 0.3, z: -1.25, ry: Math.PI / 2, s: 0.98 });
  put('Rockingchair_01', { x: -1.35, z: -1.15, ry: 0.5, s: 1 });
  put('wicker_basket_01', { x: -0.75, z: -1.75, s: 1.1 });
  put('potted_plant_01', { x: -0.42, z: -1.78, s: 1.05 });
  put('potted_plant_04', { x: 0.75, y: 0.31, z: -0.4, s: 0.9 }); // 茶几上的多肉
  // 餐桌（蛋糕桌）+ 扶手椅
  const cakeT = put('round_wooden_table_02', { x: TABLE.x, z: TABLE.z, s: 1.05 });
  put('ArmChair_01', { x: TABLE.x - 1.0, z: TABLE.z + 0.15, ry: Math.PI / 2 - 0.25, s: 0.95 });
  put('wooden_stool_02', { x: TABLE.x + 0.75, z: TABLE.z + 0.35, s: 2.4 });
  // 摇钱树在大窗前、蕨类、观叶
  const pachSubs = subs('pachira_aquatica_01');
  const pachA = put('pachira_aquatica_01', { sub: /_a$/, x: -2.0, z: 1.55, s: 1.25 });
  put('planter_pot_clay', { x: -2.0, z: 1.55, s: 2.1, tint: '#e9e2d8' });
  pachA.position.y = 0.32;
  put('calathea_orbifolia_01', { sub: /_a$/, x: -1.2, z: 1.85, s: 1.5 });
  put('planter_pot_clay', { x: -1.2, z: 1.85, s: 1.25 });
  put('calathea_orbifolia_01', { sub: /_c$/, x: -1.2, y: 0.2, z: 1.85, s: 1.25 });
  put('anthurium_botany_01', { sub: /_b$/, x: -2.15, y: 0.55, z: -0.58, s: 1.2 });
  put('potted_plant_02', { x: 0.25, z: 1.5, s: 1.0 });
  // 楼梯上的小盆栽
  [[2, 0], [5, 1], [8, 2]].forEach(([i, k]) => { const y = (H1 / STEPS) * (i + 1), z = sz0 + ((sz1 - sz0) / STEPS) * (i + 0.5);
    put('planter_pot_clay', { x: 2.28, y, z, s: 0.75 }); put('fern_02', { sub: [/_a$/, /_b$/, /_c$/][k], x: 2.28, y: y + 0.12, z, s: 0.65 }); });

  /* ---------- 阁楼：卧室 ---------- */
  const bed = put('vintage_day_bed', { x: -0.55, y: H1, z: -1.55, s: 1.0 });
  // 床上的亚麻毯（按角色换颜色）
  const blanket = box(1.5, 0.05, 0.78, M.linenWhite.clone(), -0.4, H1 + 0.47, -1.5); blanket.material.map = M.linenWhite.map; 
  box(0.5, 0.12, 0.3, M.linenWhite, -1.25, H1 + 0.55, -1.6); // 枕头
  put('ClassicNightstand_01', { x: 0.85, y: H1, z: -1.8, s: 0.9 });
  const oilLamp = put('vintage_oil_lamp', { x: 0.75, y: H1 + 0.63, z: -1.8, s: 0.75 });
  pl(0.75, H1 + 0.95, -1.6, 1.6, 4.5);
  put('potted_plant_02', { x: 1.45, y: H1, z: -1.75, s: 0.8 });
  put('anthurium_botany_01', { sub: /_a$/, x: -2.05, y: H1, z: -1.65, s: 1.4 });
  put('fern_02', { sub: /_d$/, x: -1.75, y: H1, z: -0.55, s: 1.1 });
  put('wicker_basket_01', { x: 1.2, y: H1, z: -0.6, s: 1.0 });
  put('hanging_picture_frame_01', { x: -0.5, y: H1 + 1.0, z: -HD + T + 0.01, s: 0.6 });

  /* ---------- 门廊与花园 ---------- */
  put('wooden_lantern_01', { x: 1.0, y: 0, z: PORCH_Z1 - 0.3, s: 1.2 });
  pl(1.0, 0.45, PORCH_Z1 - 0.3, 1.2, 3.5);
  put('planter_box_01', { x: -1.75, z: PORCH_Z1 - 0.3, s: 1.0, tint: '#d8cfc2' });
  put('fern_02', { sub: /_a$/, x: -1.95, y: 0.3, z: PORCH_Z1 - 0.3, s: 0.8 }); put('fern_02', { sub: /_b$/, x: -1.55, y: 0.3, z: PORCH_Z1 - 0.3, s: 0.75 });
  put('calathea_orbifolia_01', { sub: /_b$/, x: -0.45, z: PORCH_Z1 - 0.35, s: 1.6 }); put('planter_pot_clay', { x: -0.45, z: PORCH_Z1 - 0.35, s: 1.4, tint: '#e9e2d8' }); put('calathea_orbifolia_01', { sub: /_e$/, x: -0.45, y: 0.25, z: PORCH_Z1 - 0.35, s: 1.4 });
  put('potted_plant_02', { x: -2.25, z: HD + 0.4, s: 0.8 });
  put('fern_02', { sub: /_c$/, x: 0.3, z: HD + 0.35, s: 1.0 });
  // 灌木绕房子
  const R = rng(77);
  const shrubSubs = [/_a$/, /_b$/, /_c$/, /_d$/];
  const ring = [];
  for (let i = 0; i < 26; i++) {
    const side = i % 4; let x, z;
    if (side === 0) { x = -HW - 0.45 - R() * 1.4; z = -HD + R() * (2 * HD + 2.5); }
    else if (side === 1) { x = HW + 0.45 + R() * 1.4; z = -HD + R() * (2 * HD + 1.0); }
    else if (side === 2) { x = -4 + R() * 8; z = -HD - 0.5 - R() * 1.0; }
    else { x = -4.2 + R() * 5.0; z = PORCH_Z1 + 0.4 + R() * 2.2; if (Math.abs(x - 1.85) < 0.7) x -= 1.6; }
    ring.push([x, z]);
    put('shrub_03', { sub: shrubSubs[i % 4], x, y: GY, z, s: 2.2 + R() * 1.8, ry: R() * 6 });
  }
  for (let i = 0; i < 18; i++) { const [x, z] = ring[i]; put('shrub_sorrel_01', { sub: /_[a-k]$/, x: x + (R() - 0.5), y: GY, z: z + (R() - 0.5), s: 3 + R() * 2, ry: R() * 6 }); }
  put('pachira_aquatica_01', { sub: /_c$/, x: 3.45, y: GY, z: -1.2, s: 1.6 });
  put('calathea_orbifolia_01', { sub: /_d$/, x: -3.5, y: GY, z: 2.9, s: 2.2 });
  put('fern_02', { sub: /_a$/, x: -3.2, y: GY, z: 0.6, s: 2.0, ry: 1 }); put('fern_02', { sub: /_d$/, x: -3.6, y: GY, z: -1.4, s: 2.2 }); put('fern_02', { sub: /_b$/, x: -2.2, y: GY, z: 4.0, s: 1.8 });
  put('fern_02', { sub: /_c$/, x: 3.1, y: GY, z: 1.0, s: 2.0 }); put('potted_plant_01', { sub: /leaves/, x: -3.6, y: GY, z: 1.7, s: 1.3 });
  put('anthurium_botany_01', { sub: /_e$/, x: 2.6, y: GY, z: 3.9, s: 2.4 }); put('calathea_orbifolia_01', { sub: /_a$/, x: 0.0, y: GY, z: 4.3, s: 2.0 });
  put('anthurium_botany_01', { sub: /_c$/, x: 3.3, y: GY, z: 2.6, s: 2.2 });

  /* ---------- 草丛（实例化的细叶片） ---------- */
  {
    const blade = new THREE.BufferGeometry(); const v = [], c = [];
    for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI, ca = Math.cos(a) * 0.02, sa = Math.sin(a) * 0.02, lean = (k - 1) * 0.03; v.push(-ca, 0, -sa, ca, 0, sa, lean, 0.16 + k * 0.03, 0); c.push(0.18, 0.3, 0.17, 0.18, 0.3, 0.17, 0.45, 0.58, 0.36); }
    blade.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); blade.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); blade.computeVertexNormals();
    const N = lowEnd ? 700 : 1300, im = new THREE.InstancedMesh(blade, new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 1, envMapIntensity: 0.2 }), N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc3 = new THREE.Vector3(); let n = 0;
    while (n < N) { const x = (R() - 0.5) * 9.6, z = 0.7 + (R() - 0.5) * 8.8; if (Math.abs(x) < HW + 0.15 && z > -HD - 0.15 && z < PORCH_Z1 + 0.1) continue; if (Math.abs(x - 1.85) < 0.45 && z > PORCH_Z1) continue; if (Math.abs(x) > 4.6 || z < -3.4 || z > 4.8) continue;
      e.set((R() - 0.5) * 0.3, R() * 6, (R() - 0.5) * 0.3); q.setFromEuler(e); const s = 0.45 + R() * 0.55; sc3.set(s, s * (0.6 + R() * 0.7), s); m4.compose(new THREE.Vector3(x, GY, z), q, sc3); im.setMatrixAt(n, m4); im.setColorAt(n++, new THREE.Color(['#4d6a42', '#5c7a4c', '#3f5f3a', '#6f8a5a'][(R() * 4) | 0])); }
    im.receiveShadow = true; root.add(im);
  }

  /* ---------- 常春藤与垂吊植物（实例化叶子） ---------- */
  const leafG = leafGeo(0.082);
  const leaves = [], stems = []; // [pos, normal, scale]；stems = 每根藤的路径
  function vine(start, dir, n, step, jitter, normal, bounds) {
    const p = start.clone(), d = dir.clone(), path = [start.clone()];
    for (let i = 0; i < n; i++) {
      d.add(new THREE.Vector3((R() - 0.5) * jitter, (R() - 0.5) * jitter, (R() - 0.5) * jitter)).normalize();
      if (normal) d.addScaledVector(normal, -d.dot(normal)).normalize();
      p.addScaledVector(d, step); if (bounds && !bounds(p)) break; path.push(p.clone());
      leaves.push([p.clone(), normal ? normal.clone() : null, 0.7 + R() * 0.7]);
      if (R() < 0.5) leaves.push([p.clone().add(new THREE.Vector3((R() - 0.5) * 0.06, (R() - 0.5) * 0.06, (R() - 0.5) * 0.06)), normal ? normal.clone() : null, 0.6 + R() * 0.6]);
    }
    if (path.length > 2) stems.push(path.map((q) => (normal ? q.clone().addScaledVector(normal, 0.006) : q)));
  }
  // 左山墙外侧（x=-HW-T）、右山墙外侧、后墙外侧
  const outL = new THREE.Vector3(-1, 0, 0), outR = new THREE.Vector3(1, 0, 0), outB = new THREE.Vector3(0, 0, -1);
  for (let i = 0; i < 9; i++) vine(new THREE.Vector3(-HW - T - 0.01, 0, -HD + 0.2 + R() * 3.6), new THREE.Vector3(0, 1, (R() - 0.5) * 0.6), 34 + R() * 26 | 0, 0.07, 0.9, outL, (p) => p.y < 3.9 - Math.abs(p.z) * 0.2 && !(p.z > 0.3 && p.z < 1.7 && p.y > 0.5 && p.y < 4.05) && !(p.z > -1.7 && p.z < -0.75 && p.y > 2.85 && p.y < 3.55));
  for (let i = 0; i < 6; i++) vine(new THREE.Vector3(HW + T + 0.01, 0, -HD + 0.2 + R() * 3.4), new THREE.Vector3(0, 1, (R() - 0.5) * 0.6), 26 + R() * 22 | 0, 0.07, 0.9, outR, (p) => p.y < 3.6 && !(p.z < 1.7 && p.z > 0.7 && p.y > 2.8 && p.y < 3.6) && !(p.z > -1.25 && p.z < -0.25 && p.y > 0.9 && p.y < 2.05));
  for (let i = 0; i < 7; i++) vine(new THREE.Vector3(-HW + 0.3 + R() * 4.8, 0, -HD - T - 0.01), new THREE.Vector3((R() - 0.5) * 0.6, 1, 0), 30 + R() * 20 | 0, 0.07, 0.9, outB, (p) => p.y < 3.8);
  // 前角柱上爬的藤
  for (const x of [-HW, HW]) vine(new THREE.Vector3(x + (x < 0 ? -0.1 : 0.1), 0, HD + 0.1), new THREE.Vector3(0, 1, 0), 40, 0.075, 0.7, new THREE.Vector3(0, 0, 1), (p) => p.y < 3.7);
  // 屋檐垂下来的
  for (let i = 0; i < 10; i++) vine(new THREE.Vector3(-HW + R() * 2 * HW, EAVE - 0.25, -HD - 0.42), new THREE.Vector3(0, -1, 0), 8 + R() * 10 | 0, 0.07, 0.6, outB, null);
  // 吊盆：从系梁/椽子垂下，盆 + 麻绳 + 垂藤
  const purY = (z) => RIDGE - 0.12 - z * ((RIDGE - EAVE + 0.25) / (HD + 0.4));
  for (const z of [0.95, 1.8]) box(2 * HW - 0.1, 0.07, 0.07, M.timberLight, 0, purY(z), z, root, { cast: false }); // 前坡的檩条（挂吊盆）
  const hangers = [[-1.75, 0.95, 2.65], [1.25, 1.8, 2.45], [-1.0, 1.8, 3.05], [-2.1, -1.0, 3.35], [1.6, -1.1, 3.4]];
  hangers.forEach(([x, z, y], k) => {
    const top = k < 3 ? purY(z) - 0.035 : RIDGE - 0.4 - Math.abs(z) * 0.6;
    const ropeLen = top - y; for (let a = 0; a < 3; a++) { const r = add(new THREE.CylinderGeometry(0.004, 0.004, ropeLen, 3), M.rope, x + Math.cos(a * 2.1) * 0.05, y + ropeLen / 2, z + Math.sin(a * 2.1) * 0.05, root, { cast: false }); r.rotation.z = Math.cos(a * 2.1) * 0.05; }
    add(new THREE.CylinderGeometry(0.15, 0.11, 0.16, 18), k % 2 ? M.potWhite : M.terracotta, x, y, z);
    for (let t = 0; t < 7; t++) { const a = (t / 7) * Math.PI * 2; vine(new THREE.Vector3(x + Math.cos(a) * 0.13, y + 0.06, z + Math.sin(a) * 0.13), new THREE.Vector3(Math.cos(a) * 0.4, -1, Math.sin(a) * 0.4), 9 + R() * 12 | 0, 0.065, 0.5, null, (p) => p.y > 0.4); }
    for (let t = 0; t < 14; t++) leaves.push([new THREE.Vector3(x + (R() - 0.5) * 0.28, y + 0.1 + R() * 0.12, z + (R() - 0.5) * 0.28), null, 0.9 + R() * 0.5]);
  });
  // 阁楼栏杆上垂下的绿萝
  for (let i = 0; i < 9; i++) if (i < 3 || i > 6) vine(new THREE.Vector3(-2.3 + i * 0.45, H1 + 0.92, LOFT_Z + 0.04), new THREE.Vector3(0, -1, 0.15), 6 + R() * 14 | 0, 0.065, 0.6, null, (p) => p.y > 1.0);
  {
    const im = new THREE.InstancedMesh(leafG, M.leaf, leaves.length); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 0, 1), col = new THREE.Color();
    leaves.forEach(([p, nrm, s], i) => {
      // 贴墙的叶子：叶尖大致朝下/朝两侧，叶柄把叶片撑离墙面 25°–60°（不再平贴）
      let pp = p;
      if (nrm) { q.setFromUnitVectors(up, nrm); q.multiply(new THREE.Quaternion().setFromAxisAngle(up, Math.PI + (R() - 0.5) * 2.6)); q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -(0.45 + R() * 0.6))); pp = p.clone().addScaledVector(nrm, 0.012 + R() * 0.03); }
      else { q.setFromEuler(new THREE.Euler(R() * 6, R() * 6, R() * 6)); }
      m4.compose(pp, q, new THREE.Vector3(s, s, s)); im.setMatrixAt(i, m4); col.set(LEAF_COLS[(R() * LEAF_COLS.length) | 0]); im.setColorAt(i, col);
    });
    im.castShadow = true; im.receiveShadow = true; root.add(im);
    // 藤茎：每根藤一条细管，合成一个几何体
    const gs = stems.map((pts) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.min(64, pts.length * 2), 0.0055, 3, false));
    if (gs.length) { const mg = mergeGeometries(gs, false); gs.forEach((g) => g.dispose()); const sm = new THREE.Mesh(mg, M.stem); sm.castShadow = false; sm.receiveShadow = true; root.add(sm); }
  }

  /* ---------- 夜里的小串灯（阁楼栏杆） ---------- */
  const fairy = [];
  {
    const g = new THREE.SphereGeometry(0.018, 8, 6), mat = new THREE.MeshStandardMaterial({ color: '#fff2da', emissive: new THREE.Color('#ffbf6b'), emissiveIntensity: 0, roughness: 0.3 });
    const n = 26, im = new THREE.InstancedMesh(g, mat, n), m4 = new THREE.Matrix4();
    for (let i = 0; i < n; i++) { const t = i / (n - 1), x = -HW + T + 0.1 + t * (RAIL_X1 - (-HW + T + 0.1)), sag = Math.sin((t * 4 % 1) * Math.PI) * 0.12; m4.makeTranslation(x, H1 + 0.92 - sag, LOFT_Z + 0.06); im.setMatrixAt(i, m4); }
    const wire = []; for (let i = 0; i <= 80; i++) { const t = i / 80, x = -HW + T + 0.1 + t * (RAIL_X1 - (-HW + T + 0.1)), sag = Math.sin((t * 4 % 1) * Math.PI) * 0.12; wire.push(new THREE.Vector3(x, H1 + 0.92 - sag, LOFT_Z + 0.06)); }
    const wl = new THREE.Line(new THREE.BufferGeometry().setFromPoints(wire), new THREE.LineBasicMaterial({ color: '#3a3b38' })); root.add(wl);
    root.add(im); fairy.push(mat);
  }

  /* ---------- 7 个站点（第一期是占位：高亮 +「即将开放」） ---------- */
  const ST = [], CANDLES = [];
  const station = (id, name, en, grp, focus) => { grp.userData.st = id; grp.traverse((m) => { m.userData.st = id; }); ST.push({ id, name, en, grp, ...focus }); };
  // 01 蛋糕桌：两层奶油蛋糕 + 蜡烛
  {
    const g = new THREE.Group(); g.position.set(TABLE.x, 0.78, TABLE.z); root.add(g);
    add(new THREE.CylinderGeometry(0.2, 0.2, 0.012, 32), M.cream, 0, 0.006, 0, g);
    add(new THREE.CylinderGeometry(0.15, 0.15, 0.11, 32), M.paper, 0, 0.065, 0, g);
    add(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 32), M.paper, 0, 0.16, 0, g);
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.28; add(new THREE.SphereGeometry(0.018, 8, 6), M.cream, Math.cos(a) * 0.145, 0.12, Math.sin(a) * 0.145, g, { cast: false }); }
    for (let i = 0; i < 3; i++) { const a = (i / 3) * 6.28 + 1.05; add(new THREE.SphereGeometry(0.014, 8, 6), new THREE.MeshStandardMaterial({ color: '#7d2f2b', roughness: 0.35 }), Math.cos(a) * 0.078, 0.205, Math.sin(a) * 0.078, g, { cast: false }); }
    // 三根细蜡烛 + 火苗（点燃时才显示）
    const cdlMat = std({ color: '#f1ece2', roughness: 0.5 }), wickMat = std({ color: '#2a2622', roughness: 1 });
    const flameMat = new THREE.MeshBasicMaterial({ color: '#ffe2b0', transparent: true, opacity: 0.95, depthWrite: false });
    const fc = cnv(64, 64), fg = fc.getContext('2d'), fgr = fg.createRadialGradient(32, 32, 0, 32, 32, 32); fgr.addColorStop(0, 'rgba(255,220,160,.95)'); fgr.addColorStop(0.35, 'rgba(255,180,100,.3)'); fgr.addColorStop(1, 'rgba(255,170,90,0)'); fg.fillStyle = fgr; fg.fillRect(0, 0, 64, 64);
    const fTex = new THREE.CanvasTexture(fc);
    for (let i = 0; i < 3; i++) { const a = (i / 3) * 6.28, x = Math.cos(a) * 0.045, z = Math.sin(a) * 0.045;
      add(new THREE.CylinderGeometry(0.0055, 0.006, 0.065, 10), cdlMat, x, 0.232, z, g, { cast: false });
      add(new THREE.CylinderGeometry(0.0012, 0.0012, 0.012, 4), wickMat, x, 0.27, z, g, { cast: false, recv: false });
      const fl = add(new THREE.SphereGeometry(0.006, 10, 8), flameMat, x, 0.284, z, g, { cast: false, recv: false }); fl.scale.set(1, 2.3, 1); fl.visible = false;
      const hs = new THREE.Sprite(new THREE.SpriteMaterial({ map: fTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 })); hs.position.set(x, 0.285, z); hs.scale.setScalar(0.07); hs.visible = false; g.add(hs);
      CANDLES.push({ fl, hs, x, z, seed: i * 1.7 }); }
    // 「第 N 天」小插牌（两根竹签插在上层）
    const tc = cnv(256, 112), tt = new THREE.CanvasTexture(tc); tt.colorSpace = THREE.SRGBColorSpace; tt.anisotropy = 4;
    const topper = add(new THREE.PlaneGeometry(0.1, 0.044), new THREE.MeshStandardMaterial({ map: tt, roughness: 0.8, side: THREE.DoubleSide }), 0, 0.3, -0.06, g, { cast: false }); topper.rotation.x = -0.12;
    for (const sx of [-0.035, 0.035]) add(new THREE.CylinderGeometry(0.0012, 0.0012, 0.08, 4), M.timberLight, sx, 0.25, -0.062, g, { cast: false, recv: false });
    g.userData.topper = { c: tc, t: tt };
    put('ceramic_vase_03', { x: 0.25, z: -0.1, s: 0.7, p: g });
    station('cake', '蛋糕桌', 'CAKE TABLE', g, { at: [0, 0.12, 0], yaw: -0.25, pitch: 0.45, dist: 3.0 });
  }
  // 02 拍立得相机：放在书架边的小边几上
  {
    const st = put('side_table_01', { x: -2.0, z: -0.15, ry: Math.PI / 2 });
    const g = new THREE.Group(); g.position.set(-2.0, 0.55, -0.15); g.rotation.y = 0.9; root.add(g);
    box(0.16, 0.12, 0.11, M.cream, 0, 0.06, 0, g); box(0.16, 0.025, 0.11, M.ink, 0, 0.125, 0, g, { cast: false });
    add(new THREE.CylinderGeometry(0.035, 0.038, 0.03, 20).rotateX(Math.PI / 2), M.darkMetal, 0.01, 0.06, 0.065, g, { cast: false });
    add(new THREE.CylinderGeometry(0.022, 0.022, 0.034, 20).rotateX(Math.PI / 2), M.glass, 0.01, 0.06, 0.07, g, { cast: false });
    box(0.03, 0.02, 0.01, M.darkMetal, -0.05, 0.1, 0.056, g, { cast: false });
    box(0.1, 0.12, 0.004, M.paper, 0.02, 0.02, 0.11, g).rotation.x = -1.3;
    station('cam', '拍立得相机', 'INSTANT CAMERA', g, { at: [0, 0.05, 0], yaw: 0.95, pitch: 0.38, dist: 2.0, also: st });
  }
  // 03 小卡：茶几上一叠卡片
  {
    const g = new THREE.Group(); g.position.set(0.95, 0.305, -0.6); root.add(g);
    for (let i = 0; i < 5; i++) { const c = box(0.09, 0.004, 0.13, i % 2 ? M.paper : M.linenWhite, (i - 2) * 0.035, 0.002 + i * 0.004, (i % 3) * 0.01, g, { cast: false }); c.rotation.y = (i - 2) * 0.22; }
    box(0.09, 0.004, 0.13, M.ink, 0.12, 0.022, 0.06, g, { cast: false }).rotation.y = 0.5;
    station('card', '小卡', 'PHOTO CARDS', g, { at: [0, 0, 0], yaw: 0.15, pitch: 0.7, dist: 2.0 });
  }
  // 04 扭蛋机：楼梯下前方
  {
    const g = new THREE.Group(); g.position.set(1.25, 0, 1.35); g.rotation.y = -0.4; root.add(g);
    box(0.36, 0.5, 0.32, M.cream, 0, 0.25, 0, g); box(0.38, 0.04, 0.34, M.darkMetal, 0, 0.52, 0, g);
    add(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 20).rotateX(Math.PI / 2), M.metal, 0, 0.32, 0.17, g);
    box(0.1, 0.07, 0.02, M.darkMetal, 0, 0.14, 0.165, g, { cast: false });
    const dome = add(new THREE.SphereGeometry(0.19, 28, 20, 0, 6.28, 0, Math.PI / 1.7), M.glass, 0, 0.53, 0, g, { cast: false, recv: false }); dome.renderOrder = 3;
    const capCols = ['#e8e1d3', '#c9cbc6', '#8b8f8a', '#2f6233', '#d8c8a8', '#ffffff'];
    for (let i = 0; i < 16; i++) { const a = R() * 6.28, r = R() * 0.12; add(new THREE.SphereGeometry(0.04, 12, 10), new THREE.MeshStandardMaterial({ color: capCols[i % 6], roughness: 0.3 }), Math.cos(a) * r, 0.58 + R() * 0.07, Math.sin(a) * r, g, { cast: false }); }
    add(new THREE.SphereGeometry(0.03, 10, 8), M.darkMetal, 0, 0.75, 0, g);
    station('gacha', '扭蛋机', 'GACHA', g, { at: [0, 0.45, 0], yaw: 0.35, pitch: 0.3, dist: 2.4 });
  }
  // 05 回忆胶卷：阁楼栏杆外挂下来的一条胶片
  {
    const g = new THREE.Group(); g.position.set(-0.3, H1 - 0.25, LOFT_Z + 0.12); root.add(g);
    const n = 4, fw = 0.17;
    for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (fw + 0.02), y = -Math.sin((i / (n - 1)) * Math.PI) * 0.12;
      box(fw, 0.17, 0.006, M.ink, x, y, 0, g, { cast: false }); box(fw * 0.8, 0.11, 0.008, i % 2 ? M.linenWhite : M.paper, x, y, 0.001, g, { cast: false }); }
    add(new THREE.CylinderGeometry(0.003, 0.003, (fw + 0.02) * n + 0.2, 4).rotateZ(Math.PI / 2), M.rope, 0, 0.1, -0.005, g, { cast: false });
    station('film', '回忆胶卷', 'FILM ROLL', g, { at: [0, -0.04, 0], yaw: 0.28, pitch: 0.04, dist: 2.75 });
  }
  // 拍立得麻绳：阁楼前梁下、楼梯口左边，照片用小木夹夹着
  const PH = { x0: 0.3, x1: 1.62, y: H1 - 0.24, z: LOFT_Z + 0.1, sag: 0.07 };
  const phY = (t) => PH.y - Math.sin(t * Math.PI) * PH.sag;
  const photoG = new THREE.Group(); root.add(photoG);
  { const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push(new THREE.Vector3(PH.x0 + t * (PH.x1 - PH.x0), phY(t), PH.z)); }
    const tw = add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.0028, 3, false), M.rope, 0, 0, 0, photoG, { cast: false });
    for (const x of [PH.x0, PH.x1]) add(new THREE.SphereGeometry(0.008, 8, 6), M.darkMetal, x, PH.y, PH.z, photoG, { cast: false }); }
  const photoSlots = []; // {grp, mat, url}
  // 06 便签墙：右墙内侧（沙发一头上方）软木板 + 便签
  {
    const g = new THREE.Group(); g.position.set(HW - T - 0.012, 1.55, -1.15); g.rotation.y = -Math.PI / 2; root.add(g);
    box(0.95, 0.68, 0.025, M.cork, 0, 0, 0, g); 
    const fr = [[0, 0.35, 1.0, 0.04], [0, -0.35, 1.0, 0.04], [-0.49, 0, 0.04, 0.72], [0.49, 0, 0.04, 0.72]]; fr.forEach(([x, y, w, h]) => box(w, h, 0.035, M.timberLight, x, y, 0.005, g));
    // 7 张便签共用一张 4×2 的贴图（每格 128px），便签上的字由 setNotes 画上去
    const ac = cnv(512, 256), at = new THREE.CanvasTexture(ac); at.colorSpace = THREE.SRGBColorSpace; at.anisotropy = 4;
    const noteMat = new THREE.MeshStandardMaterial({ map: at, roughness: 0.92 });
    for (let i = 0; i < 7; i++) { const x = -0.3 + (i % 4) * 0.2 + (R() - 0.5) * 0.04, y = 0.13 - Math.floor(i / 4) * 0.26 + (R() - 0.5) * 0.04;
      const ng = new THREE.PlaneGeometry(0.13, 0.13), uv = ng.attributes.uv, cx = (i % 4) / 4, cy = 1 - (Math.floor(i / 4) + 1) / 2;
      for (let k = 0; k < uv.count; k++) uv.setXY(k, cx + uv.getX(k) / 4, cy + uv.getY(k) / 2);
      const n = add(ng, noteMat, x, y, 0.017, g, { cast: false }); n.rotation.z = (R() - 0.5) * 0.25;
      add(new THREE.SphereGeometry(0.008, 8, 6), i % 3 ? M.darkMetal : M.moss, x, y + 0.05, 0.022, g, { cast: false }); }
    g.userData.atlas = { c: ac, t: at };
    station('notes', '便签墙', 'NOTE WALL', g, { at: [0, 0, 0], yaw: -1.2, pitch: 0.12, dist: 2.3 });
  }
  // 07 信箱：门廊外，踏脚石旁的木柱上。箱体/前门/小旗/木柱的贴图都取自真实照片（Unsplash，见 ../LICENSES.md），
  // 前门是照片里那只旧镀锌信箱的正面，箱身的瓦楞纹是从同一张照片的侧面拉平做成的可平铺贴图。
  {
    const g = new THREE.Group(); g.position.set(1.35, GY, PORCH_Z1 + 0.55); g.rotation.y = -0.35; root.add(g);
    const TL = new THREE.TextureLoader();
    const tex = (n, f) => TL.load(`${BASE}img/mailbox3d-${n}.webp?v=c4`, (t) => { f && f(t); t.needsUpdate = true; renderer.shadowMap.needsUpdate = true; dirty = true; });
    // emissiveMap=照片本身：站点被选中时的「呼吸」高光按照片纹理发亮，夜里不会糊成一块灰
    const photo = (n, o = {}, f) => { const t = tex(n, f); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return std(Object.assign({ map: t, emissiveMap: t }, o)); };
    const rep = (x, y, rot) => (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); if (rot) { t.center.set(0.5, 0.5); t.rotation = rot; } };
    const wood = photo('post', { roughness: 0.92 }), woodDk = photo('post', { roughness: 0.95, color: '#b9b2a6' });
    const BW = 0.2, HS = 0.25, BR = 0.1, BL = 0.46, BY = 1.1;   // 宽、直边高、拱半径、长、箱底高度（照片里的比例）
    box(0.085, BY - 0.05, 0.085, wood, 0, (BY - 0.05) / 2, -0.05, g);            // 木柱
    box(0.1, 0.05, 0.4, woodDk, 0, BY - 0.025, 0, g);                          // 托板
    const metalSide = photo('side', { roughness: 0.42, metalness: 0.35 }, rep(1.4, 2.8));
    const metalTop = photo('side', { roughness: 0.4, metalness: 0.35 }, rep(3.5, 1.4, Math.PI / 2));
    const sideGeo = new THREE.PlaneGeometry(BL, HS);
    add(sideGeo.clone().rotateY(Math.PI / 2), metalSide, BW / 2, BY + HS / 2, 0, g);
    add(sideGeo.clone().rotateY(-Math.PI / 2), metalSide, -BW / 2, BY + HS / 2, 0, g);
    add(new THREE.CylinderGeometry(BR, BR, BL, 28, 1, true, Math.PI / 2, Math.PI).rotateX(Math.PI / 2), metalTop, 0, BY + HS, 0, g);
    add(new THREE.PlaneGeometry(BW, BL).rotateX(Math.PI / 2), M.darkMetal, 0, BY + 0.001, 0, g, { cast: false });
    const arch = new THREE.Shape(); arch.moveTo(-BW / 2, 0); arch.lineTo(BW / 2, 0); arch.lineTo(BW / 2, HS); arch.absarc(0, HS, BR, 0, Math.PI, false); arch.lineTo(-BW / 2, 0);
    const archGeo = () => { const ge = new THREE.ShapeGeometry(arch, 24), pp = ge.attributes.position, uv = ge.attributes.uv; for (let i = 0; i < pp.count; i++) uv.setXY(i, (pp.getX(i) + BW / 2) / BW, pp.getY(i) / (HS + BR)); return ge; };
    add(archGeo(), photo('front', { roughness: 0.45, metalness: 0.3 }), 0, BY, BL / 2 + 0.001, g);          // 前门（照片）
    add(archGeo().rotateY(Math.PI), metalSide, 0, BY, -BL / 2 - 0.001, g);                               // 后盖
    // 小旗：照片里抠出来的红旗，绕旗座转（放下=指向箱尾，竖起=照片里的样子）
    const flag = new THREE.Group(); flag.position.set(BW / 2 + 0.008, BY + 0.163, BL / 2 - 0.12); g.add(flag);
    add(new THREE.PlaneGeometry(0.085, 0.3).translate(0.0094, 0.16, 0).rotateY(Math.PI / 2), photo('flag', { roughness: 0.55, alphaTest: 0.5, side: THREE.DoubleSide }), 0, 0, 0, flag, { cast: false });
    box(0.012, 0.055, 0.032, new THREE.MeshBasicMaterial({ color: '#232421' }), 0.003, 0, 0, flag, { cast: false }); // 旗座（照片里是黑色塑料件）
    flag.rotation.x = -Math.PI / 2; g.userData.flag = flag;
    // 有新信：门缝下露出一个信角
    const peek = box(0.13, 0.004, 0.07, M.paper, 0, BY + 0.012, BL / 2 + 0.02, g, { cast: false }); peek.rotation.x = 0.12; peek.visible = false; g.userData.peek = peek;
    // 角色名木牌
    const nc = cnv(256, 96); const nt = new THREE.CanvasTexture(nc); nt.colorSpace = THREE.SRGBColorSpace; nt.anisotropy = 4;
    const sign = add(new THREE.PlaneGeometry(0.34, 0.13), new THREE.MeshStandardMaterial({ map: nt, emissiveMap: nt, roughness: 0.8 }), 0, 0.82, -0.005, g, { cast: false });
    g.userData.sign = { c: nc, t: nt };
    station('mail', '信箱', 'MAILBOX', g, { at: [0, 1.12, 0], yaw: 0.2, pitch: 0.22, dist: 2.6 });
  }
  const mailG = ST.find((s) => s.id === 'mail').grp;
  function paintSign(name) {
    const { c, t } = mailG.userData.sign, g = c.getContext('2d');
    g.fillStyle = '#9c7b5c'; g.fillRect(0, 0, 256, 96); for (let i = 0; i < 30; i++) { g.strokeStyle = `rgba(60,40,25,${Math.random() * 0.15})`; g.beginPath(); const y = Math.random() * 96; g.moveTo(0, y); g.lineTo(256, y + (Math.random() - 0.5) * 6); g.stroke(); }
    g.fillStyle = '#f1ece2'; g.font = '400 40px "Songti SC","Noto Serif SC",serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(name || '小屋').slice(0, 6), 128, 50); t.needsUpdate = true;
  }
  /* ---------- 第二期：站点在屋里的样子跟着数据变 ---------- */
  const cakeG = ST.find((s) => s.id === 'cake').grp, notesG = ST.find((s) => s.id === 'notes').grp;
  const HAND = '"CotHand","LXGW WenKai Screen","Kaiti SC","STKaiti","KaiTi","Songti SC","Noto Serif SC",serif';
  function paintTopper(txt) {
    const { c, t } = cakeG.userData.topper, g = c.getContext('2d'); g.clearRect(0, 0, 256, 112);
    g.fillStyle = '#f4f1ea'; g.beginPath(); g.roundRect ? g.roundRect(4, 4, 248, 104, 14) : g.rect(4, 4, 248, 104); g.fill();
    g.strokeStyle = 'rgba(47,98,51,.55)'; g.lineWidth = 3; g.beginPath(); g.roundRect ? g.roundRect(14, 14, 228, 84, 9) : g.rect(14, 14, 228, 84); g.stroke();
    g.fillStyle = '#1d2b22'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `400 46px ${HAND}`; g.fillText(String(txt || '').slice(0, 8), 128, 58); t.needsUpdate = true; dirty = true;
  }
  let candlesOn = false;
  function setCandles(on) { candlesOn = !!on; CANDLES.forEach((c) => { c.fl.visible = c.hs.visible = candlesOn; }); candleLight.intensity = candlesOn ? 0.9 : 0; dirty = true; }
  function wrapText(g, text, maxW, maxL) { const out = []; let cur = ''; for (const ch of String(text || '')) { if (ch === '\n') { out.push(cur); cur = ''; continue; } if (g.measureText(cur + ch).width > maxW) { out.push(cur); cur = ch; } else cur += ch; } if (cur) out.push(cur); if (out.length > maxL) { out.length = maxL; out[maxL - 1] = out[maxL - 1].slice(0, -1) + '…'; } return out; }
  const NOTE_COLS = ['#f4f1ea', '#e9e3d3', '#e1e5de', '#ece8e0', '#dcd6c8', '#f4f1ea', '#e6e0cf'];
  function setNotes(list) {
    const { c, t } = notesG.userData.atlas, g = c.getContext('2d'); list = list || [];
    for (let i = 0; i < 8; i++) { const x = (i % 4) * 128, y = Math.floor(i / 4) * 128, n = list[i];
      g.fillStyle = NOTE_COLS[i % 7]; g.fillRect(x, y, 128, 128); g.fillStyle = 'rgba(0,0,0,.05)'; g.fillRect(x, y + 118, 128, 10);
      if (n && n.text) { g.fillStyle = '#2a2f2a'; g.font = `400 17px ${HAND}`; g.textBaseline = 'top'; wrapText(g, n.text, 104, n.reply ? 3 : 5).forEach((l, k) => g.fillText(l, x + 12, y + 16 + k * 21));
        if (n.reply) { g.fillStyle = '#2f6233'; g.font = `400 15px ${HAND}`; wrapText(g, '↳ ' + n.reply, 104, 2).forEach((l, k) => g.fillText(l, x + 12, y + 84 + k * 18)); } }
      else { g.strokeStyle = 'rgba(40,40,30,.12)'; g.lineWidth = 2; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x + 16, y + 34 + k * 24); g.lineTo(x + 100 - k * 18, y + 34 + k * 24); g.stroke(); } } }
    t.needsUpdate = true; dirty = true;
  }
  let flagGoal = 0, flagK = 0;
  function setMail(fresh) { flagGoal = fresh ? 1 : 0; mailG.userData.peek.visible = !!fresh; if (O.reduced) { flagK = flagGoal; applyFlag(); } dirty = true; }
  function applyFlag() { const f = mailG.userData.flag; f.rotation.x = -(1 - flagK) * Math.PI / 2; f.updateMatrix(); }
  // 照片：每张是一张已经合成好的拍立得（含白边），挂在麻绳上最多 7 张（最新的在右边）
  const texLoader = new THREE.TextureLoader();
  async function setPhotos(urls, { fresh } = {}) {
    urls = (urls || []).slice(-7);
    for (let i = pickables.length - 1; i >= 0; i--) if (pickables[i].userData.st === 'photos') pickables.splice(i, 1);
    photoSlots.splice(0).forEach((p) => { photoG.remove(p.grp); p.grp.traverse((m) => { if (m.isMesh) { m.geometry.dispose(); if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); });
    const n = urls.length; if (!n) { dirty = true; return; }
    const texs = await Promise.all(urls.map((u) => new Promise((res) => { if (!u) return res(null); texLoader.load(u, (tx) => { tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; res(tx); }, undefined, () => res(null)); })));
    if (dead) return;
    texs.forEach((tx, i) => {
      const t = n === 1 ? 0.5 : 0.1 + (i / (n - 1)) * 0.8, x = PH.x0 + t * (PH.x1 - PH.x0), y = phY(t), w = 0.135, h = tx && tx.image ? w * (tx.image.height / tx.image.width) : w * 1.2;
      const grp = new THREE.Group(); grp.position.set(x, y, PH.z + 0.004); photoG.add(grp);
      const m = add(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tx, color: tx ? '#ffffff' : '#ece8e0', roughness: 0.6, side: THREE.DoubleSide }), 0, -h / 2 - 0.006, 0, grp, { cast: true, recv: false });
      m.userData.st = 'photos'; pickables.push(m);
      add(new THREE.BoxGeometry(0.012, 0.03, 0.008), M.timberLight, 0, -0.004, 0.003, grp, { cast: false, recv: false });
      const r0 = ((i * 7919) % 13 - 6) * 0.012; grp.rotation.z = r0;
      photoSlots.push({ grp, r0, t0: fresh && i === n - 1 && !O.reduced ? performance.now() : 0 });
    });
    renderer.shadowMap.needsUpdate = true; dirty = true;
  }
  // 站点高亮：自发光脉冲（材质按站点克隆一份）
  ST.forEach((s) => { s.mats = []; const seen = new Map(); const walk = (o) => o.traverse((m) => { if (m.isMesh && !m.userData.glass) { const ms = Array.isArray(m.material) ? m.material : [m.material]; const nm = ms.map((mt) => { if (!seen.has(mt)) { const c = mt.clone(); if (!c.emissive) return mt; c.userData.e0 = c.emissive.clone(); c.userData.ei0 = c.emissiveIntensity; seen.set(mt, c); s.mats.push(c); } return seen.get(mt) || mt; }); m.material = Array.isArray(m.material) ? nm : nm[0]; } }); walk(s.grp); if (s.also) walk(s.also); });
  // 点选的范围：站点里所有 mesh + 灯绳的透明命中体
  const pickables = []; ST.forEach((s) => s.grp.traverse((m) => { if (m.isMesh) { m.userData.st = s.id; pickables.push(m); } })); cord.traverse((m) => { if (m.isMesh) { m.userData.st = 'cord'; pickables.push(m); } });

  /* ---------- 每个角色的布置差异（毯子/抱枕的颜色、名牌） ---------- */
  const LINENS = ['#d9d2c5', '#c9cfc8', '#c8ccd0', '#d6c8bb', '#cbd1c2', '#d8d4cc'];
  function applyChar(seed, name) {
    const r = rng(seed + 3), base = LINENS[(seed % LINENS.length)];
    blanket.material.color.set(base); pillowMat.forEach((m, i) => m.color.set(i % 2 ? '#ffffff' : base).lerp(new THREE.Color('#ffffff'), 0.25 + r() * 0.2));
    paintSign(name); renderer.shadowMap.needsUpdate = true; dirty = true;
  }

  /* ---------- 昼夜 ---------- */
  let nightK = O.night ? 1 : 0, nightGoal = nightK, dirty = true;
  const halos = [];
  {
    const c = cnv(64, 64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,214,160,.9)'); gr.addColorStop(0.3, 'rgba(255,190,120,.25)'); gr.addColorStop(1, 'rgba(255,180,110,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    [[TABLE.x, 2.18, TABLE.z, 1.2], [0.75, H1 + 0.95, -1.75, 0.7], [1.0, 0.4, PORCH_Z1 - 0.3, 0.8]].forEach(([x, y, z, s]) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); sp.position.set(x, y, z); sp.scale.setScalar(s); root.add(sp); halos.push(sp); });
  }
  function applyLight(k) {
    scene.background.copy(BG_D).lerp(BG_N, k); scene.fog.color.copy(scene.background);
    hemi.intensity = lerp(1.1, 0.06, k); hemi.color.set('#f3f1ea').lerp(new THREE.Color('#5b6577'), k);
    sun.intensity = lerp(2.6, 0, k); fill.intensity = lerp(0.55, 0.0, k); moon.intensity = lerp(0, 0.22, k);
    scene.environmentIntensity = lerp(0.35, 0.05, k);
    warm.forEach((l) => { l.intensity = l.userData.on * k * 1.0; });
    M.bulb.emissiveIntensity = k * 6; M.shade.emissiveIntensity = k * 0.9; fairy.forEach((m) => (m.emissiveIntensity = k * 4));
    halos.forEach((h) => (h.material.opacity = k * 0.85));
    M.glass.opacity = lerp(0.16, 0.32, k); M.glass.color.set('#dfe7e4').lerp(new THREE.Color('#20252a'), k);
    renderer.toneMappingExposure = lerp(1.0, 1.15, k);
    oilLamp.traverse((m) => { if (m.isMesh && /flame/i.test(m.material.name)) { m.material.emissive = new THREE.Color('#ffb54a'); m.material.emissiveIntensity = k * 3; } });
  }
  applyLight(nightK);

  /* ---------- 镜头 ---------- */
  const OV = { at: new THREE.Vector3(-0.1, 2.2, 0.55), yaw: -0.36, pitch: 0.33, dist: 17.5 };
  const cam = { at: OV.at.clone(), yaw: OV.yaw, pitch: OV.pitch, dist: OV.dist };
  const goal = { at: OV.at.clone(), yaw: OV.yaw, pitch: OV.pitch, dist: OV.dist };
  let focusId = null, fly = null, offY = 0;
  const fitDist = () => { const a = camera.aspect; return a < 0.6 ? 32 * Math.min(1.3, 0.462 / a) : 20; };
  function place() {
    const cp = Math.cos(cam.pitch); camera.position.set(cam.at.x + Math.sin(cam.yaw) * cp * cam.dist, cam.at.y + Math.sin(cam.pitch) * cam.dist, cam.at.z + Math.cos(cam.yaw) * cp * cam.dist); camera.lookAt(cam.at);
  }
  const limits = () => focusId ? { y0: goal.yaw0 - 0.45, y1: goal.yaw0 + 0.45, p0: 0.02, p1: 0.95, d0: 0.9, d1: 4 } : { y0: -0.85, y1: 0.85, p0: 0.06, p1: 0.85, d0: 6, d1: fitDist() * 1.15 };
  function goOverview(instant) { focusId = null; goal.at.copy(OV.at); goal.yaw = OV.yaw; goal.pitch = OV.pitch; goal.dist = fitDist(); startFly(instant); highlight(null); O.onFocus && O.onFocus(null); }
  function focus(id, instant) {
    const s = ST.find((x) => x.id === id); if (!s) return goOverview(instant);
    focusId = id; s.grp.updateWorldMatrix(true, true); const p = new THREE.Vector3(...s.at).applyMatrix4(s.grp.matrixWorld);
    goal.at.copy(p); goal.yaw = s.yaw; goal.yaw0 = s.yaw; goal.pitch = s.pitch; goal.dist = s.dist * (camera.aspect < 0.6 ? 1.15 : 1); startFly(instant); highlight(s); O.onFocus && O.onFocus(s);
  }
  const SPOTS = { photos: { id: 'photos', name: '照片绳', en: 'PHOTO STRING', at: [(PH.x0 + PH.x1) / 2, PH.y - 0.1, PH.z], yaw: -0.32, pitch: 0.03, dist: 1.55 } };
  function focusSpot(id, instant) { const s = SPOTS[id]; if (!s) return; focusId = id; goal.at.set(...s.at); goal.yaw = s.yaw; goal.yaw0 = s.yaw; goal.pitch = s.pitch; goal.dist = s.dist * (camera.aspect < 0.6 ? 1.15 : 1); startFly(instant); highlight(null); O.onFocus && O.onFocus(s); }
  function startFly(instant) { if (instant || O.reduced) { cam.at.copy(goal.at); cam.yaw = goal.yaw; cam.pitch = goal.pitch; cam.dist = goal.dist; fly = null; dirty = true; return; }
    fly = { t0: performance.now(), dur: 1100, from: { at: cam.at.clone(), yaw: cam.yaw, pitch: cam.pitch, dist: cam.dist } }; }
  let hl = null;
  function highlight(s) { if (hl) hl.mats.forEach((m) => { m.emissive.copy(m.userData.e0); m.emissiveIntensity = m.userData.ei0; }); hl = s; if (s) { s.t0 = performance.now(); s.settled = false; } dirty = true; }

  /* ---------- 手势 ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const touches = new Map(); let drag = null, pinch = null, moved = false;
  const P = (e) => ({ x: e.clientX, y: e.clientY });
  function pick(x, y) {
    const r = cv.getBoundingClientRect(); ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables, false)[0]; return hit ? hit.object.userData.st : null;
  }
  function onDown(e) { if (touches.size >= 2) return; cv.setPointerCapture && cv.setPointerCapture(e.pointerId); touches.set(e.pointerId, P(e)); moved = false;
    if (touches.size === 1) drag = { ...P(e), yaw: goal.yaw, pitch: goal.pitch };
    else { const [a, b] = [...touches.values()]; pinch = { span: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), dist: goal.dist }; drag = null; moved = true; } }
  function onMove(e) { const p = touches.get(e.pointerId); if (!p) return; p.x = e.clientX; p.y = e.clientY; const L = limits();
    if (pinch && touches.size === 2) { const [a, b] = [...touches.values()]; const sp = Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)); goal.dist = Math.max(L.d0, Math.min(L.d1, (pinch.dist * pinch.span) / sp)); fly = null; dirty = true; }
    else if (drag) { const dx = p.x - drag.x, dy = p.y - drag.y; if (Math.abs(dx) + Math.abs(dy) > 6) moved = true; if (moved) { goal.yaw = Math.max(L.y0, Math.min(L.y1, drag.yaw - dx * 0.006)); goal.pitch = Math.max(L.p0, Math.min(L.p1, drag.pitch + dy * 0.004)); fly = null; dirty = true; } } }
  function onUp(e) { if (!touches.delete(e.pointerId)) return; if (!touches.size) { if (!moved && drag) tap(e.clientX, e.clientY); drag = null; pinch = null; } else if (touches.size === 1) { const [p] = [...touches.values()]; drag = { ...p, yaw: goal.yaw, pitch: goal.pitch }; pinch = null; } }
  function onWheel(e) { e.preventDefault(); const L = limits(); goal.dist = Math.max(L.d0, Math.min(L.d1, goal.dist * Math.exp(Math.max(-1, Math.min(1, e.deltaY * 0.0015))))); fly = null; dirty = true; }
  cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove); cv.addEventListener('pointerup', onUp); cv.addEventListener('pointercancel', onUp); cv.addEventListener('wheel', onWheel, { passive: false });
  let cordAnim = 0;
  function tap(x, y) {
    const id = pick(x, y);
    if (id === 'cord') { pull(); return; }
    if (id === 'photos') { if (focusId === 'photos') { O.onFocus && O.onFocus(SPOTS.photos, true); return; } focusSpot('photos'); return; }
    if (id) { if (id === focusId) { O.onFocus && O.onFocus(ST.find((s) => s.id === id), true); return; } focus(id); return; }
    if (focusId) goOverview();
  }
  function pull() { cordAnim = performance.now(); setNight(nightGoal < 0.5); O.onToggle && O.onToggle(nightGoal > 0.5); }
  function setNight(on, instant) { nightGoal = on ? 1 : 0; if (instant || O.reduced) { nightK = nightGoal; applyLight(nightK); } renderer.shadowMap.needsUpdate = true; dirty = true; }

  /* ---------- 标签投影 ---------- */
  const v3 = new THREE.Vector3();
  function project(id) {
    const s = id === 'cord' ? { grp: cord, at: [0, 1.6, 0] } : ST.find((x) => x.id === id); if (!s) return null;
    s.grp.updateWorldMatrix(true, false); v3.set(...(s.tagAt || s.at)).applyMatrix4(s.grp.matrixWorld); v3.project(camera);
    return { x: (v3.x + 1) / 2 * W0(), y: (1 - v3.y) / 2 * H0(), vis: v3.z < 1 && Math.abs(v3.x) < 1.1 && Math.abs(v3.y) < 1.1 };
  }

  /* ---------- 循环 ---------- */
  let raf = 0, paused = false, dead = false, lastT = 0, lastShadowK = -1;
  function frame(now) {
    raf = 0; if (dead || paused) return;
    let anim = false;
    if (fly) { const t = Math.min(1, (now - fly.t0) / fly.dur), k = ease(t); cam.at.lerpVectors(fly.from.at, goal.at, k); cam.yaw = lerp(fly.from.yaw, goal.yaw, k); cam.pitch = lerp(fly.from.pitch, goal.pitch, k); cam.dist = lerp(fly.from.dist, goal.dist, k) + Math.sin(Math.PI * k) * 0.6 * (fly.from.dist > goal.dist ? 1 : 0.4); if (t >= 1) fly = null; anim = true; }
    else { const d = Math.abs(cam.yaw - goal.yaw) + Math.abs(cam.pitch - goal.pitch) + Math.abs(cam.dist - goal.dist) * 0.1 + cam.at.distanceTo(goal.at); if (d > 1e-4) { const f = 0.16; cam.yaw = lerp(cam.yaw, goal.yaw, f); cam.pitch = lerp(cam.pitch, goal.pitch, f); cam.dist = lerp(cam.dist, goal.dist, f); cam.at.lerp(goal.at, f); anim = true; } }
    if (Math.abs(nightK - nightGoal) > 1e-3) { nightK += Math.sign(nightGoal - nightK) * Math.min(Math.abs(nightGoal - nightK), (now - (lastT || now)) / 700); applyLight(nightK); anim = true; }
    if (hl && !hl.settled) { const el = now - hl.t0, still = O.reduced || el > 2640; const p = still ? 0.25 : 0.5 - 0.5 * Math.cos(el / 420); hl.mats.forEach((m) => { m.emissive.set('#fff3dc'); m.emissiveIntensity = 0.06 + p * 0.22; }); if (still) hl.settled = true; anim = true; } // 呼吸两下就停，省电
    if (candlesOn && (focusId === 'cake' || fly) && !O.reduced) { const tt = now / 1000; CANDLES.forEach((c) => { const f = 1 + Math.sin(tt * 11 + c.seed) * 0.08 + Math.sin(tt * 23.7 + c.seed * 3) * 0.06; c.fl.scale.set(1, 2.3 * f, 1); c.fl.position.x = c.x + Math.sin(tt * 7 + c.seed) * 0.0008; c.fl.updateMatrix(); c.hs.material.opacity = 0.75 + (f - 1) * 1.5; }); candleLight.intensity = 0.85 + Math.sin(tt * 13) * 0.08; anim = true; }
    if (Math.abs(flagK - flagGoal) > 1e-3) { flagK += Math.sign(flagGoal - flagK) * Math.min(Math.abs(flagGoal - flagK), Math.max(0.01, (now - (lastT || now)) / 650)); applyFlag(); anim = true; } // 按时间走，掉帧也是 0.65 秒竖起
    for (const p of photoSlots) if (p.t0) { const e = (now - p.t0) / 1000; if (e > 3.2) { p.t0 = 0; p.grp.rotation.z = p.r0; } else { p.grp.rotation.z = p.r0 + Math.sin(e * 6.5) * 0.35 * Math.exp(-e * 1.4); p.grp.position.y = PH.y - 0.02 - Math.max(0, 0.06 * (1 - e * 3)); } p.grp.updateMatrix(); anim = true; }
    if (cordAnim) { const t = (now - cordAnim) / 500; const d = t < 1 ? Math.sin(t * Math.PI) * 0.12 : 0; bead.position.y = 1.55 - d; cordLine.scale.y = 1 + d / 0.62; cordLine.position.y = 2.18 - 0.31 * (1 + d / 0.62); if (t >= 1) cordAnim = 0; anim = true; }
    { const want = focusId ? H0() * 0.15 : 0; if (Math.abs(offY - want) > 0.3) { offY = O.reduced ? want : lerp(offY, want, 0.12); if (offY > 0.3) camera.setViewOffset(W0(), H0(), 0, offY, W0(), H0()); else camera.clearViewOffset(); anim = true; } }
    if (anim || dirty) {
      place();
      if (sun.intensity > 0.01 && renderer.shadowMap.needsUpdate !== true && lastShadowK !== (nightK > 0.99)) { renderer.shadowMap.needsUpdate = true; }
      lastShadowK = nightK > 0.99;
      renderer.render(scene, camera); dirty = false; O.onFrame && O.onFrame();
    }
    lastT = now;
    raf = requestAnimationFrame(frame);
  }
  function resize() { const w = W0(), h = H0(); renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); if (!focusId) { goal.dist = fitDist(); cam.dist = goal.dist; } dirty = true; }
  const ro = window.ResizeObserver ? new ResizeObserver(resize) : null; ro && ro.observe(host);
  const vis = () => { if (document.hidden) api.pause(); else api.resume(); };
  document.addEventListener('visibilitychange', vis);
  // 静态物体不再更新矩阵
  root.traverse((o) => { if (o !== cord && !cord.children.includes(o)) { o.updateMatrix(); o.matrixAutoUpdate = false; } });
  ST.forEach((s) => s.grp.traverse((o) => { o.matrixAutoUpdate = false; }));
  cord.matrixAutoUpdate = true; cord.traverse((o) => (o.matrixAutoUpdate = true));
  halos.forEach((h) => (h.matrixAutoUpdate = true));
  CANDLES.forEach((c) => { c.fl.matrixAutoUpdate = true; });

  applyChar(O.seed || 1, O.name);
  resize(); goOverview(true); renderer.shadowMap.needsUpdate = true;
  renderer.compile(scene, camera);
  raf = requestAnimationFrame(frame);

  const api = {
    stations: ST.map((s) => ({ id: s.id, name: s.name, en: s.en })),
    focus, overview: () => goOverview(), next(d = 1) { const i = ST.findIndex((s) => s.id === focusId); focus(ST[(i + d + ST.length) % ST.length].id); },
    focused: () => focusId, project, setNight, isNight: () => nightGoal > 0.5, pull,
    setChar({ seed, name, night }) { applyChar(seed || 1, name); if (night != null) setNight(night, true); goOverview(true); },
    pause() { paused = true; if (raf) cancelAnimationFrame(raf); raf = 0; },
    resume() { if (dead) return; paused = false; dirty = true; if (!raf) raf = requestAnimationFrame(frame); },
    pickAt: pick, focusSpot, setCandles, setTopper: paintTopper, setNotes, setMail, setPhotos,
    zoomK: () => (focusId ? 0 : cam.dist / fitDist()), render() { dirty = true; },
    dispose() { dead = true; if (raf) cancelAnimationFrame(raf); ro && ro.disconnect(); document.removeEventListener('visibilitychange', vis);
      scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; ms.forEach((m) => { for (const k in m) { const v = m[k]; if (v && v.isTexture) v.dispose(); } m.dispose(); }); });
      envTex.dispose(); renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); cv.remove(); },
    _dbg: { scene, camera, cam, goal, renderer, lib, subs, ST },
  };
  return api;
}

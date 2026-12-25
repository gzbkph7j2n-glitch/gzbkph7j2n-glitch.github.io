/* 独立排查浮层：只读诊断信息，不修改任何游戏逻辑与布局 */
(function () {
  'use strict';
  var VER = '原版还原 · v1.6';
  if (document.getElementById('diagRoot')) return;

  var root = document.createElement('div');
  root.id = 'diagRoot';
  root.innerHTML =
    '<div id="diagPanel"><div id="diagHead"><span>排查面板 · ' + VER + '</span>' +
    '<button id="diagClose" type="button">收起</button></div>' +
    '<div id="diagBody">读取中…</div></div>' +
    '<button id="diagToggle" type="button">🐞 ' + VER + '</button>';
  document.body.appendChild(root);

  var body = document.getElementById('diagBody');
  var toggle = document.getElementById('diagToggle');
  document.getElementById('diagClose').onclick = function () { root.className = 'diagMini'; };
  toggle.onclick = function () { root.className = root.className === 'diagMini' ? '' : 'diagMini'; };

  function r(v) { return Math.round(v); }
  function sup(a, b) {
    try { return window.CSS && CSS.supports ? (CSS.supports(a, b) ? '✓' : '✗') : '?'; }
    catch (e) { return '?'; }
  }
  function supC(a) {
    try { return window.CSS && CSS.supports ? (CSS.supports(a) ? '✓' : '✗') : '?'; }
    catch (e) { return '?'; }
  }
  function info(sel) {
    var el = document.querySelector(sel);
    if (!el) return sel + '  [不存在]';
    var cs = getComputedStyle(el);
    var b = el.getBoundingClientRect();
    var line = sel + '  ' + r(b.left) + ',' + r(b.top) + ' ' + r(b.width) + '×' + r(b.height) +
      '  display:' + cs.display + ' opacity:' + cs.opacity;
    if (cs.transform && cs.transform !== 'none') line += ' transform:' + cs.transform;
    if (cs.translate && cs.translate !== 'none') line += ' translate:' + cs.translate;
    if (el.id === 'message' || el.id === 'hint') {
      line += ' 「' + (el.textContent || '').replace(/\s+/g, ' ').slice(0, 36) + '」';
    }
    return line;
  }
  var fps = 0, fCount = 0, fStart = 0;
  function tick(t) {
    if (!fStart) fStart = t;
    fCount++;
    if (t - fStart >= 1000) { fps = Math.round(fCount * 1000 / (t - fStart)); fCount = 0; fStart = t; }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  function refresh() {
    var s = [];
    s.push('版本  ' + VER);
    s.push('帧率  ' + (fps || '…') + ' fps');
    s.push('视口  ' + innerWidth + '×' + innerHeight + '  ' + (innerWidth > innerHeight ? '横屏' : '竖屏') + '  dpr:' + (devicePixelRatio || 1));
    s.push('屏幕  ' + (screen.width || '?') + '×' + (screen.height || '?') + '  angle:' +
      (screen.orientation ? screen.orientation.angle : (window.orientation || 0)));
    s.push('支持  aspect-ratio:' + sup('aspect-ratio', '1') + '  dvh:' + sup('height', '100dvh') +
      '  env():' + sup('top', 'env(safe-area-inset-top)') + '  hover:' + supC('(hover: hover)'));
    s.push('触摸  maxTouchPoints:' + (navigator.maxTouchPoints || 0) + '  coarse:' + supC('(any-pointer: coarse)'));
    s.push('UA    ' + (navigator.userAgent || '').slice(0, 95));
    s.push('--- 元素位置 (x,y 宽×高) ---');
    var list = ['#game', 'header', '#view', '#message', '#hint', 'footer', '#joystick', '#knob', '#skills'];
    for (var i = 0; i < list.length; i++) s.push(info(list[i]));
    s.push('--- 状态 ---');
    var hud = document.getElementById('hud');
    var title = document.getElementById('title');
    s.push('hud hidden:' + (hud ? hud.hidden : '?') + '  title display:' + (title ? getComputedStyle(title).display : '?'));
    s.push('页面尺寸 ' + document.documentElement.scrollWidth + '×' + document.documentElement.scrollHeight);
    body.textContent = s.join('\n');
  }
  refresh();
  setInterval(refresh, 1500);
  addEventListener('resize', refresh);
  addEventListener('orientationchange', function () { setTimeout(refresh, 200); });
})();

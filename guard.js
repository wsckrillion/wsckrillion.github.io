/* Krillion · page guard — turns off right-click and the usual inspect shortcuts. */
(function () {
  var toastShown = false;

  function toast() {
    if (toastShown) return;
    toastShown = true;
    setTimeout(function () { toastShown = false; }, 1200);
    try {
      var el = document.createElement('div');
      el.textContent = 'INSPECTING IS OFF';
      el.setAttribute('role', 'status');
      el.style.cssText = [
        'position:fixed', 'left:50%', 'bottom:26px', 'transform:translateX(-50%)',
        'background:#000', 'color:#fff', 'font:600 10px/1 system-ui,-apple-system,"Segoe UI",sans-serif',
        'letter-spacing:.16em', 'padding:11px 16px', 'z-index:2147483647',
        'pointer-events:none', 'opacity:0', 'transition:opacity .16s ease', 'border-radius:2px'
      ].join(';');
      (document.body || document.documentElement).appendChild(el);
      requestAnimationFrame(function () { el.style.opacity = '1'; });
      setTimeout(function () {
        el.style.opacity = '0';
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
      }, 1300);
    } catch (e) {}
  }

  function blocked(e) {
    try { e.preventDefault(); e.stopPropagation(); } catch (err) {}
    toast();
    return false;
  }

  /* right click / long press menu */
  document.addEventListener('contextmenu', blocked, true);

  /* keyboard shortcuts: F12, Ctrl/Cmd+Shift+I J C K, Ctrl/Cmd+U, Ctrl/Cmd+S */
  document.addEventListener('keydown', function (e) {
    var k = String(e.key || '').toLowerCase();
    var mod = e.ctrlKey || e.metaKey;
    var devtools = (e.key === 'F12') ||
      (mod && e.shiftKey && (k === 'i' || k === 'j' || k === 'c' || k === 'k')) ||
      (mod && !e.shiftKey && (k === 'u' || k === 's'));
    if (devtools) return blocked(e);
  }, true);

  /* dragging media off the page */
  document.addEventListener('dragstart', function (e) {
    var t = e.target;
    if (t && (t.tagName === 'IMG' || t.tagName === 'VIDEO' || t.tagName === 'CANVAS')) {
      try { e.preventDefault(); } catch (err) {}
    }
  }, true);
})();

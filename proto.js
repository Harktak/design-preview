(function () {
  var frame = document.querySelector('.frame');
  var W = 1440, H = 900;
  var barEl = document.getElementById('hkbar');
  function barH() { return barEl ? barEl.offsetHeight : 58; }
  var useZoom = (function () { try { return CSS.supports('zoom', '1'); } catch (e) { return false; } })();
  var manual = null;
  try { manual = localStorage.getItem('hkzoom'); } catch (e) {}

  function fit() {
    var byW = (window.innerWidth || W) / W;
    var byH = ((window.innerHeight || H) - barH()) / H;
    return Math.min(1, byW, byH);
  }
  function apply(z) {
    z = Math.max(0.15, Math.min(2, z));
    if (!frame) return z;
    if (useZoom) { frame.style.zoom = z; }
    else {
      frame.style.transformOrigin = 'top left';
      frame.style.transform = 'scale(' + z + ')';
      document.body.style.height = (H * z + barH()) + 'px';
    }
    var lab = document.getElementById('hkzoomlabel');
    if (lab) lab.textContent = Math.round(z * 100) + '%';
    return z;
  }
  document.body.style.paddingBottom = barH() + 'px';
  var current = manual ? parseFloat(manual) : fit();
  apply(current);

  var back = document.getElementById('hkback');
  if (back) back.addEventListener('click', function () {
    if (history.length > 1) history.back(); else location.href = 'index.html';
  });

  var btn = document.getElementById('hkjumpbtn');
  var panel = document.getElementById('hkjump');
  if (btn && panel) btn.addEventListener('click', function () {
    panel.hidden = !panel.hidden;
    btn.textContent = panel.hidden ? 'All 53 screens \u25be' : 'Close list \u25b4';
  });

  if (panel && (location.hash === '#screens' || location.hash === '#jump')) {
    panel.hidden = false; if (btn) btn.textContent = 'Close list \u25b4';
  }

  function setZ(z) { manual = String(apply(z)); try { localStorage.setItem('hkzoom', manual); } catch (e) {} }
  function cur() { return manual ? parseFloat(manual) : fit(); }
  var zo = document.getElementById('hkzo'), zi = document.getElementById('hkzi'), zf = document.getElementById('hkzf');
  if (zo) zo.addEventListener('click', function () { setZ(cur() - 0.1); });
  if (zi) zi.addEventListener('click', function () { setZ(cur() + 0.1); });
  if (zf) zf.addEventListener('click', function () { manual = null; try { localStorage.removeItem('hkzoom'); } catch (e) {} apply(fit()); });

  var t = null;
  window.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(function () { document.body.style.paddingBottom = barH() + 'px'; if (!manual) apply(fit()); }, 150);
  });

  var toast = null, tt = null;
  function say(msg) {
    if (!toast) { toast = document.createElement('div'); toast.className = 'hktoast'; document.body.appendChild(toast); }
    toast.textContent = msg;
    toast.className = 'hktoast on';
    clearTimeout(tt);
    tt = setTimeout(function () { toast.className = 'hktoast'; }, 2800);
  }
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('.hk-noop') : null;
    if (!el) return;
    e.preventDefault(); e.stopPropagation();
    say(el.getAttribute('data-note') || 'This control is not wired in the prototype.');
  }, true);
})();

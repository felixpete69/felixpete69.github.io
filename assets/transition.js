/* Page transition shared by index.html, about.html and nanjing.html.
   Leaving: a yellow curtain rises from the bottom, a small thumbnail and the
   destination's name decode in the middle, then the browser navigates.
   Arriving: the page starts under the curtain (html.arriving, set in <head>)
   and the curtain lifts away upwards. */
(function () {
  var D = document, H = D.documentElement;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var KEY = 'qf-go';
  var GL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

  var css = '' +
    '#qf-curtain{position:fixed;inset:0;z-index:9999;background:#f3ec8e;color:#111311;display:grid;place-items:center;pointer-events:none;' +
    'clip-path:inset(100% 0 0 0);visibility:hidden}' +
    '#qf-curtain.up{visibility:visible;pointer-events:auto;clip-path:inset(0 0 0 0);transition:clip-path .7s cubic-bezier(.7,0,.2,1)}' +
    '#qf-curtain.full{visibility:visible;clip-path:inset(0 0 0 0);transition:none}' +
    '#qf-curtain.lift{visibility:visible;clip-path:inset(0 0 100% 0);transition:clip-path .8s cubic-bezier(.7,0,.2,1)}' +
    '#qf-curtain .c-in{display:grid;justify-items:center;gap:22px;text-align:center;padding:0 16px}' +
    '#qf-curtain .c-pic{width:clamp(120px,15vw,200px);aspect-ratio:16/10;overflow:hidden;opacity:0;transform:translateY(14px);transition:opacity .4s .25s,transform .6s .25s cubic-bezier(.2,.7,.1,1)}' +
    '#qf-curtain .c-pic img{width:100%;height:100%;object-fit:cover;display:block}' +
    '#qf-curtain .c-t{font-family:"Archivo",Arial,sans-serif;font-weight:850;font-stretch:78%;text-transform:uppercase;letter-spacing:-.03em;line-height:.9;' +
    'font-size:clamp(34px,4.6vw,72px);max-width:12ch;opacity:0;transition:opacity .2s .2s}' +
    '#qf-curtain .c-t i{font-family:"Source Serif 4",Georgia,serif;font-weight:400;text-transform:none;letter-spacing:-.01em}' +
    '#qf-curtain.up .c-pic,#qf-curtain.full .c-pic{opacity:1;transform:none}' +
    '#qf-curtain.up .c-t,#qf-curtain.full .c-t{opacity:1}' +
    '#qf-curtain .c-n{position:absolute;bottom:calc(22px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);' +
    'font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.06em;font-variant-numeric:tabular-nums}' +
    'html.arriving body::after{content:"";position:fixed;inset:0;background:#f3ec8e;z-index:9998}';
  var st = D.createElement('style'); st.textContent = css; D.head.appendChild(st);

  var cur = D.createElement('div'); cur.id = 'qf-curtain'; cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = '<div class="c-in"><div class="c-pic"></div><div class="c-t"></div></div><div class="c-n">000</div>';
  D.body.appendChild(cur);
  var pic = cur.querySelector('.c-pic'), ttl = cur.querySelector('.c-t'), num = cur.querySelector('.c-n');

  /* mixed-face title: every third letter set in italic serif, like a type specimen */
  function mixed(t) {
    var out = '';
    for (var i = 0; i < t.length; i++) {
      var c = t[i].replace(/[&<>]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[x]; });
      out += (i % 3 === 1 && /[a-z]/i.test(c)) ? '<i>' + c.toLowerCase() + '</i>' : c;
    }
    return out;
  }
  function decode(t, ms) {
    var t0 = performance.now(), n = t.length;
    (function s(now) {
      var p = Math.min(1, (now - t0) / ms), o = '';
      for (var i = 0; i < n; i++) o += (t[i] === ' ' || p * 1.3 > i / n + .3) ? t[i] : GL[(Math.random() * GL.length) | 0];
      ttl.innerHTML = mixed(p < 1 ? o : t);
      if (p < 1) requestAnimationFrame(s);
    })(t0);
  }
  function fill(d) {
    pic.innerHTML = d.img ? '<img alt="" src="' + d.img + '">' : '';
    pic.style.display = d.img ? '' : 'none';
    ttl.innerHTML = mixed(d.title || '');
  }
  function count(from, to, ms) {
    var t0 = performance.now();
    (function s(now) { var p = Math.min(1, (now - t0) / ms); num.textContent = String(Math.round(from + (to - from) * p)).padStart(3, '0'); if (p < 1) requestAnimationFrame(s); })(t0);
  }

  /* ---------- leaving ---------- */
  function go(href, d, source) {
    if (calm) { location.href = href; return; }
    try { sessionStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
    if (source) { source.style.transition = 'transform .5s cubic-bezier(.2,.7,.1,1)'; source.style.transform = 'scale(.94)'; }
    fill(d);
    cur.classList.remove('lift', 'full');
    void cur.offsetWidth;
    cur.classList.add('up');
    decode(d.title || '', 650);
    count(0, 60, 700);
    setTimeout(function () { location.href = href; }, 820);
  }

  function titleFor(a) {
    if (a.dataset.go) return a.dataset.go;
    var p = a.getAttribute('href').split('#')[0];
    if (!p || p === 'index.html' || p === './') return 'Qi Feng';
    if (p === 'about.html') return a.hash && a.hash.length > 1 ? a.textContent.trim() || 'About' : 'About';
    if (p === 'nanjing.html') return '3D Nanjing';
    return a.textContent.trim();
  }

  D.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (!/^(index|about|nanjing|works|project)\.html(\?[^#]*)?(#.*)?$|^\.\/?$/.test(href)) return;
    var here = (location.pathname.split('/').pop() || 'index.html') + location.search;
    var there = href.split('#')[0] || 'index.html';
    if (there === here) return; /* same-page anchors scroll as usual */
    e.preventDefault();
    var img = a.dataset.thumb || (a.querySelector('img') && a.querySelector('img').getAttribute('src')) || '';
    go(href, { title: titleFor(a), img: img }, a.classList.contains('tile') ? a : null);
  });

  /* ---------- arriving ---------- */
  var d = null;
  try { d = JSON.parse(sessionStorage.getItem(KEY) || 'null'); sessionStorage.removeItem(KEY); } catch (e) {}
  if (d && !calm) {
    fill(d);
    cur.classList.add('full');
    num.textContent = '060';
    H.classList.remove('arriving');
    count(60, 100, 500);
    setTimeout(function () {
      cur.classList.remove('full');
      cur.classList.add('lift');
      setTimeout(function () { cur.classList.remove('lift'); }, 900);
      D.dispatchEvent(new CustomEvent('qf:arrived'));
    }, 560);
  } else {
    H.classList.remove('arriving');
  }
  /* returning with the back button from a page that was leaving */
  addEventListener('pageshow', function (ev) { if (ev.persisted) { cur.classList.remove('up', 'full', 'lift'); D.querySelectorAll('.tile').forEach(function (t) { t.style.transform = ''; }); } });
})();

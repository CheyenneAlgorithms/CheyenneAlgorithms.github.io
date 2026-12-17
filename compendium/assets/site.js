// Compendium: front-page search, and filter / sort on the list pages.
(function () {
  // ---- front-page search over window.COMPENDIUM
  var q = document.getElementById('q'), hits = document.getElementById('hits');
  if (q && hits && window.COMPENDIUM) {
    var sel = -1;
    function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
    function render() {
      var t = norm(q.value.trim());
      hits.innerHTML = ''; sel = -1;
      if (!t) { hits.classList.remove('open'); return; }
      var found = window.COMPENDIUM.filter(function (x) { return norm(x.t + ' ' + x.s).indexOf(t) >= 0; }).slice(0, 8);
      if (!found.length) {
        hits.innerHTML = '<li><a><span>Nothing found yet.</span></a></li>';
      }
      found.forEach(function (x) {
        var li = document.createElement('li'), a = document.createElement('a');
        a.href = x.u;
        a.innerHTML = '<b></b><span></span><i></i>';
        a.children[0].textContent = x.t; a.children[1].textContent = x.s; a.children[2].textContent = x.k;
        li.appendChild(a); hits.appendChild(li);
      });
      hits.classList.add('open');
    }
    q.addEventListener('input', render);
    q.addEventListener('keydown', function (ev) {
      var links = hits.querySelectorAll('a[href]');
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        sel = Math.max(0, Math.min(links.length - 1, sel + (ev.key === 'ArrowDown' ? 1 : -1)));
        links.forEach(function (l, i) { l.classList.toggle('sel', i === sel); });
      } else if (ev.key === 'Enter' && links.length) {
        location.href = links[Math.max(sel, 0)].href;
      } else if (ev.key === 'Escape') { q.value = ''; render(); }
    });
    document.addEventListener('click', function (ev) { if (!ev.target.closest('.search')) hits.classList.remove('open'); });
  }

  // ---- list pages
  var table = document.querySelector('main.table table');
  if (!table) return;
  var body = table.tBodies[0], rows = Array.prototype.slice.call(body.rows);
  var filter = document.querySelector('.filter'), count = document.querySelector('.count');
  var boxes = Array.prototype.slice.call(document.querySelectorAll('aside input[type=checkbox]'));
  function apply() {
    var t = (filter.value || '').toLowerCase(), shown = 0;
    var groups = {};
    boxes.forEach(function (b) { (groups[b.dataset.g] = groups[b.dataset.g] || []); if (b.checked) groups[b.dataset.g].push(b.value); });
    rows.forEach(function (r) {
      var ok = r.textContent.toLowerCase().indexOf(t) >= 0;
      Object.keys(groups).forEach(function (g) {
        if (g === 'own' || g === 'hist') { if (groups[g].length && r.dataset[g] !== '1') ok = false; }
        else if (groups[g].indexOf(r.dataset[g]) < 0) ok = false;
      });
      r.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    count.textContent = shown + ' of ' + rows.length + ' shown';
  }
  filter.addEventListener('input', apply);
  boxes.forEach(function (b) { b.addEventListener('change', apply); });
  rows.forEach(function (r) {
    r.addEventListener('click', function (ev) { if (!ev.target.closest('a')) location.href = r.dataset.href; });
  });
  function sortBy(th, dir) {
    var k = +th.dataset.k, num = th.dataset.type === 'n';
    rows.sort(function (a, b) {
      var x = a.cells[k], y = b.cells[k];
      var vx = num ? parseFloat(x.dataset.v) : x.textContent.trim().toLowerCase();
      var vy = num ? parseFloat(y.dataset.v) : y.textContent.trim().toLowerCase();
      return (vx < vy ? -1 : vx > vy ? 1 : 0) * dir;
    });
    rows.forEach(function (r) { body.appendChild(r); });
    table.querySelectorAll('th').forEach(function (h) { h.classList.remove('asc', 'desc'); });
    th.classList.add(dir > 0 ? 'asc' : 'desc');
  }
  table.querySelectorAll('th').forEach(function (th) {
    th.addEventListener('click', function () { sortBy(th, th.classList.contains('asc') ? -1 : 1); });
  });
  var first = table.querySelectorAll('th')[+table.dataset.sort || 0];
  if (first) sortBy(first, table.dataset.dir === 'desc' ? -1 : 1);
  apply();
})();

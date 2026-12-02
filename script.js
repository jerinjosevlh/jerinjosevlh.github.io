// Bio length toggle (Default / Long)
document.querySelectorAll('.bio-toggle-options button').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var which = btn.dataset.bio;
    document.querySelectorAll('.bio-toggle-options button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    document.querySelectorAll('[data-bio-panel]').forEach(function (panel) {
      panel.hidden = panel.dataset.bioPanel !== which;
    });
  });
});

// Experience durations: "Nov 2024 – Present · 2 yrs 2 mos", counted like LinkedIn
// (start month and current month both included). Reads data-since="YYYY-MM".
document.querySelectorAll('[data-since]').forEach(function (el) {
  var parts = el.dataset.since.split('-');
  var start = Number(parts[0]) * 12 + (Number(parts[1]) - 1);
  var now = new Date();
  var months = now.getFullYear() * 12 + now.getMonth() - start + 1;
  if (!(months > 0)) return;
  var y = Math.floor(months / 12), m = months % 12, out = [];
  if (y) out.push(y + (y === 1 ? ' yr' : ' yrs'));
  if (m) out.push(m + (m === 1 ? ' mo' : ' mos'));
  el.textContent = ' · ' + out.join(' ');
});

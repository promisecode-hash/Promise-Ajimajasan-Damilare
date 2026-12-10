/* PRESENTATION LAYER: pure functions that turn data into HTML. No state, no side effects. */
window.App = window.App || {};
(function (App) {
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var rich = function (s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); };
  var tags = function (t) { return '<div class="tags">' + t.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>"; };
  var link = function (url, label) {
    return url ? '<a class="card-link" href="' + esc(url) + '"' + (url !== "#" ? ' target="_blank" rel="noopener"' : "") + ">" + label + " →</a>" : "";
  };

  App.components = {
    esc: esc,
    rich: rich,
    logo: function (p) { return '<span class="u">root</span>@<span class="h">' + esc(p.handle) + '</span>:~#<span class="c"></span>'; },
    navLinks: function (items) { return items.map(function (i) { return '<a href="' + i[1] + '">' + esc(i[0]) + "</a>"; }).join(""); },
    chip: function (s) { return '<span class="chip">' + esc(s) + "</span>"; },
    experience: function (e) {
      return '<article class="item"><div class="dot">' + esc(e.short) + "</div><h3>" + esc(e.org) + '</h3><div class="role">' + esc(e.role) +
        '</div><div class="when">' + esc(e.when) + "</div><ul>" + e.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></article>";
    },
    card: function (c) { return '<article class="card"><h3>' + esc(c.title) + "</h3><p>" + esc(c.text) + "</p>" + tags(c.tags) + link(c.url, "Visit") + "</article>"; },
    education: function (e) { return '<article class="item"><h3>' + esc(e.school) + '</h3><div class="role">' + esc(e.award) + '</div><div class="when">' + esc(e.note) + "</div></article>"; },
    contactButton: function (label, href) { return '<a class="btn" href="' + esc(href) + '">' + esc(label) + "</a>"; }
  };
})(window.App);

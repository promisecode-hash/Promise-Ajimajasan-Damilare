/* APPLICATION LAYER: wires data to components and handles behaviour. */
(function (App) {
  var d = App.data, c = App.components;
  var $ = function (id) { return document.getElementById(id); };
  var fill = function (id, items, fn) { $(id).innerHTML = items.map(fn).join(""); };

  function render() {
    $("logo").innerHTML = c.logo(d.profile);
    $("nav").innerHTML = c.navLinks(d.nav);
    $("avatar").src = d.profile.photo;
    $("avatar").alt = d.profile.name;
    $("name").textContent = d.profile.name + ".";
    $("intro").innerHTML = c.rich(d.profile.intro);
    $("resume").href = d.links.resume;
    fill("skills-list", d.skills, c.chip);
    fill("experience-list", d.experience, c.experience);
    fill("projects-list", d.projects, c.card);
    fill("web-list", d.webPortfolio, c.card);
    fill("education-list", d.education, c.education);
    $("contact-text").textContent = d.profile.contactText;
    $("contact-links").innerHTML = c.contactButton("Email Me", "mailto:" + d.links.email) + c.contactButton("GitHub", d.links.github) + c.contactButton("LinkedIn", d.links.linkedin);
    $("footer").textContent = "© " + new Date().getFullYear() + " " + d.profile.name + " · " + d.profile.location;
  }

  function typewriter() {
    var el = $("role"), roles = d.profile.roles, r = 0, i = 0, del = false;
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) { el.textContent = roles[0]; return; }
    (function tick() {
      var w = roles[r], t = del ? 45 : 90;
      i += del ? -1 : 1;
      el.textContent = w.slice(0, i);
      if (!del && i === w.length) { del = true; t = 1400; }
      else if (del && i === 0) { del = false; r = (r + 1) % roles.length; t = 300; }
      setTimeout(tick, t);
    })();
  }

  function menu() {
    var nav = $("nav"), btn = $("menu-btn");
    btn.onclick = function () { var o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); };
    nav.onclick = function () { nav.classList.remove("open"); };
  }

  function theme() {
    var root = document.documentElement, btn = $("theme-btn"), saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e) {}
    var apply = function (t) { root.setAttribute("data-theme", t); btn.textContent = t === "dark" ? "☀" : "☾"; };
    apply(saved || (matchMedia("(prefers-color-scheme:light)").matches ? "light" : "dark"));
    btn.onclick = function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    };
  }

  render(); typewriter(); menu(); theme();
})(window.App);

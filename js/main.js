(function () {
  "use strict";
  var cfg = window.SITE;

  /* ---------- Prijava: popup ---------- */
  var modal = document.getElementById("prijava-modal");
  var next = document.getElementById("prijava-dalje");
  next.href = cfg.signupUrl;

  document.querySelectorAll("[data-prijava]").forEach(function (a) {
    a.href = cfg.signupUrl;
    a.addEventListener("click", function (e) {
      // Bez podrške za <dialog> link normalno otvara zvaničnu prijavu.
      if (typeof modal.showModal !== "function") return;
      e.preventDefault();
      if (cfg.signupEmbedUrl) loadEmbed();
      modal.showModal();
      document.documentElement.classList.add("lock");
    });
  });

  function loadEmbed() {
    var box = document.getElementById("prijava-embed");
    if (box.firstChild) return;
    var f = document.createElement("iframe");
    f.src = cfg.signupEmbedUrl;
    f.title = "Prijavni formular";
    box.appendChild(f);
    box.hidden = false;
    document.getElementById("prijava-link").hidden = true;
  }

  modal.querySelector(".modal__close").addEventListener("click", function () { modal.close(); });
  modal.addEventListener("click", function (e) {
    if (e.target !== modal) return;
    var r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
  modal.addEventListener("close", function () { document.documentElement.classList.remove("lock"); });

  /* ---------- Odbrojavanje: digitalni sat ---------- */
  var target = new Date(cfg.trainingStart).getTime();
  var labels = ["Dana", "Sati", "Minuta", "Sekundi"];
  // Segmenti a–g jedne cifre i koji od njih svetle za brojeve 0–9.
  var segments = [
    "7,2 37,2 41,6 36,11 12,11 3,6",          // a – gore
    "42,8 42,36 38,39 33,35 33,13",           // b – gore desno
    "42,44 42,72 33,67 33,45 38,41",          // c – dole desno
    "37,78 7,78 3,74 8,69 32,69 41,74",       // d – dole
    "2,72 2,44 6,41 11,45 11,67",             // e – dole levo
    "2,36 2,8 11,13 11,35 6,39",              // f – gore levo
    "8,40 13,35.5 31,35.5 36,40 31,44.5 13,44.5" // g – sredina
  ];
  var lit = ["abcdef", "bc", "abdeg", "abcdg", "bcfg", "acdfg", "acdefg", "abc", "abcdefg", "abcdfg"];

  var digit = '<svg class="clock__digit" viewBox="0 0 44 80" aria-hidden="true">' +
    segments.map(function (p) { return '<polygon points="' + p + '"/>'; }).join("") + "</svg>";

  var timers = Array.prototype.map.call(document.querySelectorAll("[data-countdown]"), function (el) {
    el.setAttribute("role", "timer");
    el.innerHTML = labels.map(function (l) {
      return '<span class="clock__unit" aria-hidden="true"><span class="clock__digits">' + digit + digit + "</span><small>" + l + "</small></span>";
    }).join('<span class="clock__colon" aria-hidden="true"></span>');
    return { el: el, digits: el.querySelectorAll(".clock__digit") };
  });

  function show(svg, n) {
    if (svg.getAttribute("data-n") === n) return;
    svg.setAttribute("data-n", n);
    for (var i = 0; i < 7; i++) {
      svg.children[i].classList.toggle("on", lit[n].indexOf("abcdefg"[i]) !== -1);
    }
  }

  var interval;
  function tick() {
    var left = Math.floor((target - Date.now()) / 1000);
    if (left <= 0) {
      timers.forEach(function (t) {
        t.el.textContent = cfg.startedText;
        t.el.removeAttribute("aria-label");
        t.el.classList.add("countdown--done");
      });
      clearInterval(interval);
      return false;
    }
    var v = [Math.min(99, Math.floor(left / 86400)), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60];
    var text = v.map(function (n) { return (n < 10 ? "0" : "") + n; }).join("");
    var spoken = "Do početka treninga: " + v.map(function (n, i) { return n + " " + labels[i].toLowerCase(); }).join(", ");
    timers.forEach(function (t) {
      for (var i = 0; i < 8; i++) show(t.digits[i], text.charAt(i));
      t.el.setAttribute("aria-label", spoken);
    });
    return true;
  }
  if (tick()) interval = setInterval(tick, 1000);

  /* ---------- YouTube: učitava se tek na klik (brža stranica) ---------- */
  document.querySelectorAll(".video[data-yt]").forEach(function (box) {
    box.querySelector("a").addEventListener("click", function (e) {
      // Otvoren kao lokalni fajl YouTube ne dozvoljava ugradnju, pa link vodi na YouTube.
      if (location.protocol === "file:") return;
      e.preventDefault();
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + box.dataset.yt + "?autoplay=1&rel=0";
      f.title = box.querySelector("img").alt.replace("Pusti v", "V");
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.allowFullscreen = true;
      box.replaceChildren(f);
    });
  });

  /* ---------- Mobilni meni ---------- */
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("meni");
  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Zatvori meni" : "Otvori meni");
  }
  toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
})();

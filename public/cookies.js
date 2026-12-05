/* Baner zgody na cookies Fluxlab: Consent Mode v2, blokowanie skryptów do czasu zgody. https://fluxlab.pl/baner-cookies */
(function () {
  var s = document.currentScript;
  if (!s) return;
  var d = s.dataset;
  var podglad = s.hasAttribute("data-podglad");
  var T = d.token || "";
  var K = "fl_cookies_" + (T.slice(0, 8) || "p");
  var API = "https://fluxlab.pl/api/cookies/" + encodeURIComponent(T);
  var kolor = /^#[0-9a-fA-F]{6}$/.test(d.kolor || "") ? d.kolor : "#4f46e5";
  var cfg = {
    firma: d.firma || "",
    polityka:
      /^https?:\/\//.test(d.polityka || "") ||
      (d.polityka || "").charAt(0) === "/"
        ? d.polityka
        : "",
    analityka: d.analityka !== "0",
    marketing: d.marketing !== "0",
    gora: d.pozycja === "gora",
  };

  function czytaj(k) {
    try {
      return JSON.parse(localStorage.getItem(k) || "null");
    } catch (e) {
      return null;
    }
  }
  function pisz(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }

  var w = window;
  w.dataLayer = w.dataLayer || [];
  function gtag() {
    w.dataLayer.push(arguments);
  }
  var gt = w.gtag || (w.gtag = gtag);

  function sygnaly(a, m) {
    var A = a ? "granted" : "denied",
      M = m ? "granted" : "denied";
    return {
      analytics_storage: A,
      ad_storage: M,
      ad_user_data: M,
      ad_personalization: M,
    };
  }

  function aktywuj(a, m) {
    var lista = document.querySelectorAll(
      'script[type="text/plain"][data-fl-zgoda]',
    );
    for (var i = 0; i < lista.length; i++) {
      var el = lista[i],
        kat = el.getAttribute("data-fl-zgoda");
      if (
        el.getAttribute("data-fl-gotowe") ||
        !((kat === "analityka" && a) || (kat === "marketing" && m))
      )
        continue;
      el.setAttribute("data-fl-gotowe", "1");
      var n = document.createElement("script");
      for (var j = 0; j < el.attributes.length; j++) {
        var at = el.attributes[j];
        if (at.name !== "type" && at.name !== "data-fl-zgoda")
          n.setAttribute(at.name, at.value);
      }
      if (el.src) n.src = el.src;
      else n.text = el.text;
      el.parentNode.insertBefore(n, el.nextSibling);
    }
  }

  var obs;
  function zastosuj(a, m) {
    gt("consent", "update", sygnaly(a, m));
    aktywuj(a, m);
    if (obs) obs.disconnect();
    if (document.readyState === "loading") {
      obs = new MutationObserver(function () { aktywuj(a, m); });
      obs.observe(document.documentElement, { childList: true, subtree: true });
      document.addEventListener("DOMContentLoaded", function () {
        aktywuj(a, m);
        if (obs) obs.disconnect();
      });
    }
  }

  var wybor = czytaj(K);
  var wazny = wybor && Date.now() - wybor.t < 365 * 864e5;
  if (!podglad) {
    gt(
      "consent",
      "default",
      Object.assign(sygnaly(false, false), { wait_for_update: 500 }),
    );
    if (wazny) zastosuj(!!wybor.a, !!wybor.m);
  }

  var stan = czytaj(K + "_u");
  if (!podglad && T && (!stan || Date.now() - stan.t > 864e5)) {
    fetch(API)
      .then(function (r) {
        pisz(K + "_u", { t: Date.now(), ok: r.status !== 404 });
      })
      .catch(function () {});
  }
  if (!podglad && stan && stan.ok === false) return;

  var host, shadow;
  function zamknij() {
    if (host && host.parentNode) host.parentNode.removeChild(host);
    host = null;
  }
  function zapisz(a, m) {
    if (podglad) return;
    pisz(K, { a: a ? 1 : 0, m: m ? 1 : 0, t: Date.now() });
    zastosuj(a, m);
    zamknij();
    try {
      w.dispatchEvent(
        new CustomEvent("fl-cookies", {
          detail: { analityka: a, marketing: m },
        }),
      );
    } catch (e) {}
  }

  function el(tag, attrs, tekst) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (tekst) e.textContent = tekst;
    return e;
  }

  function pokaz(otwarte) {
    if (host) return;
    host = el("div", { "data-fl-cookies": "" });
    shadow = host.attachShadow({ mode: "open" });
    var st = el("style");
    st.textContent =
      ":host{all:initial}" +
      ".b{box-sizing:border-box;font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1f2937;background:#fff;border:1px solid #e5e7eb;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.18);padding:16px;" +
      (podglad
        ? "margin:12px"
        : "position:fixed;z-index:2147483000;left:12px;right:12px;" +
          (cfg.gora ? "top:12px" : "bottom:12px") +
          ";max-width:440px") +
      "}" +
      "@media(min-width:600px){.b{" +
      (podglad
        ? ""
        : "left:20px;right:auto;" + (cfg.gora ? "top:20px" : "bottom:20px")) +
      "}}" +
      "p{margin:0 0 12px}a{color:" +
      kolor +
      "}" +
      ".r{display:flex;gap:8px}" +
      "button{flex:1;font:inherit;font-weight:600;cursor:pointer;padding:10px 12px;border-radius:10px;border:2px solid " +
      kolor +
      ";background:" +
      kolor +
      ";color:#fff}" +
      "button.o{background:#fff;color:" +
      kolor +
      "}" +
      "button:focus-visible,input:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}" +
      ".u{background:none;border:0;color:#4b5563;text-decoration:underline;font-weight:400;padding:10px 0 0;flex:none;width:100%;text-align:left}" +
      "label{display:flex;gap:10px;align-items:flex-start;margin:0 0 10px;font-size:13px}" +
      "input{margin-top:3px;width:16px;height:16px;accent-color:" +
      kolor +
      "}" +
      "small{display:block;color:#6b7280}";
    shadow.appendChild(st);
    var b = el("div", {
      class: "b",
      role: "dialog",
      "aria-label": "Zgoda na cookies",
    });
    var tekst =
      (cfg.firma ? cfg.firma + " używa" : "Ta strona używa") +
      " cookies. Niezbędne działają zawsze. Analityczne i marketingowe włączamy tylko za Twoją zgodą, a odmowa niczego nie blokuje na stronie. ";
    var p = el("p", {}, tekst);
    if (cfg.polityka) {
      var l = el("a", { href: cfg.polityka }, "Polityka cookies");
      p.appendChild(l);
    }
    b.appendChild(p);

    var panel = el("div");
    panel.style.display = otwarte ? "block" : "none";
    var ca, cm;
    function wiersz(nazwa, opis, on) {
      var lab = el("label");
      var inp = el("input", { type: "checkbox" });
      if (on) inp.checked = true;
      var tx = el("span", {}, nazwa);
      tx.appendChild(el("small", {}, opis));
      lab.appendChild(inp);
      lab.appendChild(tx);
      panel.appendChild(lab);
      return inp;
    }
    if (cfg.analityka)
      ca = wiersz(
        "Analityczne",
        "Statystyki odwiedzin, np. Google Analytics.",
        false,
      );
    if (cfg.marketing)
      cm = wiersz(
        "Marketingowe",
        "Reklamy i remarketing, np. Google Ads, Meta.",
        false,
      );
    var zap = el("button", { type: "button" }, "Zapisz wybór");
    zap.onclick = function () {
      zapisz(!!(ca && ca.checked), !!(cm && cm.checked));
    };
    panel.appendChild(zap);
    b.appendChild(panel);

    var r = el("div", { class: "r" });
    var ok = el("button", { type: "button" }, "Akceptuję wszystkie");
    var nie = el("button", { type: "button" }, "Odrzucam wszystkie");
    ok.onclick = function () {
      zapisz(cfg.analityka, cfg.marketing);
    };
    nie.onclick = function () {
      zapisz(false, false);
    };
    r.appendChild(ok);
    r.appendChild(nie);
    b.appendChild(r);
    if (cfg.analityka || cfg.marketing) {
      var u = el(
        "button",
        { type: "button", class: "u" },
        "Ustawienia szczegółowe",
      );
      u.onclick = function () {
        var jest = panel.style.display === "block";
        panel.style.display = jest ? "none" : "block";
        u.setAttribute("aria-expanded", jest ? "false" : "true");
      };
      u.setAttribute("aria-expanded", otwarte ? "true" : "false");
      b.appendChild(u);
    }
    shadow.appendChild(b);
    document.body.appendChild(host);
  }

  w.flCookies = {
    otworz: function () {
      zamknij();
      pokaz(true);
    },
  };
  document.addEventListener("click", function (e) {
    var t =
      e.target &&
      e.target.closest &&
      e.target.closest("[data-fl-cookies-otworz]");
    if (t) {
      e.preventDefault();
      w.flCookies.otworz();
    }
  });

  function start() {
    if (podglad) pokaz(d.podglad === "ustawienia");
    else if (!wazny) pokaz(false);
  }
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();

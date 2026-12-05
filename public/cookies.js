/* Baner zgody na cookies Fluxlab: Consent Mode v2, blokowanie skryptów do czasu zgody, archiwum zgód. https://fluxlab.pl/baner-cookies */
(function () {
  var s = document.currentScript;
  if (!s) return;
  var d = s.dataset;
  var podglad = s.hasAttribute("data-podglad");
  var T = d.token || "";
  var K = "fl_cookies_" + (T.slice(0, 8) || "p");
  var BASE = "https://fluxlab.pl";
  var API = BASE + "/api/cookies/" + encodeURIComponent(T);
  var WER = "1";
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
    przycisk: d.przycisk !== "0",
    uslugi: (d.uslugi || "").split(",").filter(function (x) {
      return /^[a-z0-9]+$/.test(x);
    }),
  };
  var sig =
    (cfg.analityka ? "a" : "") +
    (cfg.marketing ? "m" : "") +
    "|" +
    cfg.uslugi.join(",");

  function czytaj(k) {
    try {
      return JSON.parse(localStorage.getItem(k) || "null");
    } catch (e) {
      return null;
    }
  }
  function pisz(k, v) {
    try {
      if (v === null) localStorage.removeItem(k);
      else localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }
  function losowy() {
    var a = new Uint8Array(12),
      h = "",
      i;
    try {
      crypto.getRandomValues(a);
    } catch (e) {
      for (i = 0; i < 12; i++) a[i] = Math.floor(Math.random() * 256);
    }
    for (i = 0; i < 12; i++) h += ("0" + a[i].toString(16)).slice(-2);
    return h;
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
      obs = new MutationObserver(function () {
        aktywuj(a, m);
      });
      obs.observe(document.documentElement, { childList: true, subtree: true });
      document.addEventListener("DOMContentLoaded", function () {
        aktywuj(a, m);
        if (obs) obs.disconnect();
      });
    }
  }

  var AN = /^(_ga|_ga_.*|_gid|_gat.*|_clck|_clsk|_hj.*)$/;
  var MA =
    /^(_gcl_.*|_fbp|_fbc|bcookie|lidc|li_sugr|UserMatchHistory|_ttp|_uetsid|_uetvid|MUID|IDE)$/;
  function usunCookie(n) {
    var h = location.hostname.split("."),
      dom = [""];
    for (var i = 0; i < h.length - 1; i++)
      dom.push("; domain=" + h.slice(i).join("."));
    for (var j = 0; j < dom.length; j++)
      document.cookie =
        n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + dom[j];
  }
  function czysc(a, m) {
    var c = document.cookie ? document.cookie.split("; ") : [];
    for (var i = 0; i < c.length; i++) {
      var n = c[i].split("=")[0];
      if ((!a && AN.test(n)) || (!m && MA.test(n))) usunCookie(n);
    }
  }

  function wyslij(rek) {
    try {
      fetch(API, {
        method: "POST",
        body: JSON.stringify(rek),
        keepalive: true,
        headers: { "Content-Type": "text/plain" },
      })
        .then(function (r) {
          if (r.status !== 500 && r.status !== 502 && r.status !== 503)
            pisz(K + "_q", null);
        })
        .catch(function () {});
    } catch (e) {}
  }

  var wybor = czytaj(K);
  var wazny = wybor && wybor.c === sig && Date.now() - wybor.t < 365 * 864e5;
  if (!podglad) {
    gt(
      "consent",
      "default",
      Object.assign(sygnaly(false, false), { wait_for_update: 500 }),
    );
    if (wazny) zastosuj(!!wybor.a, !!wybor.m);
    var kolejka = czytaj(K + "_q");
    if (kolejka && T) wyslij(kolejka);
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

  var host, shadow, przyc, uslugi;
  function zamknij() {
    if (host && host.parentNode) host.parentNode.removeChild(host);
    host = null;
    pokazPrzycisk();
  }
  function zapisz(a, m, akcja) {
    if (podglad) return;
    var v = (wybor && wybor.v) || losowy();
    wybor = { a: a ? 1 : 0, m: m ? 1 : 0, t: Date.now(), v: v, c: sig };
    wazny = true;
    pisz(K, wybor);
    czysc(a, m);
    zastosuj(a, m);
    zamknij();
    if (T) {
      var rek = {
        v: v,
        a: wybor.a,
        m: wybor.m,
        akcja: akcja,
        w: WER,
        p: location.hostname + location.pathname,
      };
      pisz(K + "_q", rek);
      wyslij(rek);
    }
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

  function pokazPrzycisk() {
    if (podglad || !cfg.przycisk || przyc || host || !document.body || !wazny)
      return;
    przyc = el("div", { "data-fl-cookies-przycisk": "" });
    var sh = przyc.attachShadow({ mode: "open" });
    var st = el("style");
    st.textContent =
      ":host{all:initial}button{position:fixed;z-index:2147482000;left:12px;" +
      (cfg.gora ? "top" : "bottom") +
      ":12px;width:40px;height:40px;padding:0;border-radius:50%;border:1px solid #d1d5db;background:#fff;color:#374151;box-shadow:0 2px 8px rgba(0,0,0,.18);cursor:pointer;display:flex;align-items:center;justify-content:center}button:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}";
    var b = el("button", {
      type: "button",
      "aria-label": "Ustawienia cookies",
      title: "Ustawienia cookies",
    });
    b.innerHTML =
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-5-5z"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="12" cy="15" r="1" fill="currentColor"/><circle cx="16" cy="13" r="1" fill="currentColor"/></svg>';
    b.onclick = function () {
      w.flCookies.otworz();
    };
    sh.appendChild(st);
    sh.appendChild(b);
    document.body.appendChild(przyc);
  }
  function usunPrzycisk() {
    if (przyc && przyc.parentNode) przyc.parentNode.removeChild(przyc);
    przyc = null;
  }

  function wczytajUslugi(cb) {
    if (uslugi) return cb(uslugi);
    try {
      fetch(BASE + "/api/cookies-uslugi")
        .then(function (r) {
          return r.json();
        })
        .then(function (j) {
          uslugi = j.uslugi || [];
          cb(uslugi);
        })
        .catch(function () {});
    } catch (e) {}
  }
  function szczegoly(kat, kontener) {
    wczytajUslugi(function (lista) {
      var moje = lista.filter(function (u) {
        return u.kategoria === kat && cfg.uslugi.indexOf(u.id) > -1;
      });
      if (!moje.length) return;
      var dt = el("details");
      dt.appendChild(
        el("summary", {}, "Usługi i pliki cookies (" + moje.length + ")"),
      );
      var ul = el("ul");
      moje.forEach(function (u) {
        var li = el("li");
        li.appendChild(el("strong", {}, u.nazwa));
        li.appendChild(
          document.createTextNode(
            ", " + u.dostawca + ". " + u.cel + " Pliki: ",
          ),
        );
        li.appendChild(
          document.createTextNode(
            u.cookies
              .map(function (c) {
                return c.nazwa + " (" + c.czas + ")";
              })
              .join(", ") + ". ",
          ),
        );
        if (/^https:\/\//.test(u.polityka)) {
          var a = el(
            "a",
            { href: u.polityka, target: "_blank", rel: "noopener noreferrer" },
            "Polityka dostawcy",
          );
          li.appendChild(a);
        }
        ul.appendChild(li);
      });
      dt.appendChild(ul);
      kontener.appendChild(dt);
    });
  }

  function pokaz(otwarte) {
    if (host) return;
    usunPrzycisk();
    host = el("div", { "data-fl-cookies": "" });
    shadow = host.attachShadow({ mode: "open" });
    var st = el("style");
    st.textContent =
      ":host{all:initial}" +
      ".b{box-sizing:border-box;font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1f2937;background:#fff;border:1px solid #e5e7eb;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.18);padding:16px;" +
      (podglad
        ? "margin:12px"
        : "position:fixed;z-index:2147483000;left:12px;right:12px;max-height:calc(100vh - 24px);overflow:auto;" +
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
      "button:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}" +
      ".u{background:none;border:0;color:#4b5563;text-decoration:underline;font-weight:400;padding:10px 0 0;flex:none;width:100%;text-align:left}" +
      "label{display:flex;gap:10px;align-items:flex-start;margin:0 0 10px;font-size:13px}" +
      "input{margin-top:3px;width:16px;height:16px;accent-color:" +
      kolor +
      "}" +
      "small{display:block;color:#6b7280}" +
      "details{margin:0 0 12px;font-size:12px;color:#4b5563}summary{cursor:pointer}ul{margin:6px 0 0;padding-left:16px}li{margin:0 0 6px}";
    shadow.appendChild(st);
    var b = el("div", {
      class: "b",
      role: "dialog",
      "aria-label": "Zgoda na cookies",
    });
    var tekst =
      (cfg.firma ? cfg.firma + " używa" : "Ta strona używa") +
      " cookies. Niezbędne działają zawsze. Analityczne i marketingowe włączamy tylko za Twoją zgodą. Odmowa niczego nie blokuje na stronie, a zgodę możesz w każdej chwili zmienić lub wycofać. ";
    var p = el("p", {}, tekst);
    if (cfg.polityka) {
      var l = el("a", { href: cfg.polityka }, "Polityka cookies");
      p.appendChild(l);
    }
    b.appendChild(p);

    var panel = el("div");
    panel.style.display = otwarte ? "block" : "none";
    var ca, cm;
    function wiersz(nazwa, opis, kat, on) {
      var lab = el("label");
      var inp = el("input", { type: "checkbox" });
      if (on) inp.checked = true;
      var tx = el("span", {}, nazwa);
      tx.appendChild(el("small", {}, opis));
      lab.appendChild(inp);
      lab.appendChild(tx);
      panel.appendChild(lab);
      if (cfg.uslugi.length) {
        var kont = el("div");
        panel.appendChild(kont);
        szczegoly(kat, kont);
      }
      return inp;
    }
    if (cfg.analityka)
      ca = wiersz(
        "Analityczne",
        "Statystyki odwiedzin, np. Google Analytics.",
        "analityka",
        wazny && wybor.a,
      );
    if (cfg.marketing)
      cm = wiersz(
        "Marketingowe",
        "Reklamy i remarketing, np. Google Ads, Meta.",
        "marketing",
        wazny && wybor.m,
      );
    var zap = el("button", { type: "button" }, "Zapisz wybór");
    zap.onclick = function () {
      zapisz(!!(ca && ca.checked), !!(cm && cm.checked), "wybor");
    };
    panel.appendChild(zap);
    b.appendChild(panel);

    var r = el("div", { class: "r" });
    var ok = el("button", { type: "button" }, "Akceptuję wszystkie");
    var nie = el("button", { type: "button" }, "Odrzucam wszystkie");
    ok.onclick = function () {
      zapisz(cfg.analityka, cfg.marketing, "akceptuj");
    };
    nie.onclick = function () {
      zapisz(false, false, "odrzuc");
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
      if (host && host.parentNode) host.parentNode.removeChild(host);
      host = null;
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
    else pokazPrzycisk();
  }
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();

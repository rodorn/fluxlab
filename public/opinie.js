(function () {
  var ADRES = "https://fluxlab.pl/embed/opinie/";
  function osadz(el, token) {
    if (
      el.getAttribute("data-fl-gotowe") ||
      !/^[A-Za-z0-9_-]{16,64}$/.test(token)
    )
      return;
    el.setAttribute("data-fl-gotowe", "1");
    var f = document.createElement("iframe");
    f.src = ADRES + token;
    f.title = "Opinie klientów";
    f.setAttribute("allowtransparency", "true");
    f.style.cssText =
      "border:0;width:100%;height:420px;display:block;background:transparent;color-scheme:normal";
    el.appendChild(f);
    window.addEventListener("message", function (e) {
      if (e.source !== f.contentWindow || !e.data || !e.data.flOpinie) return;
      var d = e.data.flOpinie;
      if (d.plywa) {
        f.style.cssText =
          "border:0;position:fixed;left:12px;bottom:12px;z-index:2147483000;background:transparent;color-scheme:normal;max-width:calc(100vw - 24px);max-height:calc(100vh - 24px);width:" +
          (d.otwarta ? Math.min(404, window.innerWidth - 24) : Math.ceil(d.w)) +
          "px;height:" +
          Math.ceil(d.h) +
          "px";
      } else f.style.height = Math.ceil(d.h) + "px";
    });
  }
  function start() {
    var l = document.querySelectorAll("[data-fl-opinie]");
    for (var i = 0; i < l.length; i++)
      osadz(l[i], l[i].getAttribute("data-fl-opinie"));
    var s = document.querySelectorAll("script[data-token][src*='opinie.js']");
    for (var j = 0; j < s.length; j++) {
      if (s[j].getAttribute("data-fl-gotowe")) continue;
      var d = document.createElement("div");
      s[j].parentNode.insertBefore(d, s[j]);
      s[j].setAttribute("data-fl-gotowe", "1");
      osadz(d, s[j].getAttribute("data-token"));
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", start);
  else start();
})();

(function () {
  function normalize(lang) {
    return lang === "en" ? "en" : "zh";
  }

  function detectLang() {
    var params = new URLSearchParams(window.location.search);
    return params.get("lang") === "en" ? "en" : "zh";
  }

  function updateUrl(lang) {
    if (!window.history || !window.history.replaceState) {
      return;
    }
    var url = new URL(window.location.href);
    if (lang === "en") {
      url.searchParams.set("lang", "en");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  function syncNavLinks(lang) {
    var links = document.querySelectorAll('#site-nav a[href*="#"]');
    Array.prototype.forEach.call(links, function (link) {
      var href = link.getAttribute("href") || "";
      var hashIndex = href.indexOf("#");
      if (hashIndex === -1) {
        return;
      }
      var hash = href.slice(hashIndex);
      if (href.charAt(0) === "#") {
        return;
      }
      link.setAttribute("href", lang === "en" ? "/?lang=en" + hash : "/" + hash);
    });
  }

  function applyLang(lang, persist) {
    lang = normalize(lang);
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.title = lang === "en" ? "Shaomin Xie - Homepage" : "谢少敏 - Homepage";

    var button = document.getElementById("lang-switch");
    if (button) {
      button.setAttribute("aria-label", lang === "en" ? "切换到中文" : "Switch to English");
    }

    if (persist) {
      updateUrl(lang);
    }
    syncNavLinks(lang);

    window.dispatchEvent(new Event("resize"));
  }

  applyLang(detectLang(), false);

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(detectLang(), false);
    var button = document.getElementById("lang-switch");
    if (!button) {
      return;
    }
    button.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-lang") === "en" ? "zh" : "en";
      applyLang(next, true);
    });
  });
})();

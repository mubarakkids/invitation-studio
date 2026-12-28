(function () {
  "use strict";

  const selectors = [
    ".cover-title",
    ".cover-subtitle",
    ".guest-greeting",
    ".btn-open",
    ".cover-card",
    "[data-default-cover]",
    "#cover-default-text"
  ];

  function syncPsdCoverState(isPsdMode, root, extraSelectors) {
    const scope = root || document;
    const active = Boolean(isPsdMode);
    const allSelectors = selectors.concat(extraSelectors || []);

    if (scope.documentElement) {
      scope.documentElement.classList.toggle("psd-template-active", active);
      scope.documentElement.dataset.psdMode = active ? "1" : "0";
    }
    if (scope.body) {
      scope.body.classList.toggle("psd-template-active", active);
      scope.body.dataset.psdMode = active ? "1" : "0";
    }

    allSelectors.forEach((selector) => {
      scope.querySelectorAll(selector).forEach((element) => {
        if (active) {
          if (element.dataset.prevDisplay === undefined) {
            element.dataset.prevDisplay = element.style.display || "";
          }
          element.style.setProperty("display", "none", "important");
        } else if (element.dataset.prevDisplay !== undefined) {
          if (element.dataset.prevDisplay) element.style.display = element.dataset.prevDisplay;
          else element.style.removeProperty("display");
          delete element.dataset.prevDisplay;
        }
      });
    });
  }

  window.StudioPsdGuard = { syncPsdCoverState };
  window.addEventListener("message", (event) => {
    const payload = event?.data;
    if (!payload || typeof payload !== "object") return;
    if ("psdMode" in payload || "hideDefaultCoverText" in payload) {
      syncPsdCoverState(Boolean(payload.psdMode ?? payload.hideDefaultCoverText));
    }
  });
})();

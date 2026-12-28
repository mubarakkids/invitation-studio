(function () {
  "use strict";

  const STYLE_ID = "invitation-bg-style";
  const activeBlobUrls = new Map();

  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function setBackgroundStyle(cssText) {
    let style = document.getElementById(STYLE_ID);
    if (!String(cssText || "").trim()) {
      style?.remove();
      return;
    }
    if (!style) {
      style = document.createElement("style");
      style.id = STYLE_ID;
      document.head.appendChild(style);
    }
    style.textContent = cssText;
  }

  function applyPreviewBlob(key, iframeEl, blob) {
    if (!iframeEl || !blob) return;
    const nextUrl = URL.createObjectURL(blob);
    const prevUrl = activeBlobUrls.get(key);
    iframeEl.onload = () => {
      if (prevUrl && prevUrl !== nextUrl) URL.revokeObjectURL(prevUrl);
    };
    activeBlobUrls.set(key, nextUrl);
    iframeEl.src = nextUrl;
  }

  function buildExportHtml(record, templateHtml, options) {
    const config = options || {};
    const publicUrl = String(config.publicUrl || "").replace(/\/+$/, "");
    const maxBytes = Number(config.maxBytes) || 25 * 1024 * 1024;
    const safeTitle = escapeHtml(record?.title || "Undangan Digital");
    const html = String(templateHtml)
      .replace(/<title>[\s\S]*?<\/title>/i, "<title>" + safeTitle + "</title>")
      .replace(/__PUBLIC_URL__/g, publicUrl);
    const size = new Blob([html]).size;
    if (size > maxBytes) {
      throw new Error("Ukuran ekspor " + (size / (1024 * 1024)).toFixed(2) + " MB melebihi batas 25 MB.");
    }
    return { html: html, size: size };
  }

  window.StudioCore = { escapeHtml, setBackgroundStyle, applyPreviewBlob, buildExportHtml };
})();

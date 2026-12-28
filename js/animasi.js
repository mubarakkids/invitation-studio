(function () {
  "use strict";
  if (!window.IntersectionObserver || !Element.prototype.animate) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const sudah = new WeakSet();
  const pengamat = new IntersectionObserver((daftar) => {
    let urutan = 0;
    daftar.forEach((item) => {
      if (!item.isIntersecting) return;
      pengamat.unobserve(item.target);
      item.target.animate(
        [{ opacity: 0, translate: "0 18px", offset: 0 }],
        { duration: 900, delay: Math.min(urutan++ * 120, 720), easing: "ease-out", fill: "backwards" }
      );
    });
  });

  function pasang() {
    document.querySelectorAll("h1,h2,h3,p,li,img,canvas,button,a").forEach((element) => {
      if (sudah.has(element)) return;
      sudah.add(element);
      pengamat.observe(element);
    });
  }

  new MutationObserver(pasang).observe(document.documentElement, { childList: true, subtree: true });
  pasang();
})();

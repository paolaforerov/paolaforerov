(function () {
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());

  var about = document.getElementById("about");
  if (!about || !about.classList.contains("section--focus")) return;

  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) {
    about.classList.add("is-revealed");
    return;
  }

  if (!("IntersectionObserver" in window)) {
    about.classList.add("is-revealed");
    return;
  }

  /* Observe the card grid (not the whole section). A positive bottom rootMargin on
     the full section was keeping #about “intersecting” on first paint, so scrolling
     down never replayed the animation — only leaving and re-entering from above did. */
  var focusGrid = about.querySelector(".focus-grid");
  var observeEl = focusGrid || about;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          about.classList.remove("is-instant-reset");
          about.classList.add("is-revealed");
        } else {
          about.classList.add("is-instant-reset");
          about.classList.remove("is-revealed");
          requestAnimationFrame(function () {
            about.classList.remove("is-instant-reset");
          });
        }
      });
    },
    { root: null, rootMargin: "0px", threshold: 0.1 }
  );

  observer.observe(observeEl);
})();

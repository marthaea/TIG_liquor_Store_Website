/* TIG Liquor Store site script (plain JavaScript, no jQuery needed). */
(function () {
  "use strict";

  // Close the phone menu after a link is tapped.
  document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      var menu = document.querySelector(".navbar-collapse.show");
      if (menu && window.bootstrap) { bootstrap.Collapse.getOrCreateInstance(menu).hide(); }
    });
  });

  // If a photo is missing, show a soft panel of the same shape
  // instead of an empty gap or a broken-image icon.
  function markMissing(img) {
    var panel = document.createElement("div");
    panel.className = "img-placeholder " + img.className.replace(/\bimg-fluid\b/, "");
    panel.setAttribute("role", "img");
    panel.setAttribute("aria-label", img.getAttribute("alt") || "Photo coming soon");
    panel.innerHTML = '<i class="bi-image" aria-hidden="true"></i>';
    img.replaceWith(panel);
  }
  document.querySelectorAll("img").forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) { markMissing(img); }
    else { img.addEventListener("error", function () { markMissing(img); }); }
  });
})();

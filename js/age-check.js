/* Asks visitors to confirm they are 18 or older (Uganda's legal drinking age) on their first visit.
   It is a courtesy check, not proof of age. The answer is remembered on this device. */
(function () {
  "use strict";
  var KEY = "tig-age-confirmed";
  try { if (localStorage.getItem(KEY) === "yes") { return; } } catch (e) { /* private mode */ }

  var overlay = document.createElement("div");
  overlay.className = "age-check";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "age-check-title");
  overlay.innerHTML =
    '<div class="age-check-box">' +
    '<h2 id="age-check-title">Are you 18 or older?</h2>' +
    '<p>You must be of legal drinking age to visit TIG Liquor Store.</p>' +
    '<div class="age-check-actions">' +
    '<button type="button" class="btn custom-btn" data-age="yes">Yes, I am 18 or older</button>' +
    '<button type="button" class="btn age-no" data-age="no">No</button>' +
    "</div>" +
    '<p class="age-check-sorry" hidden>Sorry, this site is only for adults. Please come back when you are 18.</p>' +
    "</div>";

  function open() {
    document.body.appendChild(overlay);
    document.body.classList.add("age-check-open");
    overlay.querySelector('[data-age="yes"]').focus();
  }

  overlay.addEventListener("click", function (event) {
    var answer = event.target.getAttribute && event.target.getAttribute("data-age");
    if (answer === "yes") {
      try { localStorage.setItem(KEY, "yes"); } catch (e) { /* private mode */ }
      overlay.remove();
      document.body.classList.remove("age-check-open");
    } else if (answer === "no") {
      overlay.querySelector(".age-check-actions").hidden = true;
      overlay.querySelector(".age-check-sorry").hidden = false;
    }
  });

  if (document.body) { open(); } else { document.addEventListener("DOMContentLoaded", open); }
})();

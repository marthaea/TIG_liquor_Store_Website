/* Sends the site's forms to the store on WhatsApp.
   The site has no server, so instead of posting to nowhere, each form opens WhatsApp
   with the visitor's details already typed. The visitor presses Send there.
   The number comes from the script tag: data-number="256788417548". */
(function () {
  "use strict";
  var script = document.currentScript;
  var number = (script && script.getAttribute("data-number")) || "";
  var business = (script && script.getAttribute("data-business")) || "";

  window.tigWhatsAppLink = function (text) {
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(text);
  };

  function labelFor(form, field) {
    var label = field.id && form.querySelector('label[for="' + field.id + '"]');
    var text = (label && label.textContent) || field.getAttribute("placeholder") || field.name || "";
    return text.replace(/\s+/g, " ").trim();
  }

  function valueOf(field) {
    if (field.tagName === "SELECT") {
      var opt = field.options[field.selectedIndex];
      return opt ? opt.text : "";
    }
    return field.value.trim();
  }

  document.querySelectorAll("form[data-whatsapp]").forEach(function (form) {
    form.setAttribute("action", "#");
    var submit = form.querySelector('[type="submit"]');
    if (submit && !form.querySelector(".wa-note")) {
      var note = document.createElement("p");
      note.className = "wa-note";
      note.textContent = "This opens WhatsApp with your message ready. Press send there to reach us.";
      submit.insertAdjacentElement("afterend", note);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) { return; }

      var lines = [];
      form.querySelectorAll("input, select, textarea").forEach(function (field) {
        if (field.type === "submit" || field.type === "hidden") { return; }
        var value = valueOf(field);
        if (value) { lines.push(labelFor(form, field) + ": " + value); }
      });

      var intro = form.getAttribute("data-whatsapp");
      var text = "Hello " + business + ", " + intro + "\n\n" + lines.join("\n");
      window.open(window.tigWhatsAppLink(text), "_blank", "noopener");

      var done = form.querySelector(".wa-note");
      if (done) { done.textContent = "WhatsApp opened with your message. Press send there to reach us."; }
    });
  });
})();

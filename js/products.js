/* TIG Liquor Store: the Special Offers list.
   To change a price, name or photo, edit this list only. The home page builds its cards from it.
   stars is how many of the five stars are filled. */
var TIG_PRODUCTS = [
  {
    name: "Mohan's Wine",
    price: "120k",
    tag: "Mediterranean",
    image: "images/mohan'swine.jpeg",
    rating: "4.3/5",
    stars: 4,
    reviews: "102 Reviews",
  },
  {
    name: "PureHeaven",
    price: "240k",
    tag: "Non-alcoholic",
    image: "images/PureHeaven.jpeg",
    rating: "3/5",
    stars: 3,
    reviews: "50 Reviews",
  },
  {
    name: "Isabella Wine",
    price: "120k",
    tag: "Refined",
    image: "images/isabellawine.jpeg",
    rating: "3/5",
    stars: 3,
    reviews: "86 Reviews",
  },
  {
    name: "Robertson Wine",
    price: "450k",
    tag: "Vibes on vibes",
    image: "images/robertsonwine.jpeg",
    rating: "3/5",
    stars: 3,
    reviews: "44 Reviews",
  },
  {
    name: "Native Gold",
    price: "500k",
    tag: "Mediterranean",
    image: "images/nativegold.jpeg",
    rating: "4.3/5",
    stars: 4,
    reviews: "102 Reviews",
  },
  {
    name: "Four Cousins Wine",
    price: "340k",
    tag: "Feel good",
    image: "images/fourcousins.jpeg",
    rating: "3/5",
    stars: 3,
    reviews: "64 Reviews",
  },
];

(function () {
  "use strict";
  var row = document.getElementById("special-offers-row");
  if (!row) { return; }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) { node.className = className; }
    if (text != null) { node.textContent = text; }
    return node;
  }

  TIG_PRODUCTS.forEach(function (p) {
    var col = el("div", "col-lg-4 col-md-6 col-12");
    var thumb = el("div", "menu-thumb");

    var wrap = el("div", "menu-image-wrap");
    var img = el("img", "img-fluid menu-image");
    img.src = p.image;
    img.alt = p.name;
    img.loading = "lazy";
    // Same soft panel as the rest of the site when a photo is missing.
    img.addEventListener("error", function () {
      var panel = el("div", "img-placeholder menu-image");
      panel.setAttribute("role", "img");
      panel.setAttribute("aria-label", p.name);
      panel.innerHTML = '<i class="bi-image" aria-hidden="true"></i>';
      img.replaceWith(panel);
    });
    wrap.appendChild(img);
    if (p.tag) { wrap.appendChild(el("span", "menu-tag bg-warning", p.tag)); }

    var info = el("div", "menu-info d-flex flex-wrap align-items-center");
    info.appendChild(el("h4", "mb-0", p.name));
    var price = el("span", "price-tag bg-white shadow-lg ms-4");
    price.appendChild(el("small", null, "Ugx"));
    price.appendChild(document.createTextNode(p.price));
    info.appendChild(price);

    var reviews = el("div", "d-flex flex-wrap align-items-center w-100 mt-2");
    if (p.rating) { reviews.appendChild(el("h6", "reviews-text mb-0 me-3", p.rating)); }
    var stars = el("div", "reviews-stars");
    stars.setAttribute("aria-label", p.stars + " out of 5 stars");
    for (var i = 0; i < 5; i++) {
      var star = el("i", (i < p.stars ? "bi-star-fill" : "bi-star") + " reviews-icon");
      star.setAttribute("aria-hidden", "true");
      stars.appendChild(star);
    }
    reviews.appendChild(stars);
    if (p.reviews) { reviews.appendChild(el("p", "reviews-text mb-0 ms-4", p.reviews)); }
    info.appendChild(reviews);

    // Opens WhatsApp with an order message for this drink.
    var ask = el("a", "btn custom-btn ask-btn mt-3", "Order on WhatsApp");
    ask.href = window.tigWhatsAppLink
      ? window.tigWhatsAppLink("Hello TIG Liquor Store, I'd like to order " + p.name + " (UGX " + p.price + "). Is it available?")
      : "contact.html";
    ask.target = "_blank";
    ask.rel = "noopener";
    info.appendChild(ask);

    thumb.appendChild(wrap);
    thumb.appendChild(info);
    col.appendChild(thumb);
    row.appendChild(col);
  });
})();

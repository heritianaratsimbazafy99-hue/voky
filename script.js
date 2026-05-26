const products = {
  boeuf: {
    image: "assets/boeuf.png",
    alt: "Sachet Voky B' saveur boeuf",
    badge: "Saveur boeuf",
    title: "Boeuf authentique",
    description:
      "Un goût profond, riche et savoureux, pensé pour les repas rapides qui gardent du caractère.",
    color: "#8fe4e6"
  },
  piquant: {
    image: "assets/piquant.png",
    alt: "Sachet Voky B' poulet piquant soupe",
    badge: "Poulet piquant",
    title: "Chaleur rouge",
    description:
      "Une soupe relevée, vive et expressive, pour celles et ceux qui veulent réveiller les papilles.",
    color: "#ec4341"
  },
  spicy: {
    image: "assets/spicy.png",
    alt: "Sachet Voky B' poulet spicy nouilles sautées",
    badge: "Poulet spicy",
    title: "Extra spicy",
    description:
      "Un profil plus intense, plus grillé, fait pour les assiettes sautées et les envies puissantes.",
    color: "#151210"
  },
  "tom-yum": {
    image: "assets/tom-yum.png",
    alt: "Sachet Voky B' Tom Yum",
    badge: "Tom Yum",
    title: "Fraîche et épicée",
    description:
      "Une intensité aromatique avec une touche citronnée, parfaite pour varier les recettes.",
    color: "#f5a52b"
  },
  nature: {
    image: "assets/nature.png",
    alt: "Paquet Voky B' nature 500g",
    badge: "Nature 500g",
    title: "La base familiale",
    description:
      "Le grand format pour cuisiner librement : légumes, oeufs, viande, herbes fraîches ou piment.",
    color: "#fdcf1d"
  }
};

const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".site-nav a, .header-cta");
const tabs = document.querySelectorAll("[data-product]");
const cardButtons = document.querySelectorAll("[data-select]");
const productStage = document.querySelector(".product-stage");
const featuredImage = document.querySelector("#featured-image");
const featuredBadge = document.querySelector("#featured-badge");
const featuredTitle = document.querySelector("#featured-title");
const featuredDescription = document.querySelector("#featured-description");
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");

function setHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

function closeMenu() {
  header.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

function activateProduct(productKey) {
  const product = products[productKey];

  if (!product) {
    return;
  }

  featuredImage.classList.add("is-changing");

  window.setTimeout(() => {
    featuredImage.src = product.image;
    featuredImage.alt = product.alt;
    featuredBadge.textContent = product.badge;
    featuredTitle.textContent = product.title;
    featuredDescription.textContent = product.description;
    productStage.style.setProperty("--active-flavor", product.color);
    featuredImage.classList.remove("is-changing");
  }, 150);

  tabs.forEach((tab) => {
    const isActive = tab.dataset.product === productKey;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-pressed", String(isActive));
  });
}

menuToggle.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => activateProduct(tab.dataset.product));
});

cardButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activateProduct(button.dataset.select);
    document.querySelector("#gamme").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Merci, votre demande est prête à être transmise à l'équipe Voky B'.";
  contactForm.reset();
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("load", () => {
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);

    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ block: "start" });
      }, 100);
    }
  }
});
setHeaderState();

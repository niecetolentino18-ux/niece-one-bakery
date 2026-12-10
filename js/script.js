document.addEventListener("DOMContentLoaded", function () {
  const nav = document.getElementById("mainNav");
  const backToTop = document.getElementById("backToTop");
  const navMenu = document.getElementById("navMenu");

  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 30);
    backToTop.classList.toggle("show", window.scrollY > 400);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.querySelectorAll("#navMenu a").forEach(function (link) {
    link.addEventListener("click", function () {
      const openMenu = bootstrap.Collapse.getInstance(navMenu);
      if (openMenu) openMenu.hide();
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });

    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const sections = document.querySelectorAll("section[id], header[id]");
    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach(function (section) { sectionObserver.observe(section); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("visible"); });
  }

  const productModal = document.getElementById("productModal");
  const toast = new bootstrap.Toast(document.getElementById("siteToast"), { delay: 2500 });
  const toastText = document.getElementById("toastText");
  let currentProduct = "";

  productModal.addEventListener("show.bs.modal", function (event) {
    const button = event.relatedTarget;
    currentProduct = button.dataset.name;
    document.getElementById("productModalLabel").textContent = button.dataset.name;
    document.getElementById("modalName").textContent = button.dataset.name;
    document.getElementById("modalDesc").textContent = button.dataset.desc;
    document.getElementById("modalPrice").textContent = button.dataset.price;
    const image = document.getElementById("modalImg");
    image.src = button.dataset.img;
    image.alt = button.dataset.name;
  });

  document.getElementById("addToOrder").addEventListener("click", function () {
    bootstrap.Modal.getInstance(productModal).hide();
    toastText.textContent = currentProduct + " added to your order!";
    toast.show();
  });

  const form = document.getElementById("contactForm");
  const successBox = document.getElementById("formSuccess");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add("was-validated");
      return;
    }
    form.classList.add("was-validated");
    successBox.classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
  });

  form.addEventListener("input", function () {
    successBox.classList.add("d-none");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Reveal sections as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Display the profile photo when it loads successfully.
const portraitImage = document.getElementById("portraitImage");
const portraitFrame = document.querySelector(".portrait-frame");

if (portraitImage && portraitFrame) {
  const showPhoto = () => portraitFrame.classList.add("has-photo");

  portraitImage.addEventListener("load", showPhoto);

  portraitImage.addEventListener("error", () => {
    portraitFrame.classList.remove("has-photo");
  });

  // Check if the image has already loaded.
  if (portraitImage.complete && portraitImage.naturalWidth > 0) {
    showPhoto();
  }
}

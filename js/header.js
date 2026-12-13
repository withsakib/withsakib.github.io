// header.js
// Everything about the header:
//   - the scroll progress bar
//   - the background that appears when you scroll (the header always stays visible)
//   - the mobile menu button
//   - highlighting the nav link of the section you are reading

(function () {
  const header = document.getElementById("header");
  const progressBar = document.getElementById("progress");
  const nav = document.getElementById("nav");
  const menuButton = document.getElementById("menu-btn");

  // ---------- Scroll: progress bar and header background ----------

  let updateQueued = false;

  function updateOnScroll() {
    updateQueued = false;
    const scrollY = window.scrollY;

    // The bar is as wide as how far down the page we are
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percent = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;
    progressBar.style.width = percent + "%";

    // Solid background and shadow once we have left the very top
    header.classList.toggle("scrolled", scrollY > 20);
  }

  // The scroll event fires a lot. requestAnimationFrame makes sure
  // we only update once per frame, which keeps scrolling smooth.
  window.addEventListener("scroll", function () {
    if (updateQueued) return;
    updateQueued = true;
    requestAnimationFrame(updateOnScroll);
  }, { passive: true });

  // Run once on load, in case the page already starts scrolled down
  updateOnScroll();

  // ---------- Mobile menu ----------

  // Open or close the menu when the button is clicked
  menuButton.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the menu after a link is picked
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  // ---------- Active link ----------

  // Very old browsers can't do this part, so they just skip it
  if (!("IntersectionObserver" in window)) return;

  const links = document.querySelectorAll("#nav a[href^='#']");
  const linkSections = [];   // pairs of { link, section }

  links.forEach(function (link) {
    const section = document.querySelector(link.getAttribute("href"));
    if (section) {
      linkSections.push({ link: link, section: section });
    }
  });

  // Only a thin band across the middle of the screen counts as "the section being read"
  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      // Clear the old highlight, then highlight the link of this section
      links.forEach(function (link) {
        link.classList.remove("active");
      });

      const match = linkSections.find(function (item) {
        return item.section === entry.target;
      });
      if (match) {
        match.link.classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  linkSections.forEach(function (item) {
    sectionObserver.observe(item.section);
  });

  // The hero has no nav link, but watching it clears the highlight at the top of the page
  const hero = document.getElementById("home");
  if (hero) {
    sectionObserver.observe(hero);
  }
})();

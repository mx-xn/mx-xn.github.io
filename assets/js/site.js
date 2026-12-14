/* =========================================================================
   Shared layout: header, banner, sidebar, mobile contact, share bar, footer.
   Edit SITE below once — every page picks it up.
   ========================================================================= */

const SITE = {
  name: "Maxine (Yutong) Xin",
  title: "PhD Student",
  affiliation: [
    "Department of Computer Science",
    "University of Texas at Austin",
  ],
  avatar: "assets/img/profile.jpg",
  banner: "assets/img/banner.jpg",   // cropped from sea1.HEIC

  // Profile links shown in the sidebar; delete any entries you don't need.
  social: [
    { label: "Google Scholar", icon: "fa-brands fa-google-scholar", url: "https://scholar.google.com/citations?user=BCOrf-8AAAAJ&hl=en&oi=ao" },
    { label: "ORCID",          icon: "fa-brands fa-orcid",          url: "https://orcid.org/0009-0006-7608-1873" },
    { label: "GitHub",         icon: "fa-brands fa-github",         url: "https://github.com/mx-xn" },
    { label: "LinkedIn",       icon: "fa-brands fa-linkedin",       url: "https://www.linkedin.com/in/yutong-xin/" },
  ],

  // Set hidden: true to keep a page but leave it out of the menu.
  nav: [
    { label: "Home",         href: "index.html",        page: "home" },
    { label: "Publications", href: "publications.html", page: "publications" },
    { label: "Fun Stuff",    href: "fun.html",          page: "fun" },
    { label: "CV",           href: "cv.html",           page: "cv", hidden: true },
  ],
};

(function () {
  const page = document.body.dataset.page || "";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---- Page title ----
  const pageLabel = (SITE.nav.find((n) => n.page === page) || {}).label;
  document.title = pageLabel && page !== "home" ? `${pageLabel} | ${SITE.name}` : SITE.name;

  // ---- Header + banner ----
  const navItems = SITE.nav
    .filter((n) => !n.hidden)
    .map((n) => `<li><a href="${n.href}"${n.page === page ? ' class="is-active" aria-current="page"' : ""}>${esc(n.label)}</a></li>`)
    .join("");

  const header = `
    <header class="site-header">
      <div class="container">
        <h1 class="site-title"><a href="index.html">${esc(SITE.name)}</a></h1>
        <button class="nav-toggle" aria-label="Menu" aria-expanded="false">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>
        </button>
        <ul class="nav">${navItems}</ul>
      </div>
    </header>
    <div class="banner"><img class="banner-photo" src="${SITE.banner}" alt="Sunset over the sea"></div>`;
  document.body.insertAdjacentHTML("afterbegin", header);

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  document.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  });

  // ---- Contact pieces ----
  const avatar = `<div class="avatar-frame"><img src="${SITE.avatar}" alt="Photo of ${esc(SITE.name)}"></div>`;
  const affiliation = `<div class="contact-affiliation">${SITE.affiliation.map((a) => `<p>${esc(a)}</p>`).join("")}</div>`;
  const social = `<ul class="social-links">${SITE.social
    .map((s) => `<li><i class="${s.icon}" aria-hidden="true"></i><a href="${s.url}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`)
    .join("")}</ul>`;

  // ---- Sidebar (desktop) ----
  const sidebar = document.getElementById("sidebar");
  if (sidebar) {
    sidebar.innerHTML = `
      ${avatar}
      <div class="contact-name">${esc(SITE.name)}</div>
      <p class="contact-title">${esc(SITE.title)}</p>
      <hr class="space-sm">
      ${affiliation}
      <hr class="space-md">
      ${social}`;
  }

  // ---- Mobile contact (small screens) ----
  const content = document.querySelector(".content");
  if (content) {
    content.insertAdjacentHTML(
      "afterbegin",
      `<div class="mobile-contact">
        ${avatar}
        <div class="contact-name">${esc(SITE.name)}</div>
        <p class="contact-title">${esc(SITE.title)}</p>
        <details>
          <summary class="btn">Contact</summary>
          <div class="mobile-contact-body">${affiliation}<hr class="space-sm">${social}</div>
        </details>
      </div>`
    );
  }

  // ---- Share bar ----
  const sharer = document.getElementById("sharer");
  if (sharer) {
    const url = encodeURIComponent(location.href);
    const text = encodeURIComponent(document.title);
    const links = [
      { label: "Share on X / Twitter", icon: "fa-brands fa-x-twitter", href: `https://twitter.com/intent/tweet?url=${url}&text=${text}` },
      { label: "Share on LinkedIn",    icon: "fa-brands fa-linkedin-in", href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
      { label: "Share on Facebook",    icon: "fa-brands fa-facebook-f", href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
      { label: "Share on WhatsApp",    icon: "fa-brands fa-whatsapp",   href: `https://wa.me/?text=${text}%20${url}` },
      { label: "Share by email",       icon: "fa-solid fa-envelope",    href: `mailto:?subject=${text}&body=${url}` },
    ];
    sharer.className = "sharer";
    sharer.innerHTML = `<span class="sharer-label">Share this page</span>
      <div class="sharer-links">${links
        .map((l) => `<a href="${l.href}" target="_blank" rel="noopener noreferrer" aria-label="${l.label}" title="${l.label}"><i class="${l.icon}"></i></a>`)
        .join("")}</div>`;
  }

  // ---- Footer ----
  document.body.insertAdjacentHTML(
    "beforeend",
    `<footer class="site-footer">
      <div class="container">
        <span>&copy; ${new Date().getFullYear()} ${esc(SITE.name)}</span>
        <a href="privacy.html">Privacy Policy</a>
      </div>
    </footer>`
  );
})();

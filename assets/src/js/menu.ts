const mobileBtn = document.querySelector<HTMLElement>(".js-mobile-btn");
const mobileMenu = document.querySelector(".js-mobile-menu");

if (mobileBtn && mobileMenu) {
  const setMenuOpen = (isOpen: boolean) => {
    mobileMenu.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("body-locked", isOpen);
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
  };
  const isMenuOpen = () => mobileMenu.classList.contains("is-open");

  mobileBtn.addEventListener("click", () => setMenuOpen(!isMenuOpen()));

  document.addEventListener("click", (e) => {
    const target = e.target as Node;
    if (isMenuOpen() && !mobileMenu.contains(target) && !mobileBtn.contains(target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isMenuOpen()) {
      setMenuOpen(false);
      mobileBtn.focus();
    }
  });
}

const searchButtons = document.querySelectorAll<HTMLElement>(".js-search-button");
const searchBar = document.getElementById("searchMobile");

if (searchButtons.length && searchBar) {
  searchButtons.forEach((button) =>
    button.addEventListener("click", (e: Event) => {
      e.preventDefault();
      const isVisible = searchBar.classList.toggle("is-visible");
      searchBar.setAttribute("aria-hidden", String(!isVisible));
      button.setAttribute("aria-expanded", String(isVisible));
      if (isVisible) {
        searchBar.querySelector<HTMLElement>("input")?.focus();
      }
    })
  );
}

const subMenusMobile = document.querySelectorAll<HTMLElement>(".js-submenu-item");

if (subMenusMobile) {
  subMenusMobile.forEach((menu) => {
    const menuLink = menu.querySelector<HTMLElement>(".js-submenu-link");
    const subMenu = menu.querySelector(".js-submenu");
    if (menuLink && subMenu) {
      const toggle = () => {
        const isOpen = menuLink.classList.toggle("is-submenu-open");
        menuLink.classList.toggle("is-active");
        subMenu.classList.toggle("is-submenu-open");
        menuLink.setAttribute("aria-expanded", String(isOpen));
      };

      menuLink.addEventListener("click", toggle);
      menuLink.addEventListener("keydown", (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    }
  });
}

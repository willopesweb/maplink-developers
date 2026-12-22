const MIN_HEADINGS = 4;

const toc = document.querySelector<HTMLDetailsElement>(".js-toc");
const list = toc?.querySelector("ul");
const current = toc?.querySelector<HTMLElement>(".js-toc-current");
const headings = Array.from(
  document.querySelectorAll<HTMLElement>(".l-single__content h2")
).filter((heading) => heading.textContent?.trim());

if (toc && list && current && headings.length >= MIN_HEADINGS) {
  const links = headings.map((heading, index) => {
    if (!heading.id) heading.id = `secao-${index + 1}`;

    const link = document.createElement("a");
    link.href = `#${encodeURIComponent(heading.id)}`;
    link.textContent = heading.textContent;
    link.addEventListener("click", () => {
      toc.open = false;
    });

    const item = document.createElement("li");
    item.append(link);
    list.append(item);
    return link;
  });

  let activeIndex: number | null = null;
  const updateCurrent = () => {
    const limit = toc.getBoundingClientRect().bottom + 40;
    let index = -1;
    headings.forEach((heading, i) => {
      if (heading.getBoundingClientRect().top <= limit) index = i;
    });
    if (index === activeIndex) return;

    activeIndex = index;
    links.forEach((link, i) => {
      if (i === index) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    current.textContent = index >= 0 ? headings[index].textContent : "";
  };

  let isScheduled = false;
  window.addEventListener(
    "scroll",
    () => {
      if (isScheduled) return;
      isScheduled = true;
      requestAnimationFrame(() => {
        isScheduled = false;
        updateCurrent();
      });
    },
    { passive: true }
  );

  document.addEventListener("click", (e) => {
    if (!toc.contains(e.target as Node)) toc.open = false;
  });
  toc.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toc.open) {
      toc.open = false;
      toc.querySelector("summary")?.focus();
    }
  });

  toc.hidden = false;
  updateCurrent();
}

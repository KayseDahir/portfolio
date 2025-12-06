const tabs = document.querySelectorAll(".skills_tab");
const tabContainer = document.querySelector(".skills_tab-container");
const tabsContent = document.querySelectorAll(".skills_content");

//  Tabbed component
tabContainer.addEventListener("click", function (e) {
  const clicked = e.target.closest(".skills_tab");
  console.log(clicked);

  // Guard clause
  if (!clicked) return;

  // Remove active class
  tabs.forEach((t) => t.classList.remove("skills_tab--active"));
  tabsContent.forEach((c) => c.classList.remove("skills_content--active"));

  // Activate tab
  clicked.classList.add("skills_tab--active");

  // Activate content area
  document
    .querySelector(`.skills_content--${clicked.dataset.tab}`)
    .classList.add("skills_content--active");
});

document
  .querySelector(".main-nav-list")
  .addEventListener("click", function (e) {
    if (
      e.target.classList.contains("nav-link") &&
      e.target.getAttribute("href").startsWith("#")
    ) {
      e.preventDefault();
      const id = e.target.getAttribute("href");
      const section = document.querySelector(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  });

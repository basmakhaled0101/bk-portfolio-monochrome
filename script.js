document.getElementById("year").textContent = new Date().getFullYear();

const filterButtons = document.querySelectorAll(".filter-button");
const projects = document.querySelectorAll(".project");
const categoryOverview = document.querySelector(".category-overview");
const projectGrid = document.querySelector(".project-grid");
const editNote = document.querySelector(".edit-note");

function showSelection(selected) {
  filterButtons.forEach((item) => item.classList.toggle("active", item.dataset.filter === selected));
  const showingOverview = selected === "all";
  categoryOverview.hidden = !showingOverview;
  projectGrid.hidden = showingOverview;
  if (editNote) editNote.hidden = showingOverview;
  projects.forEach((project) => {
    project.hidden = showingOverview || project.dataset.category !== selected;
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => showSelection(button.dataset.filter));
});

document.querySelectorAll("[data-open-category]").forEach((card) => {
  card.addEventListener("click", () => {
    const category = card.dataset.openCategory;
    showSelection(category);
    const matchingFilter = document.querySelector(`[data-filter="${category}"]`);
    if (matchingFilter) matchingFilter.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});

showSelection("all");

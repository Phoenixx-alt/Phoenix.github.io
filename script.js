// Small page helpers: filter the faculty list and expand or collapse it.
const searchBox = document.querySelector("#faculty-search");
const facultyCards = [...document.querySelectorAll(".faculty")];
const toggleButton = document.querySelector("#toggle-faculty");
const searchStatus = document.querySelector("#search-status");

function filterFaculty() {
  const query = searchBox.value.trim().toLowerCase();
  let visibleCount = 0;

  facultyCards.forEach((card) => {
    const facultyInfo = card.querySelector("summary").textContent.toLowerCase();
    const matches = facultyInfo.includes(query);
    card.hidden = !matches;
    if (matches) visibleCount++;
  });

  searchStatus.textContent = `Showing ${visibleCount} faculty member${visibleCount === 1 ? "" : "s"}`;
}

function toggleFacultyCards() {
  const visibleCards = facultyCards.filter((card) => !card.hidden);
  const shouldExpand = visibleCards.some((card) => !card.open);

  visibleCards.forEach((card) => {
    card.open = shouldExpand;
  });

  toggleButton.textContent = shouldExpand ? "Collapse all" : "Expand all";
}

searchBox.addEventListener("input", filterFaculty);
toggleButton.addEventListener("click", toggleFacultyCards);

// js/pages/feed-page.js
// Job: make the feed respond. For now: the label filter and the "Me too" buttons.
// Later this file will also build the rows from data.js.

// 1. Find the pieces by their ids (written in feed.html).
const labelFilter = document.getElementById("label-filter");
const noMatch = document.getElementById("no-match");

// 2. Show only the rows whose label matches. "All" shows everything.
function showLabel(label) {
  const rows = document.querySelectorAll("#pinned-post .topic-row, #post-list .topic-row");
  let visible = 0;

  rows.forEach(function (row) {
    const matches = label === "All" || row.dataset.label === label;   // dataset.label reads data-label
    row.hidden = !matches;
    if (matches) { visible = visible + 1; }
  });

  noMatch.hidden = visible > 0;       // show the "nothing here" line only when no row matched
  // console.log("label:", label, "| rows shown:", visible);   // DEBUG: remove the // to see this
}

// 3. When a sidebar label is clicked, move the highlight and filter.
labelFilter.addEventListener("click", function (event) {
  const button = event.target.closest("button");    // which button was clicked (or null)
  if (!button) { return; }

  labelFilter.querySelectorAll("button").forEach(function (b) {
    b.classList.remove("is-active");
  });
  button.classList.add("is-active");
  showLabel(button.dataset.label);
});
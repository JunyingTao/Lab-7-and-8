
// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// AI Usage: I used ChatGPT to help generate and explain
// JavaScript code based on the lab requirements.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.

const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Winnie's Campus Cafe";

// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.

const noteBtn = document.querySelector("#noteBtn");
const note = document.querySelector("#note");

// Toggle the welcome note
noteBtn.addEventListener("click", function () {
  note.classList.toggle("d-none");

  const isHidden = note.classList.contains("d-none");

  if (isHidden) {
    noteBtn.textContent = "Show note";
  } else {
    noteBtn.textContent = "Hide note";
  }

  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.


const themeBtn = document.querySelector("#themeBtn");

// Switch between light and dark mode
themeBtn.addEventListener("click", function () {
  const html = document.documentElement;
  const currentTheme = html.getAttribute("data-bs-theme");

  if (currentTheme === "dark") {
    html.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark mode";
    themeBtn.setAttribute("aria-pressed", "false");
  } else {
    html.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light mode";
    themeBtn.setAttribute("aria-pressed", "true");
  }
});


// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.

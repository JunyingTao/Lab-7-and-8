// AI assistance: I used ChatGPT to help write and explain
// JavaScript functions, event listeners, and debug the page.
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


// Create a price label
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}

// Create HTML for each menu card
function cardHTML(item) {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="card-title h5">${item.title}</h2>
          <p class="card-text">${item.category}</p>
          <p class="card-text">${priceLabel(item.price)}</p>
          <button
            type="button"
            class="btn btn-outline-primary save-btn"
            data-id="${item.id}"
            aria-pressed="false">
            Save
          </button>
        </div>
      </div>
    </div>
  `;
}

// Display all menu cards
const tourList = document.querySelector("#tourList");

tourList.innerHTML = items.map(cardHTML).join("");


// Select the saved items counter
const savedCount = document.querySelector("#savedCount");

// Handle save and unsave button clicks
tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");

  if (!button) {
    return;
  }

  const isSaved = button.classList.toggle("is-saved");

  button.textContent = isSaved ? "Saved" : "Save";

  button.setAttribute("aria-pressed", String(isSaved));

  savedCount.textContent =
    tourList.querySelectorAll(".save-btn.is-saved").length;
});

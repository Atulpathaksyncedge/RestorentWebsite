// Select elements
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const menuItems = document.querySelectorAll(".menu-item");


function searchMenu() {
  let filter = searchInput.value.toLowerCase().trim();
  let found = false;

  menuItems.forEach(item => {
    let title = item.querySelector("h5").innerText.toLowerCase();
    if (title.includes(filter)) {
      item.style.display = "block";
      found = true;
    } else {
      item.style.display = "none";
    }
  });

  // If nothing found, show all again
  if (!found && filter !== "") {
    alert("Sorry! This item is not available.");
    searchInput.value = "";
    menuItems.forEach(item => item.style.display = "block");
  }
}

// Button click
searchBtn.addEventListener("click", searchMenu);

// Allow pressing Enter key
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchMenu();
  }
});

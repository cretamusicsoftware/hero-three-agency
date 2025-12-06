// Select header element
const header = document.querySelector("header");

// Select both hamburger and close icons
const menuToggler = document.querySelectorAll("#menu_toggle");

// Attach click event to both icons
menuToggler.forEach((toggler) => {
  toggler.addEventListener("click", () => {
    // Toggle class that controls menu visibility
    header.classList.toggle("showMenu");
  });
});
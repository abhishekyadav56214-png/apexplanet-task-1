// Task 1: a simple JavaScript interaction.
const helloButton = document.querySelector("#helloButton");

helloButton.addEventListener("click", () => {
  alert("Hello! Thanks for exploring this beginner web development page.");
});

// Display the current year in the footer.
document.querySelector("#year").textContent = new Date().getFullYear();
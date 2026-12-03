const jaar = new Date().getFullYear();

const elementen = document.querySelectorAll("[data-year]");

for (const element of elementen) {
  element.textContent = jaar;
}

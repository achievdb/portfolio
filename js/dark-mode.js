const html = document.documentElement;
const knop = document.getElementById("modus-knop");

const maan = `
  <svg width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true">
    <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1
      9 9 0 1 0 20.9 13.35Z"/>
  </svg>
`;

const zon = `
  <svg width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2
      M4.93 4.93l1.42 1.42
      M17.65 17.65l1.42 1.42
      M4.93 19.07l1.42-1.42
      M17.65 6.35l1.42-1.42"/>
  </svg>
`;

function zetModus(donker) {
  html.classList.toggle("dark", donker);

  if (knop) {
    knop.innerHTML = donker ? zon : maan;

    knop.setAttribute(
      "aria-label",
      donker ? "Lichte modus inschakelen" : "Donkere modus inschakelen",
    );

    knop.title = donker ? "Lichte modus" : "Donkere modus";
  }
}

const bewaard = localStorage.getItem("modus");

const toestelIsDonker = window.matchMedia(
  "(prefers-color-scheme: dark)",
).matches;

zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

if (knop) {
  document.body.append(knop);

  knop.addEventListener("click", () => {
    const donker = !html.classList.contains("dark");

    zetModus(donker);

    localStorage.setItem("modus", donker ? "donker" : "licht");
  });
}

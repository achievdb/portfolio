const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

fetch("json/projecten.json")
  .then((response) => {
    if (response.ok) {
      return response.json();
    } else {
      return Promise.reject(response.status);
    }
  })
  .then((data) => {
    if (data.length === 0) {
      melding.textContent = "Er zijn nog geen projecten.";
      return;
    }
    melding.textContent = "";
    for (const project of data) {
      const kaartje = sjabloon.content.cloneNode(true);
      kaartje.querySelector('[data-veld="titel"]').textContent = project.titel;
      kaartje.querySelector('[data-veld="samenvatting"]').textContent =
        project.samenvatting;
      const afbeelding = kaartje.querySelector('[data-veld="afbeelding"]');
      afbeelding.src = project.afbeelding;
      afbeelding.alt = project.alt;
      afbeelding.width = project.width;
      afbeelding.height = project.height;
      const link = kaartje.querySelector('[data-veld="link"]');
      link.href = project.link;
      link.textContent = "Meer over " + project.titel;
      lijst.append(kaartje);
    }
  })
  .catch((fout) => {
    melding.textContent = "De projecten konden niet worden geladen.";
    console.error("Fout bij het ophalen: " + fout);
  });

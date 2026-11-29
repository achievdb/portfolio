const githubMelding = document.getElementById("github-melding");
const githubLijst = document.getElementById("github-lijst");
const githubSjabloon = document.getElementById("github-sjabloon");

fetch("https://api.github.com/users/achievdb/repos")
  .then((response) => {
    if (response.ok) {
      return response.json();
    } else {
      return Promise.reject(response.status);
    }
  })
  .then((data) => {
    if (data.length === 0) {
      githubMelding.textContent = "Er zijn nog geen openbare repositories.";
      return;
    }
    githubMelding.textContent = "";
    for (const repo of data) {
      const kaartje = githubSjabloon.content.cloneNode(true);
      kaartje.querySelector('[data-veld="naam"]').textContent = repo.name;
      kaartje.querySelector('[data-veld="beschrijving"]').textContent =
        repo.description || "Geen beschrijving.";
      kaartje.querySelector('[data-veld="taal"]').textContent =
        repo.language || "Niet vermeld";
      const link = kaartje.querySelector('[data-veld="link"]');
      link.href = "https://github.com/achievdb/" + repo.name;
      link.textContent = "Bekijk " + repo.name;
      githubLijst.append(kaartje);
    }
  })
  .catch((fout) => {
    githubMelding.textContent =
      "GitHub-projecten konden niet worden geladen. Probeer later opnieuw.";
    console.error("Fout bij GitHub: " + fout);
  });

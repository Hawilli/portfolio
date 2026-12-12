const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

fetch("json/projecten.json")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("De projecten konden niet worden geladen.");
    }

    return response.json();
  })
  .then(function (projecten) {
    if (projecten.length === 0) {
      melding.textContent = "Er zijn nog geen projecten. Kom later nog eens terug.";
      return;
    }

    melding.textContent = "";

    projecten.forEach(function (project) {
      const kaartje = sjabloon.content.cloneNode(true);
      const afbeelding = kaartje.querySelector('[data-veld="afbeelding"]');
      const titel = kaartje.querySelector('[data-veld="titel"]');
      const samenvatting = kaartje.querySelector('[data-veld="samenvatting"]');
      const link = kaartje.querySelector('[data-veld="link"]');

      afbeelding.src = project.afbeelding;
      afbeelding.alt = project.alt;
      titel.textContent = project.titel;
      samenvatting.textContent = project.samenvatting;
      link.href = project.link;
      link.textContent = "Meer over " + project.titel;

      lijst.append(kaartje);
    });
  })
  .catch(function (fout) {
    melding.textContent = "De projecten konden niet worden geladen. Probeer het later opnieuw.";
    console.error(fout);
  });

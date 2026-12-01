const origine = document.querySelector('#origine');
const cible = document.querySelector('#cible');
const ingredients = document.querySelector('#ingredients');
const resultat = document.querySelector('#resultat');
const nombres = new Intl.NumberFormat('fr-FR', { maximumSignificantDigits: 6 });

function recalculer() {
  const depart = origine.valueAsNumber;
  const arrivee = cible.valueAsNumber;
  if (!(depart > 0 && arrivee > 0)) {
    resultat.textContent = 'Indiquez deux diamètres supérieurs à zéro.';
    return;
  }
  const facteur = (arrivee / depart) ** 2;
  const lignes = ingredients.value.trim().split(/\r?\n/);
  const mesures = [];
  for (const [index, ligne] of lignes.entries()) {
    const mesure = ligne.trim().match(/^(\d+(?:[.,]\d+)?)\s+(.+)$/);
    if (!mesure) {
      resultat.textContent = 'Ligne ' + (index + 1) + ' : indiquez une quantité puis un libellé, par exemple 12,5 g de cacao.';
      return;
    }
    const quantite = Number(mesure[1].replace(',', '.')) * facteur;
    if (!Number.isFinite(quantite) || !Number.isFinite(facteur) || facteur === 0) {
      resultat.textContent = 'Valeurs hors plage. Vérifiez les mesures.';
      return;
    }
    mesures.push(nombres.format(quantite) + ' ' + mesure[2]);
  }
  resultat.textContent = ['Multiplier par ' + nombres.format(facteur), ...mesures].join('\n');
}

document.addEventListener('input', recalculer);
recalculer();

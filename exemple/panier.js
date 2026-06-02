// Exemple banal pour l'atelier Skills & Agents.
// Modifie ce fichier (ex. ajoute la TVA), puis demande à l'agent « commiteur »
// de te proposer un message de commit.

const TAUX_TVA = 0.20;

function totalPanier(articles) {
  // articles : [{ nom, prixHT, quantite }]
  const totalHT = articles.reduce((s, a) => s + a.prixHT * a.quantite, 0);
  return totalHT;
}

module.exports = { totalPanier, TAUX_TVA };

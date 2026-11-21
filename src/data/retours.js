// Ce qui change grâce aux retours des testeurs (corrections, améliorations, idées retenues), affiché sur la page « Votre avis ».
// À tenir à jour à chaque tri des retours (un élément par problème, sans donnée personnelle).
//   statut : 'recu' (reçu), 'retenu' (idée retenue), 'en-cours' (en cours), 'corrige' (corrigé ou ajouté)
//   version : version de l'application qui contient le changement (pour 'corrige')
//   date : JJ/MM/AAAA de la dernière mise à jour
export const PROBLEMES_CONNUS = [
  // { titre: 'Titre court du problème', ecran: 'Budgets', statut: 'en-cours', version: '', date: '21/11/2026' },
];

export const STATUTS_PROBLEME = {
  'recu': 'Reçu',
  'retenu': 'Idée retenue',
  'en-cours': 'En cours',
  'corrige': 'Fait',
};

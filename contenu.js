// Modifiez ce fichier pour mettre le portfolio à jour.
window.portfolio = {
  nom: 'Emile',
  poste: 'Chercheur',
  affiliation: '',
  introduction: 'Retrouvez ici mes publications et mes coordonnées.',
  biographie: [], // Un paragraphe par ligne, entre guillemets.
  email: '',
  cv: '', // Exemple : 'documents/cv.pdf'
  liens: [], // Exemple : { libelle: 'ORCID', url: 'https://orcid.org/…' }
  publications: [
    {
    titre: 'Test Publication',
    auteurs: 'Steven J, Emile S',
    annee: 2026,
    revue: 'Nom de la revue ou de la conférence',
    resume: 'Résumé de la publication.',
    pdf: 'documents/SING20 15. Operators manual AirPrint.pdf',
    url: '',
    en: {
      titre: 'Publication title',
      resume: 'Abstract in English.',
    },
  },], // Voir le modèle d’article dans le README.
  en: {
    poste: 'Researcher',
    affiliation: '',
    introduction: 'Explore my publications and find my contact details here.',
    biographie: [],
    cv: '', // Facultatif si le même CV convient dans les deux langues.
  },
};

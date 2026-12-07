# Portfolio de recherche d’Emile

Ouvrez `index.html` dans un navigateur pour voir le site. Les fichiers peuvent être hébergés tels quels sur GitHub Pages.

Les boutons **FR** et **EN** changent la langue. Au premier accès, le site s’affiche en anglais si le navigateur est configuré en anglais, et en français dans les autres cas. Le bouton de thème permet de passer du clair au sombre. Le site suit le thème du système jusqu’au premier choix manuel. Le navigateur mémorise les deux préférences lorsque son stockage est disponible.

## Mettre à jour le profil

Dans `contenu.js`, renseignez le nom, le poste, l’affiliation et l’adresse professionnelle. `introduction` apparaît sous le nom. Ajoutez les paragraphes de présentation à `biographie`, entre guillemets et séparés par des virgules. Le champ `cv` accepte un chemin vers un PDF ou une URL. Le tableau `liens` accueille les profils professionnels comme ORCID ou HAL.

Renseignez le bloc `en` pour traduire le poste, l’affiliation, l’introduction et la biographie. Une valeur anglaise omise ou vide reprend la valeur principale. Vous pouvez aussi définir `en.cv` pour proposer un autre PDF, et ajouter `en: { libelle: 'English label' }` à un lien professionnel si son libellé doit être traduit.

Vous pouvez modifier `contenu.js` directement depuis GitHub avec l’icône crayon.

## Ajouter une publication

1. Pour héberger un PDF sur le site, placez-le dans `documents/`, par exemple `documents/mon-article.pdf`. Depuis GitHub, ouvrez ce dossier et utilisez **Add file → Upload files**. Utilisez une version que vous êtes autorisé à diffuser.
2. Ajoutez une entrée entre les crochets de `publications` dans `contenu.js`. Le titre suffit pour afficher une référence. Ajoutez `pdf` pour donner accès au fichier et `url` pour un DOI, une notice HAL ou la page de l’éditeur. Les champs inutilisés peuvent être retirés.

```js
publications: [
  {
    titre: 'Titre de la publication',
    auteurs: 'Prénom Nom, Prénom Nom',
    annee: 2026,
    revue: 'Nom de la revue ou de la conférence',
    resume: 'Résumé de la publication.',
    pdf: 'documents/mon-article.pdf',
    url: '',
    en: {
      titre: 'Publication title',
      resume: 'Abstract in English.',
    },
  },
],
```

Le bloc `en` de chaque publication est facultatif. Il accepte aussi `revue`, `pdf` et `url` si ces éléments diffèrent selon la langue. Vous pouvez conserver le titre original dans le champ principal. Le site classe les publications par année décroissante. Pour ajouter un article, insérez un nouvel objet `{ … },` dans le même tableau.

## Héberger sur GitHub Pages

1. Ajoutez les fichiers à la racine d’un dépôt GitHub et conservez le dossier `documents/` pour les PDF.
2. Dans **Settings → Pages**, choisissez **Deploy from a branch**.
3. Sélectionnez votre branche de publication (par exemple `main`), choisissez **`/(root)`**, puis enregistrez. GitHub affiche l’adresse du site dans les paramètres de Pages après le déploiement.
4. Pour mettre le site à jour, enregistrez les modifications sur cette branche. GitHub Pages republie le site automatiquement.

[Documentation GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

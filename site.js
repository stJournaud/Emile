const messages = {
  fr: {
    skip: 'Aller au contenu', navigation: 'Navigation principale', language: 'Langue',
    darkTheme: 'Thème sombre', portfolio: 'Portfolio de recherche',
    description: 'Publications, présentation et contact.', role: 'Chercheur',
    introduction: 'Retrouvez ici mes publications et mes coordonnées.',
    browse: 'Voir les publications', publications: 'Publications',
    noPublications: 'Les publications seront ajoutées ici.',
    about: 'À propos', noBiography: 'Le parcours et les thèmes de recherche seront présentés ici.',
    viewCv: 'Voir le CV', contact: 'Contact', noContact: 'Les coordonnées professionnelles seront ajoutées ici.',
    abstract: 'Résumé', article: 'Page de l’article', backToTop: 'Retour en haut',
  },
  en: {
    skip: 'Skip to content', navigation: 'Main navigation', language: 'Language',
    darkTheme: 'Dark theme', portfolio: 'Research portfolio',
    description: 'Publications, profile and contact details.', role: 'Researcher',
    introduction: 'Explore my publications and find my contact details here.',
    browse: 'View publications', publications: 'Publications',
    noPublications: 'Publications will be added here.',
    about: 'About', noBiography: 'Research interests and background will be added here.',
    viewCv: 'View CV', contact: 'Contact', noContact: 'Professional contact details will be added here.',
    abstract: 'Abstract', article: 'Article page', backToTop: 'Back to top',
  },
};

const root = document.documentElement;
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const languageButtons = document.querySelectorAll('[data-language]');
const themeButton = document.querySelector('#theme-toggle');

function readPreference(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Le choix reste actif sur cette page. */ }
}

function element(tag, content, className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}

function webLink(value) {
  if (typeof value !== 'string' || !value.trim() || value.trim().startsWith('#')) return '';

  try {
    const url = new URL(value, document.baseURI);
    const localFile = location.protocol === 'file:' && url.protocol === 'file:' && !url.host;
    return ['https:', 'http:'].includes(url.protocol) || localFile ? url.href : '';
  } catch {
    return '';
  }
}

function link(label, url, className) {
  const anchor = element('a', label, className);
  anchor.href = url;
  return anchor;
}

function translated(entry, field, language) {
  const value = language === 'en' ? entry.en?.[field] : undefined;
  return value?.length ? value : entry[field];
}

function renderProfile(profile, language, copy) {
  const name = profile.nom || 'Emile';
  document.querySelectorAll('[data-name]').forEach(node => { node.textContent = name; });
  document.title = `${name} · ${copy.portfolio}`;
  document.querySelector('meta[name="description"]').content = `${name} · ${copy.portfolio}. ${copy.description}`;

  const role = [translated(profile, 'poste', language) || copy.role, translated(profile, 'affiliation', language)];
  document.querySelector('#role').textContent = role.filter(Boolean).join(' · ');
  document.querySelector('#introduction').textContent = translated(profile, 'introduction', language) || copy.introduction;

  const biography = (translated(profile, 'biographie', language) ?? []).filter(paragraph => paragraph.trim());
  const paragraphs = biography.length ? biography : [copy.noBiography];
  document.querySelector('#biographie').replaceChildren(...paragraphs.map(paragraph => element('p', paragraph)));

  const cv = webLink(translated(profile, 'cv', language));
  const anchor = document.querySelector('#cv');
  anchor.hidden = !cv;
  if (cv) anchor.href = cv;

  const links = [];
  const email = profile.email?.trim();
  if (email) links.push(link(email, `mailto:${encodeURIComponent(email).replace('%40', '@')}`));
  for (const entry of profile.liens ?? []) {
    const label = translated(entry, 'libelle', language);
    const href = webLink(translated(entry, 'url', language));
    if (label && href) links.push(link(label, href));
  }

  const list = document.querySelector('#contact-list');
  list.replaceChildren(...links.map(anchor => {
    const item = document.createElement('li');
    item.append(anchor);
    return item;
  }));
  list.hidden = links.length === 0;
  document.querySelector('#contact-empty').hidden = links.length > 0;
}

function renderPublication(paper, language, copy) {
  const title = translated(paper, 'titre', language);
  const row = element('article', '', 'publication');
  const description = document.createElement('div');
  description.append(element('h3', title));

  const metadata = [paper.auteurs, translated(paper, 'revue', language)].filter(Boolean).join(' · ');
  if (metadata) description.append(element('p', metadata, 'metadata'));

  const abstract = translated(paper, 'resume', language);
  if (abstract) {
    const details = document.createElement('details');
    details.append(element('summary', copy.abstract), element('p', abstract));
    description.append(details);
  }

  const actions = element('div', '', 'publication-links');
  for (const [label, field] of [['PDF', 'pdf'], [copy.article, 'url']]) {
    const href = webLink(translated(paper, field, language));
    if (href) {
      const anchor = link(label, href, 'button secondary');
      anchor.setAttribute('aria-label', `${label} — ${title}`);
      actions.append(anchor);
    }
  }

  row.append(element('p', paper.annee || '', 'publication-year'), description);
  if (actions.childElementCount) row.append(actions);
  return row;
}

function renderPublications(publications, language, copy) {
  const papers = publications.filter(paper => translated(paper, 'titre', language)?.trim());
  papers.sort((first, second) => (Number(second.annee) || 0) - (Number(first.annee) || 0));
  const list = document.querySelector('#publication-list');
  list.replaceChildren(...papers.map(paper => renderPublication(paper, language, copy)));
  document.querySelector('#publication-empty').hidden = papers.length > 0;

  const count = document.querySelector('#publication-count');
  count.textContent = `${papers.length} ${papers.length === 1 ? 'publication' : 'publications'}`;
  count.hidden = papers.length === 0;
}

function drawFigure() {
  const canvas = document.querySelector('#research-figure');
  const context = canvas.getContext('2d');
  if (!context) return;
  const ink = getComputedStyle(canvas).getPropertyValue('--figure-ink').trim();
  context.clearRect(0, 0, canvas.width, canvas.height);

  const points = [];
  const turn = 2 * Math.PI;
  const tilt = 0.79;
  const rotation = -0.29;

  for (let ring = 0; ring < 144; ring += 1) {
    const u = turn * ring / 144;
    for (let band = 0; band < 34; band += 1) {
      const v = turn * band / 34;
      const tube = 65 + 17 * Math.cos(2 * u + 0.6);
      const radius = 218 + tube * Math.cos(v);
      const x = radius * Math.cos(u);
      const y = radius * Math.sin(u);
      const z = tube * Math.sin(v) + 52 * Math.sin(2 * u - 0.65);
      const vertical = y * Math.cos(tilt) - z * Math.sin(tilt);
      const depth = y * Math.sin(tilt) + z * Math.cos(tilt);
      points.push({
        x: x * Math.cos(rotation) - vertical * Math.sin(rotation),
        y: x * Math.sin(rotation) + vertical * Math.cos(rotation),
        depth,
      });
    }
  }

  points.sort((first, second) => first.depth - second.depth);
  for (const point of points) {
    const perspective = 1 + point.depth / 1900;
    const strength = Math.max(0, Math.min(1, (point.depth + 265) / 530));
    context.fillStyle = `rgba(${ink}, ${0.19 + strength * 0.62})`;
    context.beginPath();
    context.arc(450 + point.x * perspective * 1.18, 336 + point.y * perspective * 1.18,
      0.8 + strength * 1.25, 0, turn);
    context.fill();
  }
}

function applyLanguage(language) {
  const copy = messages[language];
  root.lang = language;
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = copy[node.dataset.i18n]; });
  document.querySelector('#navigation').setAttribute('aria-label', copy.navigation);
  document.querySelector('#language-options').setAttribute('aria-label', copy.language);
  themeButton.setAttribute('aria-label', copy.darkTheme);
  themeButton.title = copy.darkTheme;
  languageButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  const profile = window.portfolio ?? {};
  renderProfile(profile, language, copy);
  renderPublications(profile.publications ?? [], language, copy);
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
  drawFigure();
}

const savedLanguage = readPreference('portfolio-language');
const browserLanguage = navigator.language.toLowerCase().split('-')[0];
applyLanguage(savedLanguage === 'fr' || savedLanguage === 'en' ? savedLanguage : (browserLanguage === 'en' ? 'en' : 'fr'));
languageButtons.forEach(button => button.addEventListener('click', () => {
  const language = button.dataset.language;
  savePreference('portfolio-language', language);
  if (language !== root.lang) applyLanguage(language);
}));

let chosenTheme = readPreference('portfolio-theme');
applyTheme(chosenTheme === 'light' || chosenTheme === 'dark' ? chosenTheme : (systemTheme.matches ? 'dark' : 'light'));
themeButton.addEventListener('click', () => {
  chosenTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  savePreference('portfolio-theme', chosenTheme);
  applyTheme(chosenTheme);
});
systemTheme.addEventListener('change', event => {
  if (chosenTheme !== 'light' && chosenTheme !== 'dark') applyTheme(event.matches ? 'dark' : 'light');
});
document.querySelector('#preferences').hidden = false;

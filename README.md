# Portfolio — Chloé Hintegni

**Site en ligne : [mon-portfolio-hcg2.vercel.app](https://mon-portfolio-hcg2.vercel.app)**

Portfolio de Chloé Hintegni, développeuse full-stack React / Node.js basée à Porto-Novo (Bénin) : présentation, compétences, projets, parcours et formulaire de contact.

Le site est en **français et en anglais**, avec un **mode clair et un mode sombre**. Le CV téléchargeable est généré à partir des mêmes données que le site, ce qui le garde à jour avec le portfolio.

## Technologies

- [React 19](https://react.dev) et [Vite](https://vite.dev)
- [React-Bootstrap](https://react-bootstrap.github.io) pour la mise en page
- [EmailJS](https://www.emailjs.com) pour le formulaire de contact (sans backend)
- [lucide-react](https://lucide.dev) et [react-icons](https://react-icons.github.io/react-icons/) pour les icônes
- [Bun](https://bun.sh) comme gestionnaire de paquets, [Oxlint](https://oxc.rs) pour le lint

## Démarrer en local

Prérequis : [Bun](https://bun.sh).

```bash
bun install
cp .env.example .env    # puis renseigner les clés EmailJS (voir plus bas)
bun run dev             # http://localhost:5173
```

### Variables d'environnement

Le formulaire de contact a besoin de trois clés EmailJS, à mettre dans `.env` en local. `.env` n'est pas versionné. En production, le site est hébergé sur [Vercel](https://vercel.com) : les trois variables sont déclarées dans **Settings → Environment Variables** (type *Config*). Comme Vite les intègre au moment de la compilation, il faut redéployer après les avoir modifiées.

| Variable | Où la trouver sur EmailJS |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | Email Services |
| `VITE_EMAILJS_TEMPLATE_ID` | Email Templates |
| `VITE_EMAILJS_PUBLIC_KEY` | Account → API keys |

## Commandes

| Commande | Effet |
| --- | --- |
| `bun run dev` | serveur de développement |
| `bun run build` | compilation de production dans `dist/` |
| `bun run preview` | sert la version compilée en local |
| `bun run lint` | vérifie le code avec Oxlint |
| `bun run cv` | régénère le CV en PDF (FR et EN), voir plus bas |

## Modifier le contenu

Tout le contenu est centralisé dans `src/data/`. Les composants n'ont normalement pas besoin d'être modifiés.

| Fichier | Contenu |
| --- | --- |
| `content.js` | profil, compétences, projets, expériences, formation et infos du CV, **en français** |
| `content.en.js` | la même chose **en anglais** (même structure) |
| `ui.js` | textes d'interface : titres de sections, boutons, messages du formulaire |
| `skillIcons.js` | logo et couleur de chaque compétence (le nom doit être identique à celui de `content.js`) |

Une modification se fait **dans les deux fichiers de contenu**, sinon le site affiche des informations différentes selon la langue.

Pour un projet :

- `featured: true` le met en avant (grande carte en haut de la section) ;
- `academic: true` le regroupe avec les projets académiques sur une seule ligne dans le CV ;
- `demo` et `link` ajoutent les liens « Voir la démo » et « Voir le code sur GitHub » ;
- `summary` est la description courte utilisée dans le CV. `description` est celle du site.

## Le CV

`bun run cv` génère `public/files/CV_Chloe_Hintegni.pdf` (FR) et `CV_Chloe_Hintegni_EN.pdf` (EN) à partir de `src/data/content*.js`. Le bouton « Télécharger mon CV » propose la version de la langue affichée.

À lancer **après chaque modification du contenu**, puis commiter les PDF avec le reste :

```bash
bun run cv
```

- Le script utilise Chrome ou Chromium en mode headless. S'il ne le trouve pas : `CHROME_PATH=/chemin/vers/chrome bun run cv`.
- Le CV est prévu pour **une page A4**. Le script prévient s'il dépasse. Il faut alors raccourcir un texte, par exemple `cv.summary` (le résumé de profil du CV) ou le `summary` d'un projet.
- Les infos propres au CV (résumé, langues, qualités, centres d'intérêt) sont dans l'objet `cv` à la fin de `content.js` et `content.en.js`.
- La mise en page est dans `scripts/build-cv.mjs`.

## Structure

```
public/
  files/            CV en PDF (générés par `bun run cv`)
scripts/
  build-cv.mjs      génération du CV
src/
  components/       sections du site (Hero, About, Skills, Projects, Experience, Contact…)
  context/          langue (FR/EN) et thème (clair/sombre), mémorisés dans le navigateur
  data/             contenu du site (voir « Modifier le contenu »)
  hooks/            useContent (contenu dans la langue active), useReveal (apparition au scroll)
  App.css           styles des sections
  index.css         couleurs, typographie et styles de base
```

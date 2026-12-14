# Farhan Abid Ivan · Portfolio

Personal portfolio for **Farhan Abid Ivan**, Applied AI & Software Engineer.
Built with **React + Vite + Material UI + Framer Motion**, deployed to **GitHub Pages**.
English at `/`, German at `/de`.

## Getting started

```bash
npm install
npm run dev       # → http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Editing content

All copy lives in plain JS files, so you never need to touch the components:

| File | What it controls |
| --- | --- |
| `src/data/personal.js` | Name, title, tagline, contact, About text, GitHub user, languages, "last updated" |
| `src/data/experience.js` | Work timeline cards |
| `src/data/education.js` | Education cards |
| `src/data/thesisProjects.js` | Master's thesis + selected project write-ups |
| `src/data/activities.js` | Publications & certifications |
| `src/data/skills.js` | Sidebar skills (0–5 dots) |
| `src/data/de/*.js` | German translations of the files above (same order) |
| `src/i18n/ui.js` | Section titles, nav labels and other UI text (EN + DE) |
| `public/ivan.jpg` | Profile photo (square) |

## GitHub repo carousel

`src/hooks/useGithubRepos.js` loads public repos of `personal.githubUser` from the GitHub API,
sorted by most recently pushed, cached for 30 minutes, with a manual *Sync* button.
Forks, this site's repo and the profile-README repo are hidden.

Optional — to also list **private** repos (name/description only, no link): create a
fine-grained token with *Metadata: read*, add it as the repo secret `PRIVATE_REPOS_TOKEN`.
Locally, put `GITHUB_TOKEN=...` in `.env.local` and run `npm run sync:private`.

## Deployment

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

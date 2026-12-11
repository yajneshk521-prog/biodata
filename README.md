# Resume and Bio-data Website

A responsive, multi-page personal website built with HTML, CSS, and vanilla JavaScript.

## Pages

- `index.html` — profile and introduction
- `resume.html` — education, projects, and skills; use **Print or save as PDF** to export
- `biodata.html` — personal details and declaration
- `contact.html` — validated contact form that opens a prefilled email in the visitor's email app

The shared `style.css` provides responsive layouts, print styles, and light/dark themes. `script.js` handles theme preference, navigation state, skill bars, and contact form behavior.

## Personalize before publishing

Replace the sample name, contact details, education, and other example information throughout the HTML files. In `contact.html`, update the form's `data-recipient` address as well. The contact form relies on the visitor having an email app configured; it does not send or store messages on a server.

## Publish on GitHub Pages

1. Create a GitHub repository and push these website files to its `main` or `master` branch.
2. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
3. The included `.github/workflows/deploy-pages.yml` workflow deploys the static site after a push. Check the **Actions** tab for completion.
4. Open the published URL shown under **Settings → Pages** (typically `https://<username>.github.io/<repository>/`).

The workflow automates deployment, but the site is not publicly hosted until it has been pushed to a GitHub repository and Pages is enabled.

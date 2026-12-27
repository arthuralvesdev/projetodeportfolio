# Arthur Alves — Portfolio

A bilingual, static portfolio for Arthur Alves. The site uses plain HTML, CSS, and JavaScript with no build step or framework. It presents selected public, non-fork GitHub projects, engineering focus areas, workstation and homelab details, and direct contact links. English and Brazilian Portuguese are available from the language switch; the choice is saved in `localStorage`.

## Preview locally

From the repository root, start any static file server:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. The site uses relative asset paths, so it works from a repository subpath as well as from a domain root.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` publishes the repository on every push to `main` and can also be run manually. In repository settings, open **Pages** and select **GitHub Actions** as the build and deployment source. The site is available at `https://arthuralvesdev.github.io/projetodeportfolio/` after a successful deployment.

## Cloudflare Pages

Create a Cloudflare Pages project connected to this repository, set the production branch to `main`, and leave the build command empty. Set the build output directory to `.` (the repository root). The project is static and needs no environment variables.

## Editing content

- Update bilingual copy, public project records, career tracks, skills, setup cards, and contact endpoints in [`js/data.js`](js/data.js).
- Project area and language filters, plus the visible result count, are generated from the project records in that file.
- `experience.roles` is intentionally empty until Arthur adds specific company and date details.
- Keep asset references relative so deployments under `/projetodeportfolio/` continue to work.

## Version backup

The original cartographic portfolio is preserved on GitHub at branch [`backup/v1-cartographic`](https://github.com/arthuralvesdev/projetodeportfolio/tree/backup/v1-cartographic) and tag [`v1-backup`](https://github.com/arthuralvesdev/projetodeportfolio/tree/v1-backup).

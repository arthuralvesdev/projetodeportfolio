# Arthur Alves — Portfolio

A bilingual, static portfolio for Arthur Alves. The site uses plain HTML, CSS, and JavaScript, with no build step or framework. Project, experience, skills, setup, and contact content lives in [`js/data.js`](js/data.js).

## Preview locally

From the repository root, start any static file server:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. The site uses relative asset paths, so it works from a repository subpath as well as from a domain root.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` publishes the repository on every push to `main` and can also be run manually. In the repository settings, open **Pages** and select **GitHub Actions** as the build and deployment source. After the first successful run, the site is available at `https://arthuralvesdev.github.io/projetodeportfolio/`.

## Cloudflare Pages

Create a Cloudflare Pages project connected to this repository, set the production branch to `main`, and leave the build command empty. Set the build output directory to `.` (the repository root). The project is static and needs no environment variables. Cloudflare Pages can serve the same files on its generated address or a custom domain.

## Editing content

- Update bilingual copy, repository descriptions, skill groups, setup cards, or contact endpoints in `js/data.js`.
- Project pins are generated from the same project records used in the projects table.
- Keep links and asset references relative so deployments under `/projetodeportfolio/` continue to work.

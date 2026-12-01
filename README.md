# Wei Ye — Academic Website

Personal academic website for Wei Ye, Ph.D. Candidate in Economics at Fordham University.

**Live site:** https://weiyeecon.github.io/

## Update content

- `_pages/about.html`: biography, job market information, and recent activity.
- `_data/writing.yml`: the [Other Writing](https://weiyeecon.github.io/other-writing/) archive. Add an entry under `essays` with `title`, `url`, `added` (ISO date added to this site), `source`, and `topics`. Any topic can be filtered; the first topic determines alphabetical topic order. For a cover, place a PNG, JPEG, or WebP in `assets/img/` and set `cover` to its filename and `cover_alt` to a brief description. Entries without an image use the document illustration. Set the optional `url_zh` on the same entry to show a separate 中文版 link in the lower-right corner of the cover.
- `_data/research.yml`: paper titles, authors, publication status, abstract, and links. This is the content source for the homepage highlights and research pages.
- `_pages/research.html`: research page structure.
- `_pages/teaching.html`: teaching and student mentoring.
- `_pages/cv.html`: web CV; replace `assets/pdf/CV_academic.pdf` when updating the downloadable CV.
- `assets/img/headshot_compress.png`: professional portrait.
- `assets/img/fordham-*.svg`: official Fordham footer logos; see [source and placement notes](docs/fordham-logo.md).
- `assets/css/academic.css`: responsive visual design.
- `assets/js/academic.js`: accessible mobile navigation.
- `assets/js/theme.js`: light/dark appearance toggle; remembers the visitor's choice and restores it before the stylesheet loads.
- `analytics/`: private, self-hosted visitor statistics service and dashboard. See [setup instructions](analytics/README.md).

The custom statistics collector is disabled until `self_hosted_analytics_url` in `_config.yml` points to your own deployed server. No third-party analytics service is installed.

The public pages use standalone HTML with Jekyll Liquid data rendering. The `/publications/` address remains available for older links and points search engines to `/research/` as its canonical URL. Starter examples are excluded in `_config.yml`.

## Preview and checks

```sh
bundle install
npm ci
npm run lint:prettier
npm run lint:style-contract
JEKYLL_ENV=production bundle exec jekyll build
bundle exec jekyll serve
```

Preview at `http://localhost:4000/`. This user site serves at the domain root, so keep `baseurl` empty.

The existing `Deploy site` workflow builds changes on `main` and publishes the generated site to `gh-pages`. Configure GitHub Pages to serve from the `gh-pages` branch. The stylesheet purge configuration preserves the navigation classes and theme attribute changed by JavaScript.

The header's sun/moon button switches between the original light design and dark mode on every public page, including mobile. The default is light; the visitor's explicit choice is saved in browser storage. Print styles always use the light palette.

Content was updated from the October 2, 2026 academic CV. Scheduled visits and presentations are labeled as upcoming.

<div align="center">
  <img src="assets/img/icon.png" alt="Cite Nodes app icon" width="112" height="112">
  <h1>Cite Nodes</h1>
  <p><strong>Official website for Cite Nodes - a local-first citation manager and research workspace for Windows.</strong></p>
  <p>
    <a href="https://nekochan666.github.io/cite-nodes/"><strong>Live website</strong></a>
    &nbsp;&middot;&nbsp;
    <a href="https://nekochan666.github.io/cite-nodes/releases.html"><strong>Download</strong></a>
    &nbsp;&middot;&nbsp;
    <a href="https://github.com/Nekochan666/cite-updater/releases"><strong>GitHub Releases</strong></a>
    &nbsp;&middot;&nbsp;
    <a href="https://nekochan666.github.io/cite-nodes/terms.html"><strong>Early Access Licence</strong></a>
  </p>
  <p><strong>Static site</strong> &nbsp;&middot;&nbsp; <strong>Dark and light themes</strong> &nbsp;&middot;&nbsp; <strong>No trackers or external scripts</strong></p>
</div>

<img src="assets/img/screenshots/graph.jpg" alt="Cite Nodes citation graph screenshot" width="100%">

## About the site

This repository contains the complete static website for **Cite Nodes**, a
local-first citation manager and research workspace for Windows. It presents
the app, explains its features, lists release notes and checksums, and links
to the Windows installer.

The site is plain HTML, CSS, JavaScript, local fonts and local images. It has
no build step, no package manager dependencies, no CDN, no analytics, no
cookies and no third-party scripts. It is responsive and includes matching
dark and light themes and a themed 404 page.

## Pages

| Page | Purpose |
| --- | --- |
| [`index.html`](index.html) | Landing page: features, app tour, workflow, FAQ and download section |
| [`releases.html`](releases.html) | Latest download, install and checksum steps, and version history |
| [`terms.html`](terms.html) | Cite Nodes Early Access Licence (Version 1.0) |
| [`404.html`](404.html) | Themed not-found page for the `/cite-nodes/` project path |
| [`sitemap.xml`](sitemap.xml) | Search-engine sitemap |
| [`robots.txt`](robots.txt) | Search-engine hints |

## Dynamic release data

The website loads live release information from the public GitHub Releases
API for the separate releases repository `Nekochan666/cite-updater`:

```text
https://api.github.com/repos/Nekochan666/cite-updater/releases?per_page=30
```

Drafts are ignored and the remaining releases are sorted newest first. The
latest version, title, notes, highlights, date, size, checksum, download
links, asset names and the version history are rendered in the browser from
that response. Publishing a new release in `cite-updater` makes it appear on
the site without editing or redeploying this repository.

If GitHub is unreachable, the API is rate-limited, or JavaScript is disabled,
the site keeps showing the bundled snapshot in
`assets/js/releases-data.js` and the static HTML. The Releases page shows a
small status line indicating whether the live list or the bundled snapshot
is being displayed.

The API request is unauthenticated and only returns public release metadata.
It is made from the visitor's browser directly to `api.github.com`; no
cookies, tokens or visitor data are sent. No other third-party network
request is made at runtime.

For a new release to render cleanly, publish it with:

- Title: `Cite Nodes v<version> - <short title>`
- Description: the contents of `RELEASE_NOTES.md`, using `## Highlights`,
  `## Notes`, a `Platform: ...` line and a `SHA-256: ...` line
- Release assets named `Cite-Nodes-<version>-x64.exe`,
  `Cite-Nodes-<version>-x64.exe.blockmap`, `latest.yml` and
  `SHA256SUMS.txt`

## Preview locally

Open `index.html` directly, or serve this folder:

```powershell
python -m http.server 4173
```

Then visit `http://localhost:4173/`. Download buttons open the GitHub Release
URLs once the release is published. The 404 page uses
`<base href="/cite-nodes/">` to match the deployed project-site path, so on a
local root server its styling and links resolve under `/cite-nodes/`.

## Repository layout

```text
index.html                   Landing page
releases.html                Downloads, checksums and version history
terms.html                   Early Access Licence
404.html                     Themed not-found page
robots.txt, sitemap.xml      Search-engine files
.github/FUNDING.yml          GitHub Sponsor button configuration
assets/
  css/site.css               All styles, themes and responsive layout
  js/site-config.js          Repository owner/name, site URL and feedback URL
  js/releases-data.js        Bundled fallback release snapshot
  js/site.js                 Theme toggle, navigation, live GitHub Releases loading and rendering
  fonts/                     Self-hosted Inter woff2 files and their licence
  img/icon.png               App icon used in this README and the site
  img/screenshots/           App screenshots in the dark theme
  img/screenshots/light/     Matching screenshots in the light theme
MAINTENANCE.md               Detailed upload, release and deployment checklist
```

There is no `release/` folder here. Installer binaries, `.blockmap` files,
`latest.yml` and checksum files belong only in the GitHub Releases of
`Nekochan666/cite-updater`, never in this website repository.

## Publishing

The site is published with GitHub Pages from the `Nekochan666/cite-nodes`
repository at:

```text
https://nekochan666.github.io/cite-nodes/
```

Keep GitHub Pages configured to deploy from the `main` branch and the
repository root. When updating the public repository, upload the website files
only; do not upload the installer or other release assets. See
[`MAINTENANCE.md`](MAINTENANCE.md) for the full first-time and future release
checklists.

## Related repository

- [`Nekochan666/cite-updater`](https://github.com/Nekochan666/cite-updater) -
  public GitHub Releases, Windows installer downloads, update metadata and
  the Early Access Licence.

## Licence

Cite Nodes is proprietary Early Access software. The app source code is not
part of this repository. The site publishes the
[Cite Nodes Early Access Licence](terms.html): personal, academic, teaching
and non-commercial research use only, with commercial use, redistribution and
sharing activation codes prohibited.

Copyright (c) 2026 Tanay Bag & Rajesh Khatirkar. All rights reserved.


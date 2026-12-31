# Cite Nodes - marketing and download site

This folder is a complete, static website for **Cite Nodes**. It is separate from the
desktop app source and has no build step, no package manager dependencies, no external
CDN requests and no third-party scripts. Styles, fonts, icons, screenshots and scripts all
load from local files. Release history and the latest download details are fetched at
runtime from the public GitHub Releases API for `Nekochan666/cite-updater`, with the
bundled snapshot in `assets/js/releases-data.js` as fallback. It is published as a GitHub
Pages project site from the `Nekochan666/cite-nodes` repository at
`https://nekochan666.github.io/cite-nodes/`.

The project is split across two public GitHub repositories:

- **Website repository** `Nekochan666/cite-nodes` (this folder: `cite-nodes/`) holds only the small
  website files (HTML, CSS, JS, fonts, icons, screenshots and release metadata).
  GitHub Pages serves it at `https://nekochan666.github.io/cite-nodes/`.
- **Releases repository** `Nekochan666/cite-updater` (sibling folder: `../cite-updater/`)
  holds the release README and GitHub Release assets: the large installer, its
  `.blockmap`, `latest.yml`, `SHA256SUMS.txt` and `RELEASE_NOTES.md`. Local release staging
  stays in `../cite-updater/release/v0.1.0/`, never in this website folder. The site's
  download buttons use the direct Release URL
  `https://github.com/Nekochan666/cite-updater/releases/latest/download/<file>`
  so they work from the Pages site. The current installer is 179,544,360 bytes, which is
  above GitHub's 100 MB repository file limit and the 25 MB web-upload limit, so it must
  be a Release asset, not a committed repository file.

The site repository name (`cite-nodes`) and the releases repository name (`cite-updater`) are
configured separately in `assets/js/site-config.js`.

## Folder map

```
index.html                      Landing page: hero, features, tour, workflow, download, FAQ
releases.html                   Latest download, install and checksum steps, version history
terms.html                      Early Access Licence and Terms for the executable app
404.html                        Themed not-found page (base path /cite-nodes/)
.nojekyll                       Tells GitHub Pages to serve files as-is
.github/FUNDING.yml             GitHub Sponsor button funding configuration
robots.txt, sitemap.xml         Search-engine hints pointing at /cite-nodes/
favicon.ico
assets/
  css/site.css                  All styles, dark and light themes, responsive layout
  js/site-config.js             Releases repo owner/name, site URL and feedback form settings
  js/releases-data.js           Bundled offline fallback snapshot of the newest release and version history
  js/site.js                    Theme toggle, mobile menu, tour tabs, live GitHub Releases loading and rendering, copy
  fonts/                        Self-hosted Inter woff2 files and their OFL licence
  img/icon.png                  Cite Nodes app icon
  img/screenshots/*.jpg         App screenshots in the dark theme, 3200x2000 (default image source)
  img/screenshots/light/*.jpg   Matching 3200x2000 app screenshots in the app's Nord Light theme
```

There is no `release/` folder in this website repository. Installer, `.blockmap`,
`latest.yml`, `SHA256SUMS.txt` and `RELEASE_NOTES.md` stay in the app project or in
`../cite-updater/release/v<version>/` for attaching to the GitHub Release in the
`Nekochan666/cite-updater` repository. The website stores only the small static files,
plus a bundled fallback snapshot in `assets/js/releases-data.js` and the no-JavaScript
snapshot rendered in `releases.html` and `index.html`.

## Dynamic release history

When either page loads, `assets/js/site.js` requests:

```text
https://api.github.com/repos/Nekochan666/cite-updater/releases?per_page=30
```

It filters out drafts, sorts the remaining releases newest first, and renders:

- the latest release title, notes, highlights, date, size, checksum, download links and
  asset names on both `index.html` and `releases.html`;
- the full **Version history** list on `releases.html`, including direct download and
  GitHub release links for every published version.

Publishing a new release in `Nekochan666/cite-updater` makes it appear on the website
without editing the website repository, rebuilding or redeploying. If GitHub is
unreachable, the API is rate-limited, the repository is not public yet, or JavaScript is
disabled, the site keeps showing the bundled snapshot in `assets/js/releases-data.js`
and the static HTML. The Version history section shows a small status line saying whether
the live list or the bundled snapshot is being displayed.

For a new release to render well automatically, publish it with this structure:

- Release title: `Cite Nodes v<version> - <short title>`
- Release description: the `RELEASE_NOTES.md` contents, using `## Highlights` (bullet
  list), `## Notes` (paragraphs), a `Platform: ...` line and a `SHA-256: ` line with the
  64-character checksum. If the body omits the checksum, the page also tries the GitHub
  asset digest and `SHA256SUMS.txt` attached to the release.
- Assets with consistent names: `Cite-Nodes-<version>-x64.exe`,
  `Cite-Nodes-<version>-x64.exe.blockmap`, `latest.yml` and `SHA256SUMS.txt`.

The API request is unauthenticated and only returns public release metadata (no cookies,
tokens or visitor data are sent). GitHub allows 60 unauthenticated API requests per hour
per visitor IP; a visitor normally makes one request per page load. The request is made
only from the visitor's browser to `api.github.com`; no third-party scripts, fonts,
analytics or cookies are involved.

## Preview locally

Open `index.html` directly, or serve this folder:

```powershell
# from this folder, using any static server you already have
python -m http.server 4173
# then visit http://localhost:4173/
```

Download buttons always open the GitHub Release URL, so they only download the installer
after the release is published in `Nekochan666/cite-updater`. Check `releases.html` and a
missing URL such as `http://localhost:4173/does-not-exist` for the 404 page. The 404 page
uses `<base href="/cite-nodes/">` to match the deployed project-site path, so on a local
root server its styling and links resolve under `/cite-nodes/` rather than `/`.

Each app screenshot in `index.html` has a dark `src` and a `data-src-light` pointing at
`assets/img/screenshots/light/`. `assets/js/site.js` swaps the `src` when the visitor
switches between the dark and light themes, so the app previews match the selected theme
(the light variants show the app's default light theme, Nord Light).

All 12 screenshots are full-window captures at 3200x2000 (a 1600x1000 app window at 2x
scale) stored as JPEG at quality 95. They are shown at the frame's 16:10 aspect ratio
without cropping, so the same files stay sharp on high-DPI displays. The HTML `width` and
`height` attributes match the real 3200x2000 dimensions, and the frame only rounds the
outer corners.

## First-time manual upload (no git required)

### 1. Create the website Pages repository

1. On GitHub, create a new **public** repository named `cite-nodes` under the `Nekochan666`
   account. Do not add a README or `.gitignore` if GitHub offers them; the files here
   provide both.
2. Open the `Nekochan666/cite-nodes` repository and choose **Add file > Upload files**.
3. Drag in the **website files only** from this folder:
   - `index.html`, `releases.html`, `404.html`
   - `.nojekyll`, `.gitignore`, `robots.txt`, `sitemap.xml`, `favicon.ico`, `README.md`
   - the entire `assets` folder
4. Commit the upload to the `main` branch. Do not upload any installer, `.blockmap`,
   `release/` folder or other Release asset to the website repository; those belong to the
   GitHub Release in the `Nekochan666/cite-updater` repository. Uploading the 179 MB
   installer through the web interface will fail or be rejected by GitHub's file-size
   limit.
5. In the repository, open **Settings > Pages**. Under **Build and deployment**, choose
   **Deploy from a branch**, select `main` and the `/ (root)` folder, then save. In a few
   minutes the site is live at `https://nekochan666.github.io/cite-nodes/`.

If the GitHub web uploader does not accept the `.nojekyll` dotfile, use **Add file >
Create new file**, name it `.nojekyll` and commit it (a single blank line is enough).
GitHub Desktop or the `git` command line can also upload the folder; the only rule is to
keep the large release binaries out of the repository history.

### 2. Check the settings before publishing

Open `assets/js/site-config.js` and confirm:

```js
window.CITE_NODES_SITE = {
  owner: 'Nekochan666',
  repo: 'cite-updater',
  branch: 'main',
  siteUrl: 'https://nekochan666.github.io/cite-nodes/',
  appName: 'Cite Nodes',
  feedbackUrl: 'https://forms.gle/hnWmcHzHrvvT8xgP8'
};
```

`repo` is the **releases** repository (`cite-updater`), not the website repository
(`cite-nodes`). `assets/js/site.js` builds the GitHub Release download, release-tag,
Releases-page links and the live GitHub Releases API request
(`api.github.com/repos/<owner>/<repo>/releases`) from `owner`/`repo`. If either
repository is renamed, update `repo`/`siteUrl` here and update the few absolute URLs that
cannot be relative:

- `og:url`, `og:image` and canonical/social URLs in `index.html` and `releases.html`
- the static download and Releases links in `index.html` and `releases.html`
- `robots.txt` and `sitemap.xml`
- `<base href="/cite-nodes/">` in `404.html`

All normal navigation, scripts, styles, fonts and screenshots use relative paths and need
no changes.

### 3. Publish the installer from the cite-updater repository

The sibling folder `../cite-updater/` is prepared for manual upload. Follow its `README.md`.
In summary:

1. On GitHub, create a new **public** repository named `cite-updater` under the
   `Nekochan666` account.
2. Upload `README.md`, `LICENSE` and `.gitignore` from `../cite-updater/` to the repository
   root. Do not upload the installer or `.blockmap` to the repository files.
3. Open **Releases > Draft a new release**. Under **Choose a tag**, type `v0.1.0` and
   select **Create new tag on publish**.
4. Set the title to `Cite Nodes v0.1.0 - First Early Access build`.
5. Paste the contents of `../cite-updater/release/v0.1.0/RELEASE_NOTES.md`.
6. Attach all four files from `../cite-updater/release/v0.1.0/`:
   - `Cite-Nodes-0.1.0-x64.exe` (179,544,360 bytes)
   - `Cite-Nodes-0.1.0-x64.exe.blockmap`
   - `latest.yml`
   - `SHA256SUMS.txt`
7. Wait until every asset finishes uploading, then choose **Publish release**.
8. Open the release and copy the uploaded asset's SHA-256 digest shown by GitHub. It must
   match `91ff45ce57c75799dac8b213246c60d109e412266bd03a7ba62b3e44c6d6a110`.
9. Test the download button. It opens the direct GitHub Release URL:

   ```
   https://github.com/Nekochan666/cite-updater/releases/latest/download/Cite-Nodes-0.1.0-x64.exe
   ```

   The Releases page also links directly to tag `v0.1.0`.

GitHub Release assets can be up to 2 GB each, so the 179 MB installer fits. Keep the
same asset filenames from release to release; the site uses the installer's exact name.

### 4. Test the live site

1. Open `https://nekochan666.github.io/cite-nodes/` in dark and light themes and on a narrow
   mobile window.
2. Check the header, hero and footer download buttons, the Releases page and both
   checksum displays.
3. Confirm `https://nekochan666.github.io/cite-nodes/releases.html` shows the release notes
   and version history from GitHub Releases (the status line should say the live list
   loaded) and that its GitHub links point at
   `https://github.com/Nekochan666/cite-updater`.
4. Open a missing path such as `https://nekochan666.github.io/cite-nodes/does-not-exist` and
   confirm the themed 404 page loads with assets and links returning to `/cite-nodes/`.

## Publishing a new version later

The live site reads the published GitHub Releases list, so a new release appears on
`index.html` and `releases.html` as soon as it is published - no website edit or upload is
required. The minimum release steps are:

1. Build the installer in the app project (`npm run dist`) and copy `latest.yml`, the
   installer, its `.blockmap`, `SHA256SUMS.txt` and `RELEASE_NOTES.md` into
   `../cite-updater/release/v<version>/` (never into this website folder).
2. Compute the SHA-256 and update `SHA256SUMS.txt` and `RELEASE_NOTES.md`.
3. Update `../cite-updater/README.md` with the new version, size and checksums.
4. In `Nekochan666/cite-updater`, create a new GitHub Release with tag `v<version>`, a
   title like `Cite Nodes v<version> - <short title>`, and the `RELEASE_NOTES.md` body
   (with `## Highlights`, `## Notes`, `Platform:` and `SHA-256:` lines). Attach the
   installer, `.blockmap`, `latest.yml` and `SHA256SUMS.txt`, then publish. Publish it as
   the newest regular (non-prerelease) release: the in-app updater and the website's
   `/releases/latest/download/` links both resolve to GitHub's latest non-prerelease release.
5. Open the live Releases page and confirm the new version, checksum, notes and download
   links appear and that the status line says the live GitHub Releases list loaded.

Optional, for offline and no-JavaScript visitors: after publishing, mirror the new release
at the top of `assets/js/releases-data.js` and refresh the static fallback snapshot in
`releases.html` and `index.html`, then upload the updated website files to
`Nekochan666/cite-nodes`. This keeps the fallback current but is not what drives the live
history.

The site's "Download" buttons use `releases/latest/download/<file>` for the newest
non-prerelease release, or `releases/download/<tag>/<file>` for pre-releases and older
versions. All release links, checksums, notes, dates and history cards are rendered in
the browser from the live GitHub Releases API response, with `assets/js/releases-data.js`
as fallback. There is no build step.

## What the site deliberately does not do

- No analytics, cookies, fingerprinting, remote fonts or third-party scripts. The only
  runtime network request is the unauthenticated GitHub Releases API JSON request for
  release history and download metadata.
- No auto-update guarantee: the v0.1.0 installer is wired to the `cite-updater` GitHub
  Releases feed, but it uses a self-signed certificate that Windows does not trust by
  default, so automatic updates may fail publisher verification. The site tells visitors
  to download new versions from the Releases page if automatic update does not complete.
- No checkout or payment flow: Early Access licence requests are started from inside the app,
  matching the app itself.
- No draft legal pages: `terms.html` publishes the final Version 1.0 Early Access Licence
  (non-commercial use only, no redistribution, trial and licence-code terms). It mirrors the
  app's `LICENSE`, `build/license.txt` installer page and `cite-updater/LICENSE`.
- No references to the old product names or to third-party product names in copy.

## Contact points

- Feedback form: `https://forms.gle/hnWmcHzHrvvT8xgP8`
- Publisher: Tanay Bag & Rajesh Khatirkar

The feedback URL lives in `assets/js/site-config.js` and the HTML feedback links. Update
those and `../cite-updater/release/v0.1.0/RELEASE_NOTES.md` if it changes. The public pages
do not list a contact email address.

## Notes for this machine

Neither `git` nor `gh` is installed here, so neither local repository folder has been
committed, tagged or pushed. All publishing steps above are manual through the GitHub
website (or another machine with Git installed). The two prepared folders are:

- `cite-nodes/` - the website repository (`Nekochan666/cite-nodes`)
- `cite-updater/` - the releases repository (`Nekochan666/cite-updater`)

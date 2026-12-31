/*
 * Cite Nodes bundled release snapshot. Newest release first.
 *
 * The site fetches live release history from the public GitHub Releases API
 * for SITE.owner/SITE.repo (see site-config.js). This file is only the
 * fallback used when GitHub cannot be reached, when JavaScript is disabled,
 * or for search engines reading the static HTML snapshot. Keep the latest
 * entry here in sync so the offline copy stays useful.
 */
window.CITE_NODES_RELEASES = [
  {
    version: '0.1.0',
    tag: 'v0.1.0',
    date: '2026-12-31',
    title: 'First Early Access build',
    file: 'Cite-Nodes-0.1.0-x64.exe',
    blockmap: 'Cite-Nodes-0.1.0-x64.exe.blockmap',
    manifest: 'latest.yml',
    size: 179544360,
    sha256: '91ff45ce57c75799dac8b213246c60d109e412266bd03a7ba62b3e44c6d6a110',
    sha512: 'pTE8FPPYeRIhaldL7kzHI1Nj1BCLuYHHDQ6+8AK/bl5drrVfqBSJhjrJsX4UmuOnBVn+yNr+b0hQCC1ibipdFw==',
    platforms: ['Windows 10/11 x64'],
    highlights: [
      'Local-first library with PDF, Word, Markdown, text, HTML, ODT and EPUB import',
      'In-app PDF reader with highlights, per-highlight notes and undo',
      'Markdown notes with wikilinks, KaTeX maths, mhchem chemistry and live citation blocks',
      'Infinite mindmap canvas and a force-directed citation graph',
      'Graph islands for shared paper keywords and your own tags, with a collapsible right-side cluster dock and optional Title, Author and Abstract clustering',
      'External citations for an isolated cluster as well as a single reference, with curved anchor links and dashed links between citations sharing authors, titles, abstracts and journals.',
      'Larger, roomier citation nodes on adaptive rings, with keyword filtering that narrows the citations of a focused cluster or reference by year, title, authors, journal, abstract or DOI',
      'CSL citation engine with 19 bundled styles and BibTeX, RIS, CSL-JSON, DOCX and ODT export',
      'Native Cite Nodes ribbon in Windows desktop Word, installed on first launch when Word is present',
      'Local research assistant with on-device chat and search-embedding models downloaded together',
      'Full-text search, smart filters, collections, tags and multi-library support',
      'Paper keywords from PDFs and DOI metadata kept separate from your own tags and shown in a different colour',
      'Heatmap with metric lenses, daily reading-goal overlay, event markers and a summary strip',
      'Theme-aware Reading rhythm by weekday chart, fixed day-detail height and a weekday grid that stays aligned when you pick any date',
      'Better Heatmap day details and a local digest you can copy or export as Markdown',
      'Activity insights and timed active-recall challenges prepared on your device',
      '15 themes, custom accent colours and a resizable, hideable workspace',
      'Device-bound 15-day trial with offline licence activation',
      'Published Early Access Licence shown by the installer, with non-commercial use only, no redistribution and device-bound licence-code terms',
      'Clear paused screens for the research assistant, Challenges, Graph, Journal search, Mindmaps, Canvas and the Attach copy paper download button after the trial ends or a licence expires'
    ],
    notes:
      'The first public Early Access build for Windows 10/11 x64, updated with a graph refresh: shared paper keywords and your own tags form theme-coloured islands, a collapsible right-side dock lists islands and clusters by Title, Author or Abstract, and references are spaced apart with gentle motion, curved links and highway highlights. Selecting an island shows external citations for every reference in it, with curved anchor links and dashed cyan links between citations that share authors, title terms, abstract terms or a journal. A layout regression that could collapse freshly tagged nodes together on returning to the Graph has been fixed. The installer now displays the Cite Nodes Early Access Licence (Version 1.0, effective 31 December 2026) and requires acceptance before installing; the licence permits personal, academic, teaching and non-commercial research use only, prohibits commercial use, copying, redistribution and sharing activation codes, and ties continued access to the device-bound licence-code system after the 15-day trial. The same terms are included as LICENSE.txt in the installed folder and linked from Settings > About as Early Access Terms. Citation nodes are larger and spread across adaptive rings, typing in the graph search with a reference or cluster in focus narrows its citation cloud by keyword while keeping the cluster selected, and the Add to library action in citation details now works as a single dropdown that files the work directly into a chosen collection. Paper keywords are read from the PDF, enriched from OpenAlex with Crossref subject labels as a fallback, and derived from the title and abstract when none are authored; they appear as read-only default keyword chips separate from your own editable tags in a different colour. The redesigned Heatmap adds metric lenses, a daily reading-goal overlay, event markers, a summary strip, richer day details, a local digest with Markdown export and a theme-aware Reading rhythm by weekday chart. Its layout keeps both columns and Activity insights aligned for every selected date, with a steady Day details height and a weekday grid that fits the panel without shifting or clipping. Early Access pausing now covers the Graph tab, Journal search, Mindmaps, Canvas and the Attach copy paper download button alongside the research assistant and Challenges; after the 15-day trial ends or a licence expires those features show a paused screen or disabled control with a route to Settings > Early Access while the library, notes, PDFs, calendar, heatmap, Word tools, metadata lookup and library search stay available. The installer, app executables, bundled DLLs, native addons and Word template VBA project are signed with a self-signed certificate (publisher: Tanay Bag & Rajesh Khatirkar), not a publicly trusted one, so Windows may still show an "Unknown publisher" prompt. Automatic updates check the GitHub Releases feed, but a downloaded update may fail publisher verification because Windows does not trust the self-signed certificate by default. New versions are always listed on the Releases page.'
  }
];

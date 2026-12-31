/*
 * Cite Nodes website behaviour. No dependencies, no trackers, no cookies.
 * Everything here is progressive enhancement over static HTML.
 */
(function () {
  'use strict';

  var THEME_KEY = 'cite-nodes-theme';
  var root = document.documentElement;

  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function $all(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  /* ---------- Theme toggle ---------- */

  var themeMeta = $('meta[name="theme-color"]');
  var screenshotImages = $all('img[data-src-light]');

  function syncScreenshots(theme) {
    screenshotImages.forEach(function (img) {
      var darkSrc = img.getAttribute('data-src-dark');
      if (!darkSrc) {
        darkSrc = img.getAttribute('src') || '';
        img.setAttribute('data-src-dark', darkSrc);
      }
      var next = theme === 'light' ? img.getAttribute('data-src-light') : darkSrc;
      if (next && img.getAttribute('src') !== next) {
        img.setAttribute('src', next);
      }
    });
  }

  function syncThemeControls() {
    var dark = root.getAttribute('data-theme') !== 'light';
    var label = dark ? 'Switch to light theme' : 'Switch to dark theme';
    $all('[data-theme-toggle]').forEach(function (button) {
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
    });
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#0d0e1c' : '#f5f8fd');
    syncScreenshots(dark ? 'dark' : 'light');
  }

  function setTheme(theme, persist) {
    var next = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        /* Storage can be blocked; the toggle still works for this page. */
      }
    }
    syncThemeControls();
  }

  syncThemeControls();

  $all('[data-theme-toggle]').forEach(function (button) {
    button.addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light', true);
    });
  });

  if (window.matchMedia) {
    var colorSchemeQuery = window.matchMedia('(prefers-color-scheme: light)');
    var onColorSchemeChange = function (event) {
      var stored = null;
      try {
        stored = localStorage.getItem(THEME_KEY);
      } catch (error) {
        stored = null;
      }
      if (stored !== 'light' && stored !== 'dark') {
        setTheme(event.matches ? 'light' : 'dark', false);
      }
    };
    if (colorSchemeQuery.addEventListener) {
      colorSchemeQuery.addEventListener('change', onColorSchemeChange);
    } else if (colorSchemeQuery.addListener) {
      colorSchemeQuery.addListener(onColorSchemeChange);
    }
  }

  /* ---------- Mobile navigation ---------- */

  var nav = $('#site-nav');
  var navToggle = $('[data-nav-toggle]');

  if (nav && navToggle) {
    var setNavOpen = function (open) {
      nav.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    navToggle.addEventListener('click', function () {
      setNavOpen(!nav.classList.contains('is-open'));
    });

    $all('a', nav).forEach(function (link) {
      link.addEventListener('click', function () {
        setNavOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setNavOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      setNavOpen(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setNavOpen(false);
    });
  }

  /* ---------- Header shadow ---------- */

  var header = $('.site-header');
  var syncHeader = function () {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  /* ---------- Site and release data ---------- */

  var SITE = Object.assign(
    {
      owner: 'Nekochan666',
      repo: 'cite-updater',
      branch: 'main',
      siteUrl: '',
      appName: 'Cite Nodes',
      contactEmail: '',
      feedbackUrl: ''
    },
    window.CITE_NODES_SITE || {}
  );

  var STATIC_RELEASES = Array.isArray(window.CITE_NODES_RELEASES)
    ? window.CITE_NODES_RELEASES.filter(Boolean).slice()
    : [];
  var RELEASES = STATIC_RELEASES.slice();

  function repoUrl() {
    return (
      'https://github.com/' + encodeURIComponent(SITE.owner) + '/' + encodeURIComponent(SITE.repo)
    );
  }

  function releasesApiUrl() {
    return (
      'https://api.github.com/repos/' +
      encodeURIComponent(SITE.owner) +
      '/' +
      encodeURIComponent(SITE.repo) +
      '/releases?per_page=30'
    );
  }

  function releaseTag(release) {
    return release.tag || 'v' + release.version;
  }

  function releasePageUrl(release) {
    return repoUrl() + '/releases/tag/' + encodeURIComponent(releaseTag(release));
  }

  function releasesPageUrl() {
    return repoUrl() + '/releases';
  }

  function downloadUrl(release) {
    var file = encodeURIComponent(release.file || '');
    if (!file) return releasesPageUrl();
    if (release === RELEASES[0] && !release.prerelease) {
      return repoUrl() + '/releases/latest/download/' + file;
    }
    return repoUrl() + '/releases/download/' + encodeURIComponent(releaseTag(release)) + '/' + file;
  }

  function formatDate(iso) {
    var date = new Date(String(iso || '') + 'T00:00:00Z');
    if (isNaN(date.getTime())) return String(iso || '');
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    });
  }

  function formatBytes(bytes) {
    var value = Number(bytes) || 0;
    if (value <= 0) return '';
    if (value >= 1048576) return Math.round(value / 1048576) + ' MB';
    if (value >= 1024) return Math.round(value / 1024) + ' KB';
    return value + ' bytes';
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      return (
        {
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        }[character] || character
      );
    });
  }

  function setText(selector, value) {
    $all(selector).forEach(function (element) {
      element.textContent = value;
    });
  }

  function checkIconHtml() {
    return (
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<path d="m5 12.5 4.2 4.2L19 6.9"/></svg>'
    );
  }

  function stripInlineMarkdown(value) {
    return String(value || '')
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/__([^_]+)__/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .trim();
  }

  function releaseTitleFromHeading(heading) {
    return stripInlineMarkdown(
      String(heading || '')
        .replace(/^Cite Nodes\s+v?[0-9A-Za-z.+-]+\s*[-:]\s*/i, '')
        .trim()
    );
  }

  function parseReleaseBody(body) {
    var result = {
      title: '',
      highlights: [],
      notes: '',
      sha256: '',
      size: 0,
      platform: '',
      file: ''
    };
    var text = String(body || '').replace(/\r\n?/g, '\n').trim();
    if (!text) return result;

    var lines = text.split('\n');
    var section = '';
    var sections = {};
    var titleLine = '';
    for (var i = 0; i < lines.length; i += 1) {
      var line = lines[i].trim();
      var h1 = line.match(/^#\s+(.+)$/);
      if (h1) {
        if (!titleLine) titleLine = h1[1].trim();
        section = '';
        continue;
      }
      var h2 = line.match(/^##\s+(.+)$/);
      if (h2) {
        section = h2[1].trim().toLowerCase();
        if (!sections[section]) sections[section] = [];
        continue;
      }
      if (section && sections[section]) sections[section].push(lines[i]);
    }

    var shaMatch = text.match(/\bSHA-?256\b[^a-fA-F0-9]{0,24}([a-fA-F0-9]{64})/);
    if (shaMatch) result.sha256 = shaMatch[1].toLowerCase();

    var platformMatch = text.match(/^\s*Platform\s*:\s*(.+)$/im);
    if (platformMatch) result.platform = stripInlineMarkdown(platformMatch[1]);

    var sizeMatch = text.match(/^\s*Size\s*:\s*([\d,]+)\s*bytes/im);
    if (!sizeMatch) sizeMatch = text.match(/\(([\d,]+)\s*bytes\)/i);
    if (sizeMatch) result.size = Number(sizeMatch[1].replace(/,/g, '')) || 0;

    var installerMatch = text.match(/^\s*Installer\s*:\s*`?([^`\s(]+)`?/im);
    if (installerMatch) result.file = installerMatch[1].trim();

    if (titleLine) {
      var parsedTitle = releaseTitleFromHeading(titleLine);
      if (parsedTitle) result.title = parsedTitle;
    }

    var highlightLines =
      sections.highlights || sections.whatsnew || sections["what's new"] || sections['what is new'] || [];
    for (var h = 0; h < highlightLines.length; h += 1) {
      var bullet = highlightLines[h].trim().match(/^[-*+]\s+(.+)$/);
      if (!bullet) continue;
      var item = stripInlineMarkdown(bullet[1]);
      if (item) result.highlights.push(item);
    }

    var noteLines = (sections.notes || sections['release notes'] || []).filter(function (line) {
      return !/^\s*(Platform|Installer|SHA-?256|Size)\s*:/i.test(line);
    });
    result.notes = noteLines
      .map(function (line) {
        return stripInlineMarkdown(line);
      })
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    return result;
  }

  function cleanReleaseName(name) {
    return releaseTitleFromHeading(name);
  }

  function findStaticRelease(tag, version) {
    for (var i = 0; i < STATIC_RELEASES.length; i += 1) {
      var item = STATIC_RELEASES[i];
      if (releaseTag(item) === tag || item.version === version) return item;
    }
    return null;
  }

  function releaseFromApi(item) {
    var tag = String(item && item.tag_name ? item.tag_name : '').trim();
    var version = tag.replace(/^v/i, '');
    var local = findStaticRelease(tag, version);
    var parsed = parseReleaseBody(item && item.body);
    var assets = item && Array.isArray(item.assets) ? item.assets : [];
    var exe = null;
    var blockmap = null;
    var manifest = null;
    var sums = null;

    for (var i = 0; i < assets.length; i += 1) {
      var asset = assets[i] || {};
      var name = String(asset.name || '');
      if (!name) continue;
      if (/\.exe$/i.test(name) && !exe) exe = asset;
      if (/\.blockmap$/i.test(name) && !blockmap) blockmap = asset;
      if (/^latest\.ya?ml$/i.test(name) && !manifest) manifest = asset;
      if (/^SHA256SUMS\.txt$/i.test(name) && !sums) sums = asset;
    }

    var digest = exe && typeof exe.digest === 'string' ? exe.digest : '';
    if (/^sha256:/i.test(digest)) digest = digest.slice(7);
    if (!/^[a-fA-F0-9]{64}$/.test(digest)) digest = '';
    var sha256 = digest ? digest.toLowerCase() : parsed.sha256 || (local && local.sha256) || '';

    var file = (exe && exe.name) || parsed.file || (local && local.file) || ('Cite-Nodes-' + version + '-x64.exe');
    var published = String((item && (item.published_at || item.created_at)) || '');
    var date = published.slice(0, 10);
    var title =
      cleanReleaseName(item && item.name) || parsed.title || (local && local.title) || ('Cite Nodes ' + tag);

    return {
      version: version || (local && local.version) || tag,
      tag: tag,
      date: date,
      title: title,
      file: file,
      blockmap: (blockmap && blockmap.name) || (local && local.blockmap) || (file + '.blockmap'),
      manifest: (manifest && manifest.name) || (local && local.manifest) || 'latest.yml',
      size: (exe && exe.size) || parsed.size || (local && local.size) || 0,
      sha256: sha256,
      sha512: (local && local.sha512) || '',
      platforms: parsed.platform ? [parsed.platform] : (local && local.platforms) || ['Windows 10/11 x64'],
      highlights: parsed.highlights.length ? parsed.highlights : (local && local.highlights) || [],
      notes: parsed.notes || (local && local.notes) || '',
      prerelease: Boolean(item && item.prerelease),
      htmlUrl: String((item && item.html_url) || ''),
      publishedAt: published,
      sumsUrl: sums && typeof sums.browser_download_url === 'string' ? sums.browser_download_url : ''
    };
  }

  function mergeApiReleases(payload) {
    var releases = [];
    var seen = {};
    (Array.isArray(payload) ? payload : []).forEach(function (item) {
      if (!item || item.draft) return;
      var tag = String(item.tag_name || '').trim();
      if (!tag || seen[tag]) return;
      seen[tag] = true;
      releases.push(releaseFromApi(item));
    });
    releases.sort(function (a, b) {
      return String(b.publishedAt || b.date).localeCompare(String(a.publishedAt || a.date));
    });
    return releases;
  }

  function parseSums(text, fileName) {
    var lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
    for (var i = 0; i < lines.length; i += 1) {
      var match = lines[i].match(/^([a-fA-F0-9]{64})\s+\*?(.+?)\s*$/);
      if (match && (!fileName || match[2] === fileName)) return match[1].toLowerCase();
    }
    return '';
  }

  function fetchWithTimeout(url, accept, asText) {
    if (typeof window.fetch !== 'function') return Promise.resolve(null);
    var controller = typeof window.AbortController === 'function' ? new window.AbortController() : null;
    var timer = controller
      ? window.setTimeout(function () {
          controller.abort();
        }, 8000)
      : 0;
    var options = { method: 'GET', cache: 'no-store' };
    if (accept) options.headers = { Accept: accept };
    if (controller) options.signal = controller.signal;

    return window
      .fetch(url, options)
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return asText ? response.text() : response.json();
      })
      .catch(function () {
        return null;
      })
      .then(function (value) {
        if (timer) window.clearTimeout(timer);
        return value;
      });
  }

  function setReleaseStatus(state) {
    $all('[data-release-status]').forEach(function (element) {
      if (state === 'live') {
        element.textContent = 'Version history is loaded live from GitHub Releases.';
      } else if (state === 'fallback') {
        element.textContent =
          'Showing the bundled release snapshot because live GitHub Releases could not be loaded.';
      }
    });
  }

  function enrichReleaseChecksums() {
    RELEASES.forEach(function (release) {
      if (release.sha256 || !release.sumsUrl) return;
      fetchWithTimeout(release.sumsUrl, 'text/plain', true).then(function (text) {
        if (!text) return;
        var hash = parseSums(text, release.file);
        if (!hash) return;
        release.sha256 = hash;
        hydrateSite();
        renderReleasesPage();
      });
    });
  }

  function loadLiveReleases() {
    fetchWithTimeout(releasesApiUrl(), 'application/vnd.github+json', false).then(function (payload) {
      var releases = mergeApiReleases(payload);
      if (!releases.length) {
        setReleaseStatus('fallback');
        return;
      }
      RELEASES = releases;
      hydrateSite();
      renderReleasesPage();
      setReleaseStatus('live');
      enrichReleaseChecksums();
    });
  }

  function hydrateSite() {
    var latest = RELEASES[0];
    var year = String(new Date().getFullYear());

    $all('[data-year]').forEach(function (element) {
      element.textContent = year;
    });

    if (!latest) return;

    $all('[data-download-latest]').forEach(function (element) {
      element.setAttribute('href', downloadUrl(latest));
      element.setAttribute('data-release', releaseTag(latest));
    });

    $all('[data-latest-link]').forEach(function (element) {
      element.setAttribute('href', releasePageUrl(latest));
    });

    $all('[data-releases-link]').forEach(function (element) {
      element.setAttribute('href', releasesPageUrl());
    });

    setText('[data-latest-version]', 'v' + latest.version);
    setText('[data-latest-version-plain]', latest.version);
    setText('[data-latest-title]', latest.title || '');
    setText('[data-latest-notes]', latest.notes || '');
    setText('[data-latest-date]', formatDate(latest.date));
    setText('[data-latest-size]', formatBytes(latest.size));
    setText('[data-latest-file]', latest.file || '');
    setText('[data-latest-blockmap]', latest.blockmap || '');
    setText('[data-latest-manifest]', latest.manifest || 'latest.yml');
    setText('[data-latest-sha256]', latest.sha256 || 'See GitHub Release');
    setText('[data-latest-platform]', (latest.platforms || []).join(', '));
    $all('[data-latest-date-attr]').forEach(function (element) {
      element.setAttribute('datetime', latest.date || '');
    });

    var installCommand = latest.file
      ? 'Get-FileHash .\\' + latest.file + ' -Algorithm SHA256'
      : '';
    $all('[data-install-command]').forEach(function (element) {
      element.textContent = installCommand;
    });
    $all('[data-copy-command]').forEach(function (element) {
      if (installCommand) element.setAttribute('data-copy-text', installCommand);
    });
    var certutilCommand = latest.file ? 'certutil -hashfile ' + latest.file + ' SHA256' : '';
    $all('[data-certutil-command]').forEach(function (element) {
      element.textContent = certutilCommand;
    });
  }

  function renderReleasesPage() {
    var latestHighlights = $('#latest-highlights');
    var history = $('#release-history');
    if (!latestHighlights && !history) return;

    var latest = RELEASES[0];

    if (latestHighlights) {
      if (!latest) {
        latestHighlights.innerHTML = '';
      } else {
        latestHighlights.innerHTML = (latest.highlights || [])
          .map(function (item) {
            return '<li>' + checkIconHtml() + '<span>' + escapeHtml(item) + '</span></li>';
          })
          .join('');
      }
    }

    if (history) {
      if (!RELEASES.length) {
        history.innerHTML =
          '<p class="release-empty">No releases are listed yet. ' +
          '<a href="' +
          escapeHtml(releasesPageUrl()) +
          '">Check GitHub Releases</a>.</p>';
        return;
      }

      history.innerHTML = RELEASES.map(function (release, index) {
        var tag = releaseTag(release);
        var badgeParts = [];
        if (index === 0) badgeParts.push('<span class="pill pill-latest">Latest</span>');
        if (release.prerelease) badgeParts.push('<span class="pill">Pre-release</span>');
        var badge = badgeParts.length ? ' ' + badgeParts.join(' ') : '';
        var fileLine = release.file
          ? '<div class="release-item-file">' +
            escapeHtml(release.file) +
            (release.size ? ' <span aria-hidden="true">&middot;</span> ' + escapeHtml(formatBytes(release.size)) : '') +
            '</div>'
          : '';
        var notesLine = release.notes ? '<p>' + escapeHtml(release.notes) + '</p>' : '';
        return (
          '<article class="release-item" aria-label="Cite Nodes ' +
          escapeHtml(release.version) +
          '">' +
          '<div class="release-item-side">' +
          '<span class="release-version">' +
          escapeHtml(tag) +
          '</span>' +
          '<time class="release-date" datetime="' +
          escapeHtml(release.date || '') +
          '">' +
          escapeHtml(formatDate(release.date)) +
          '</time>' +
          badge +
          '</div>' +
          '<div class="release-item-body">' +
          '<h3>' +
          escapeHtml(release.title || 'Cite Nodes ' + release.version) +
          '</h3>' +
          notesLine +
          fileLine +
          '</div>' +
          '<div class="release-item-actions">' +
          (release.file
            ? '<a class="btn btn-primary btn-sm" href="' +
              escapeHtml(downloadUrl(release)) +
              '" rel="noopener">Download</a>'
            : '') +
          '<a class="btn btn-ghost btn-sm" href="' +
          escapeHtml(releasePageUrl(release)) +
          '" rel="noopener noreferrer" target="_blank">GitHub release</a>' +
          '</div>' +
          '</article>'
        );
      }).join('');
    }
  }

  /* ---------- Copy to clipboard ---------- */

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function setIconHidden(icon, hidden) {
    if (!icon) return;
    if (hidden) icon.setAttribute('hidden', '');
    else icon.removeAttribute('hidden');
  }

  function showCopyFeedback(button, ok) {
    var label = $('.copy-label', button);
    var copyIcon = $('.copy-icon-copy', button);
    var checkIcon = $('.copy-icon-check', button);

    if (label && !button.dataset.originalLabel) {
      button.dataset.originalLabel = label.textContent;
    }
    if (label) label.textContent = ok ? 'Copied' : 'Press Ctrl+C';
    setIconHidden(copyIcon, ok);
    setIconHidden(checkIcon, !ok);
    button.classList.toggle('is-copied', ok);

    var status = $('#copy-status');
    if (status) {
      status.textContent = ok
        ? 'Copied to clipboard.'
        : 'Could not copy automatically. Select the text and copy it manually.';
    }

    window.clearTimeout(Number(button.dataset.copyTimer || 0));
    button.dataset.copyTimer = String(
      window.setTimeout(function () {
        if (label && button.dataset.originalLabel) {
          label.textContent = button.dataset.originalLabel;
        }
        setIconHidden(copyIcon, false);
        setIconHidden(checkIcon, true);
        button.classList.remove('is-copied');
      }, 1900)
    );
  }

  function initCopyButtons() {
    $all('[data-copy], [data-copy-text]').forEach(function (button) {
      button.addEventListener('click', function () {
        var targetSelector = button.getAttribute('data-copy');
        var target = targetSelector ? $(targetSelector) : null;
        var text = (target ? target.textContent : button.getAttribute('data-copy-text') || '').trim();
        if (!text) return;

        var done = function (ok) {
          showCopyFeedback(button, ok);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            function () {
              done(true);
            },
            function () {
              done(legacyCopy(text));
            }
          );
        } else {
          done(legacyCopy(text));
        }
      });
    });
  }

  /* ---------- Tour tabs ---------- */

  function initTours() {
    $all('[data-tour]').forEach(function (tour) {
      var tabs = $all('[role="tab"]', tour);
      if (!tabs.length) return;
      var panels = tabs.map(function (tab) {
        return document.getElementById(tab.getAttribute('aria-controls'));
      });

      function activate(index, moveFocus) {
        var next = Math.max(0, Math.min(tabs.length - 1, index));
        tabs.forEach(function (tab, tabIndex) {
          var selected = tabIndex === next;
          tab.setAttribute('aria-selected', selected ? 'true' : 'false');
          tab.tabIndex = selected ? 0 : -1;
          if (panels[tabIndex]) panels[tabIndex].hidden = !selected;
        });
        if (moveFocus) tabs[next].focus();
      }

      tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () {
          activate(index, false);
        });
        tab.addEventListener('keydown', function (event) {
          var target = null;
          if (event.key === 'ArrowRight') target = (index + 1) % tabs.length;
          else if (event.key === 'ArrowLeft') target = (index - 1 + tabs.length) % tabs.length;
          else if (event.key === 'Home') target = 0;
          else if (event.key === 'End') target = tabs.length - 1;
          if (target !== null) {
            event.preventDefault();
            activate(target, true);
          }
        });
      });

      var initial = 0;
      tabs.forEach(function (tab, index) {
        if (tab.getAttribute('aria-selected') === 'true') initial = index;
      });
      activate(initial, false);
    });
  }

  /* ---------- Go ---------- */

  hydrateSite();
  renderReleasesPage();
  loadLiveReleases();
  initCopyButtons();
  initTours();
})();

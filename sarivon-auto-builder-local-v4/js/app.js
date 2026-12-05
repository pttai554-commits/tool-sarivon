/* Sarivon Auto Builder v4 — local, no server. Saved shops in localStorage. */
(function () {
  'use strict';
  var D = window.SARIVON_DATA;
  var $ = function (id) { return document.getElementById(id); };

  var state = {
    shop: { name: '', domain: '', address: '' },
    topic: 'Dresses',
    tone: 'burgundy',
    page: 'home',
    zipDownloaded: false,
    failedPhotos: []
  };

  function domainSlug(domain) {
    return String(domain || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'my-shop';
  }
  function zipName() { return domainSlug(state.shop.domain) + '-sarivon-theme.zip'; }
  function email() { return 'support@' + state.shop.domain.trim().toLowerCase(); }
  function validShop() {
    return state.shop.name.trim().length >= 2 && /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(state.shop.domain.trim());
  }
  function tone() { return D.TONES.find(function (t) { return t.id === state.tone; }) || D.TONES[0]; }
  function topic() { return D.TOPICS[state.topic]; }

  /* ONE theme CSS string — used identically in Preview and in every exported ZIP page (past bug: Preview/ZIP CSS drifted). */
  function themeCSS(t) {
    return ':root{--primary:' + t.primary + ';--secondary:' + t.secondary + ';--accent:' + t.accent + ';--bg:' + t.bg + ';--text:' + t.text + '}'
      + '*{box-sizing:border-box}body{margin:0;font-family:"Nunito Sans",system-ui,sans-serif;background:var(--bg);color:var(--text)}'
      + 'a{color:var(--primary)}header.site{max-width:1400px;margin:0 auto;padding:18px 20px;display:flex;gap:16px;align-items:center;flex-wrap:wrap}'
      + 'header.site b{font-size:24px}header.site nav{margin-left:auto;display:flex;gap:14px;flex-wrap:wrap}'
      + 'main{max-width:1400px;width:100%;margin:0 auto;padding:20px}'
      + '.hero{background:var(--primary);color:#fff;border-radius:16px;padding:44px 28px;text-align:center}'
      + '.hero h1{margin:0 0 10px;font-size:38px}.hero p{margin:0;font-size:18px}'
      + '.section{margin:36px 0}.section h2{font-size:26px;margin:0 0 10px}'
      + '.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px}'
      + '.card{background:#fff;border:1px solid #E5D5C3;border-radius:14px;padding:16px}'
      + '.card b{display:block;font-size:17px}.card .price{color:var(--primary);font-weight:800;margin-top:8px}'
      + '.photo{border-radius:14px;overflow:hidden;background:var(--muted,#EAD9C2)}'
      + '.photo img{width:100%;height:100%;object-fit:cover;display:block}'
      + '.placeholder{display:flex;align-items:center;justify-content:center;background:var(--primary);color:#fff;min-height:220px;text-align:center;padding:20px;font-weight:700}'
      + '.policy{background:#fff;border:1px solid #E5D5C3;border-radius:14px;padding:24px}.policy h2{margin-top:28px}'
      + '.contact{background:var(--primary);color:#fff;border-radius:14px;padding:20px}'
      + 'footer.site{max-width:1400px;margin:0 auto;padding:24px 20px;color:#6b5a4a;font-size:14px}';
  }

  function photoHTML(ph, photoMap) {
    /* photoMap (ZIP build): id -> 'images/x.jpg' or null. Preview: null map = remote URL. */
    var src = photoMap && photoMap[ph.id] ? photoMap[ph.id] : ph.url;
    if (photoMap && photoMap[ph.id] === null) {
      return '<div class="placeholder">Photo unavailable — flat-colour placeholder</div>';
    }
    return '<div class="photo"><img src="' + src + '" alt="' + D.esc(ph.alt) + '" onerror="this.style.display=\'none\';this.parentElement.innerHTML=\'<div class=&quot;placeholder&quot;>Photo unavailable — flat-colour placeholder</div>\'"></div>';
  }

  function navHTML(shopName, rel) {
    var links = D.PAGES.filter(function (p) { return p.slug !== 'home'; }).slice(0, 5)
      .map(function (p) { return '<a href="' + rel + 'pages/' + p.file + '">' + p.title + '</a>'; }).join('');
    return '<header class="site"><b>' + D.esc(shopName) + '</b><nav><a href="' + rel + 'index.html">Home</a>' + links + '</nav></header>';
  }
  function contactHTML(shop) {
    return '<div class="contact"><strong>Contact us</strong><br>Company: ' + D.esc(shop.name) + '<br>Email: ' + D.esc(email()) + '<br>Address: ' + D.esc(shop.address || '[address]') + '<br>Support: Monday – Saturday, 8:00 AM – 7:00 PM (EST)<br>Shipping: flat $6.99 &nbsp;·&nbsp; Returns: 30 days</div>';
  }
  function footerHTML(shop) {
    return '<footer class="site">' + D.esc(shop.name) + ' · ' + D.esc(email()) + ' · Monday – Saturday, 8:00 AM – 7:00 PM (EST) · Shipping $6.99 · 30-day returns</footer>';
  }

  function homeBody(shop, photoMap) {
    var t = topic(), ph = D.PHOTOS;
    var cards = t.collection.map(function (c) {
      return '<div class="card"><b>' + D.esc(c.name) + '</b><p>' + D.esc(c.detail) + '</p><div class="price">' + D.esc(c.price) + '</div></div>';
    }).join('');
    return '<div class="hero"><h1>' + D.esc(t.hero) + '</h1><p>' + D.esc(t.tagline) + ' ' + D.esc(t.intro) + '</p></div>'
      + '<div class="section">' + photoHTML(ph[0], photoMap) + '</div>'
      + '<div class="section"><h2>Shop by Category</h2><p>' + D.esc(t.label) + ' — ' + D.esc(t.intro) + '</p><div class="cards">' + cards + '</div></div>'
      + '<div class="section"><h2>The Collection, Up Close</h2><p>Look closely: the stitching, the fabric, the finish. ' + D.esc(t.materials) + '</p><div class="cards">'
      + '<div class="card"><b>Materials</b><p>' + D.esc(t.materials) + '</p></div>'
      + '<div class="card"><b>Sizes</b><p>' + D.esc(t.sizes) + '</p></div>'
      + '<div class="card"><b>Care</b><p>' + D.esc(t.care) + '</p></div></div>'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px">' + photoHTML(ph[2], photoMap) + photoHTML(ph[3], photoMap) + '</div></div>'
      + '<div class="section"><h2>Our Story</h2><p>' + D.esc(shop.name) + ' started with a simple idea: beautiful ' + D.esc(t.label.toLowerCase()) + ' should be easy to buy, easy to wear and easy to love.</p></div>'
      + '<div class="section">' + photoHTML(ph[1], photoMap) + '</div>'
      + '<div class="section"><h2>How It Works</h2><p>1. Choose your style &nbsp;·&nbsp; 2. Pick your size &nbsp;·&nbsp; 3. We ship it — flat $6.99, 30-day returns.</p></div>'
      + '<div class="section">' + contactHTML(shop) + '</div>';
  }

  function pageHTML(shop, slug, photoMap, rel) {
    var t = tone(), page = D.PAGES.find(function (p) { return p.slug === slug; }) || D.PAGES[0];
    var body = slug === 'home'
      ? homeBody(shop, photoMap)
      : '<div class="policy"><h1>' + D.esc(page.title) + '</h1>' + D.policyBody(state.topic, slug, shop) + '</div><div class="section">' + contactHTML(shop) + '</div>';
    return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
      + '<title>' + D.esc(page.title) + ' — ' + D.esc(shop.name) + '</title>'
      + '<style>' + themeCSS(t) + '</style></head><body>'
      + navHTML(shop.name, rel || '') + '<main>' + body + '</main>' + footerHTML(shop) + '</body></html>';
  }

  /* ---------- Preview ---------- */
  function renderAll() {
    var shop = state.shop;
    $('shopName').value = shop.name; $('domain').value = shop.domain; $('address').value = shop.address || '';
    $('emailPreview').textContent = shop.domain ? email() : 'support@[domain]';
    $('zipFilename').textContent = validShop() ? zipName() : '…-sarivon-theme.zip (enter shop name + domain above)';
    var ok = validShop();
    ['dlZipTop', 'dlZipMain'].forEach(function (id) { $(id).disabled = !ok; });
    $('dlHint').textContent = ok ? 'Ready — no need to save the shop first.' : 'Enter a shop name and a domain (e.g. kavressa.com) to enable the ZIP download.';
    $('step1').classList.toggle('done', ok);
    $('step1').classList.toggle('active', !ok);
    $('step2').classList.toggle('active', ok && !state.zipDownloaded);
    $('step3').classList.toggle('active', state.zipDownloaded);
    $('step3').classList.toggle('done', state.zipDownloaded);
    // topic chips
    document.querySelectorAll('[data-topic]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.topic === state.topic)); });
    document.querySelectorAll('[data-tone]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.tone === state.tone)); });
    // tabs — 15 pages, CSS flex-wrap (no horizontal scroll)
    var tabs = $('tabs'); tabs.innerHTML = '';
    D.PAGES.forEach(function (p, i) {
      var b = document.createElement('button');
      b.className = 'tab'; b.type = 'button'; b.textContent = (i + 1) + '. ' + p.title;
      b.setAttribute('aria-pressed', String(p.slug === state.page));
      b.onclick = function () { state.page = p.slug; renderAll(); };
      tabs.appendChild(b);
    });
    var page = D.PAGES.find(function (p) { return p.slug === state.page; });
    $('urlBar').textContent = 'https://' + (shop.domain.trim() || '[domain]') + page.path;
    var frame = $('previewFrame');
    frame.srcdoc = pageHTML({ name: shop.name || 'Our Store', domain: shop.domain || 'example.com', address: shop.address }, state.page, null, '');
    renderSaved();
  }

  function renderSaved() {
    var list = JSON.parse(localStorage.getItem('sarivon_v4_shops') || '[]');
    var box = $('savedList'); box.innerHTML = '';
    if (!list.length) { box.innerHTML = '<p class="muted">No saved shops yet. Saving is optional — you can download the ZIP without saving.</p>'; return; }
    list.forEach(function (s, idx) {
      var row = document.createElement('div'); row.className = 'saved-row';
      var b = document.createElement('b'); b.textContent = s.name + ' — ' + s.domain + ' (' + s.topic + ')';
      var dl = document.createElement('button'); dl.className = 'btn'; dl.type = 'button'; dl.textContent = 'Tải ZIP';
      dl.onclick = function () { state.shop = { name: s.name, domain: s.domain, address: s.address || '' }; state.topic = s.topic; state.tone = s.tone; renderAll(); downloadZip(); };
      var load = document.createElement('button'); load.className = 'btn ghost'; load.type = 'button'; load.textContent = 'Load';
      load.onclick = function () { state.shop = { name: s.name, domain: s.domain, address: s.address || '' }; state.topic = s.topic; state.tone = s.tone; renderAll(); };
      var del = document.createElement('button'); del.className = 'btn ghost'; del.type = 'button'; del.textContent = 'Delete';
      del.onclick = function () { list.splice(idx, 1); localStorage.setItem('sarivon_v4_shops', JSON.stringify(list)); renderSaved(); };
      row.appendChild(b); row.appendChild(load); row.appendChild(dl); row.appendChild(del);
      box.appendChild(row);
    });
  }

  function notice(msg, ok) {
    var n = $('zipNotice'); n.textContent = msg; n.className = ok === false ? 'warning' : 'notice';
  }

  function downloadBlob(blob, filename) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  /* ---------- ZIP build — fix (2): a failed photo never kills the ZIP ---------- */
  async function fetchPhoto(ph) {
    try {
      var ctrl = new AbortController(); var timer = setTimeout(function () { ctrl.abort(); }, 8000);
      var res = await fetch(ph.url, { signal: ctrl.signal }); clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.blob();
    } catch (e) { return null; }
  }

  async function downloadZip() {
    if (!validShop()) { notice('Enter a shop name and a valid domain first (e.g. kavressa.com).', false); return; }
    if (typeof JSZip === 'undefined') { notice('ZIP library (JSZip CDN) did not load — check your internet connection once, then try again.', false); return; }
    notice('Building your theme ZIP…');
    var zip = new JSZip();
    var shop = { name: state.shop.name.trim(), domain: state.shop.domain.trim().toLowerCase(), address: state.shop.address.trim() };
    // theme.json FIRST in the ZIP, so Sarivon recognises it as a theme.
    zip.file('theme.json', JSON.stringify({ name: shop.name, domain: shop.domain, topic: state.topic, tone: state.tone, version: 'v4', pages: D.PAGES.map(function (p) { return p.file; }) }, null, 2));
    zip.file('README.md', '# ' + shop.name + ' — Sarivon theme (v4)\n\nUpload this ZIP via Giao diện / Theme on Sarivon.\nNEVER upload it via Backup & Restore — a theme ZIP is not a backup file.\n\n## 5-step upload guide\n1. In Sarivon admin, go to Giao diện / Theme.\n2. Choose Upload theme / Tải theme lên.\n3. Select this file: ' + zipName() + ' (do NOT unzip it).\n4. Wait for the upload to finish, then set it as the active theme.\n5. Open your store and check Home + the 14 policy pages.\n\nShipping: flat $6.99 · Returns: 30 days · Support: Monday – Saturday, 8:00 AM – 7:00 PM (EST)\nContact: ' + email() + '\n');
    // Photos: fetch each; on failure use a flat-colour placeholder and keep going.
    var photoMap = {}; state.failedPhotos = [];
    for (var i = 0; i < D.PHOTOS.length; i++) {
      var ph = D.PHOTOS[i];
      var blob = await fetchPhoto(ph);
      if (blob) { zip.file('images/' + ph.id + '.jpg', blob); photoMap[ph.id] = 'images/' + ph.id + '.jpg'; }
      else { photoMap[ph.id] = null; state.failedPhotos.push(ph.id); }
    }
    D.PAGES.forEach(function (p) {
      var rel = p.slug === 'home' ? '' : '../';
      var html = pageHTML(shop, p.slug, photoMap, rel);
      zip.file(p.slug === 'home' ? 'index.html' : 'pages/' + p.file, html);
    });
    var blobOut = await zip.generateAsync({ type: 'blob' });
    downloadBlob(blobOut, zipName());
    state.zipDownloaded = true; renderAll();
    if (state.failedPhotos.length) {
      notice('ZIP downloaded: ' + zipName() + '. Note: ' + state.failedPhotos.length + ' photo(s) failed to load (' + state.failedPhotos.join(', ') + ') — those pages show a flat-colour placeholder instead. The ZIP is complete and still uploads fine.', true);
    } else {
      notice('ZIP downloaded: ' + zipName() + '. Upload this ZIP file via Giao diện / Theme — never via Backup & Restore, and do not upload any stray HTML file.', true);
    }
  }

  function downloadSingleHtml() {
    var shop = { name: state.shop.name.trim() || 'Our Store', domain: state.shop.domain.trim() || 'example.com', address: state.shop.address.trim() };
    var html = pageHTML(shop, state.page, null, '');
    downloadBlob(new Blob([html], { type: 'text/html' }), domainSlug(shop.domain) + '-' + state.page + '-preview-only.html');
    notice('That HTML file is view-only — for checking the design in a browser. The file to upload to Sarivon is the theme ZIP above, never a single HTML file.', true);
  }

  function saveShop() {
    if (!validShop()) { notice('Enter a shop name and a valid domain before saving.', false); return; }
    var list = JSON.parse(localStorage.getItem('sarivon_v4_shops') || '[]');
    list = list.filter(function (s) { return s.domain.toLowerCase() !== state.shop.domain.trim().toLowerCase(); });
    list.unshift({ name: state.shop.name.trim(), domain: state.shop.domain.trim().toLowerCase(), address: state.shop.address.trim(), topic: state.topic, tone: state.tone });
    localStorage.setItem('sarivon_v4_shops', JSON.stringify(list));
    renderSaved(); notice('Shop saved. You can still download the ZIP without saving — saving is optional.', true);
  }

  // Wire up
  $('shopName').addEventListener('input', function (e) { state.shop.name = e.target.value; renderAll(); });
  $('domain').addEventListener('input', function (e) { state.shop.domain = e.target.value; renderAll(); });
  $('address').addEventListener('input', function (e) { state.shop.address = e.target.value; renderAll(); });
  document.querySelectorAll('[data-topic]').forEach(function (b) { b.addEventListener('click', function () { state.topic = b.dataset.topic; renderAll(); }); });
  document.querySelectorAll('[data-tone]').forEach(function (b) { b.addEventListener('click', function () { state.tone = b.dataset.tone; renderAll(); }); });
  $('saveShop').addEventListener('click', saveShop);
  $('dlZipTop').addEventListener('click', downloadZip);
  $('dlZipMain').addEventListener('click', downloadZip);
  $('dlHtmlOnly').addEventListener('click', downloadSingleHtml);
  renderAll();
})();

/* Holt die Versionsinfos aus dem Releases-Repo und zeigt eine Beta nur an,
   wenn sie neuer ist als die letzte stabile Version.
   Der Download-Button funktioniert auch ohne dieses Script (fester Link). */
(() => {
  const REPO = "manthicode/geopycad-releases";
  const ASSET = "GeoPyCAD-windows-x64.zip";
  const CACHE_KEY = "geopycad-releases";
  const CACHE_MS = 10 * 60 * 1000;
  let stableDate = null;

  const $ = id => document.getElementById(id);
  const label = tag => tag.replace(/^v/i, "");

  function formatDate() {
    if (!stableDate) return;
    const lang = document.documentElement.lang === "en" ? "en-GB" : "de-DE";
    $("stableDate").textContent = stableDate.toLocaleDateString(lang, { day: "2-digit", month: "2-digit", year: "numeric" });
    $("stableDateRow").hidden = false;
  }

  function render(releases) {
    const published = releases.filter(r => !r.draft);
    const stable = published.find(r => !r.prerelease);
    const beta = published.find(r => r.prerelease);

    if (stable) {
      $("stableVersion").textContent = label(stable.tag_name);
      stableDate = new Date(stable.published_at);
      formatDate();
    }
    const betaIsNewer = beta && (!stable || new Date(beta.published_at) > new Date(stable.published_at));
    if (betaIsNewer) {
      const asset = (beta.assets || []).find(a => a.name === ASSET);
      $("betaVersion").textContent = label(beta.tag_name);
      $("betaDownload").href = asset ? asset.browser_download_url : beta.html_url;
      $("betaCard").hidden = false;
    }
  }

  async function load() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (cached && Date.now() - cached.time < CACHE_MS) return render(cached.data);
    } catch (e) { /* Speicher nicht verfügbar */ }
    try {
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=20`, { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) return;
      const data = (await res.json()).map(r => ({
        tag_name: r.tag_name, draft: r.draft, prerelease: r.prerelease,
        published_at: r.published_at, html_url: r.html_url,
        assets: (r.assets || []).map(a => ({ name: a.name, browser_download_url: a.browser_download_url }))
      }));
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data })); } catch (e) {}
      render(data);
    } catch (e) { /* offline oder API-Limit: fester Link bleibt nutzbar */ }
  }

  if (!$("stableDownload")) return;
  new MutationObserver(formatDate).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  load();
})();

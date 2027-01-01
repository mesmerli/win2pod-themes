(() => {
  const DEFAULT_ALLOWED_HOSTS = [
    "r2.webampskins.org",
    "cdn.webampskins.org",
    "skins.webamp.org",
    "archive.org",
  ];
  const DEFAULT_ALLOWED_SUFFIXES = [".webampskins.org", ".archive.org"];
  const ALLOWED_EXTENSIONS = [".wsz", ".w2p-skin"];

  const I18N = {
    "zh-TW": {
      brandSub: "佈景主題下載中心",
      navCustom: "自訂連結安裝",
      navMuseum: "Webamp 博物館 ↗",
      heroEyebrow: "支援 win2pod:// 安全一鍵安裝",
      heroTitle: "為你的 Win2Pod 換上新風格",
      heroDesc:
        "探索經典 Winamp <code>.wsz</code> 與原生 <code>.w2p-skin</code> 佈景主題。點擊即可透過 HTTPS 白名單驗證喚醒 Win2Pod 並安裝，零腳本執行、安全可預期。",
      heroBrowse: "瀏覽佈景主題",
      heroPaste: "貼上 .wsz 連結安裝",
      searchPlaceholder: "搜尋主題名稱、作者或標籤...",
      filterAll: "全部",
      filterFeatured: "精選",
      filterWsz: "經典 .wsz",
      filterNative: "原生 .w2p-skin",
      sortLabel: "排序",
      sortFeatured: "精選優先",
      sortNewest: "最新上架",
      sortName: "名稱 A–Z",
      whitelistNote: "下載來源僅限 HTTPS 白名單網域（webampskins.org / archive.org）",
      emptyTitle: "找不到符合條件的佈景主題",
      emptyDesc: "請嘗試其他關鍵字、切換分類，或直接貼上來自 Webamp 的 .wsz 連結安裝。",
      emptyReset: "重設篩選條件",
      howTitle: "如何使用一鍵安裝",
      howStep1: "先啟動一次新版 Win2Pod，程式會自動註冊 <code>win2pod://</code> 協定。",
      howStep2: "點擊主題卡片的「一鍵安裝到 Win2Pod」，並允許瀏覽器開啟應用程式。",
      howStep3: "在 Win2Pod 的安裝確認框檢視來源網域與檔名，確認後即自動下載套用。",
      submitTitle: "想上架更多佈景主題？",
      submitDesc:
        "主題索引由 <code>website/data/skins.json</code> 驅動，方便透過 Pull Request 新增已驗證的 <code>.wsz</code> 或 <code>.w2p-skin</code> 條目。網站為純靜態架構，可直接部署到 GitHub Pages 或 Cloudflare Pages。",
      badgeZeroScript: "純資料驅動 · 零腳本執行",
      badgeSizeCap: "檔案上限 15 MB",
      footerCopy: "Win2Pod Themes · 靜態佈景主題索引站",
      footerHosts: "白名單網域",
      customTitle: "自訂 HTTPS 主題安裝",
      customSub:
        "貼上來自白名單網域的 <code>.wsz</code> 或 <code>.w2p-skin</code> 直接下載連結，即時產生安全的 <code>win2pod://install</code> URI。",
      customUrlLabel: "下載網址（HTTPS）",
      customNameLabel: "安裝檔名（.wsz 或 .w2p-skin）",
      btnInstall: "一鍵安裝到 Win2Pod",
      btnCopyUri: "複製 URI",
      btnDetails: "詳情",
      btnDownload: "直接下載",
      btnSource: "來源頁面 ↗",
      badgeFeatured: "精選",
      resultCount: (n) => `顯示 ${n} 個佈景主題`,
      copied: "已複製 win2pod:// URI",
      copyFailed: "複製失敗，請手動選取複製",
      loadError: "無法讀取 data/skins.json，請透過本地 HTTP 伺服器開啟網站。",
      metaAuthor: "作者",
      metaFile: "安裝檔名",
      metaHost: "驗證網域",
      metaVersion: "版本",
      validOk: (host) => `已通過白名單驗證（${host}）`,
      errEmptyUrl: "請輸入 HTTPS 下載網址。",
      errNotHttps: "下載網址必須使用 HTTPS 加密連線。",
      errInvalidUrl: "網址格式不正確。",
      errHostDenied: (host) => `網域「${host}」不在 Win2Pod 安全白名單內。`,
      errBadName: "檔名必須以 .wsz 或 .w2p-skin 結尾，且不可包含路徑穿越字元。",
      errUrlExt: "下載網址建議直接指向 .wsz 或 .w2p-skin 檔案。",
    },
    en: {
      brandSub: "Theme Catalog & Downloader",
      navCustom: "Custom URL",
      navMuseum: "Webamp Museum ↗",
      heroEyebrow: "One-click install via win2pod://",
      heroTitle: "Give Your Win2Pod a Fresh Look",
      heroDesc:
        "Browse classic Winamp <code>.wsz</code> skins and native <code>.w2p-skin</code> packs. Launch Win2Pod directly with HTTPS host verification and zero script execution.",
      heroBrowse: "Browse Themes",
      heroPaste: "Paste .wsz URL",
      searchPlaceholder: "Search theme name, author, or tag...",
      filterAll: "All",
      filterFeatured: "Featured",
      filterWsz: "Classic .wsz",
      filterNative: "Native .w2p-skin",
      sortLabel: "Sort",
      sortFeatured: "Featured first",
      sortNewest: "Newest",
      sortName: "Name A–Z",
      whitelistNote: "HTTPS allowlist only (webampskins.org / archive.org)",
      emptyTitle: "No matching themes found",
      emptyDesc: "Try another keyword, switch category, or paste a direct .wsz URL from Webamp.",
      emptyReset: "Reset filters",
      howTitle: "How One-Click Install Works",
      howStep1: "Launch Win2Pod once so it registers the <code>win2pod://</code> URL scheme.",
      howStep2: "Click “Install in Win2Pod” on any card and allow your browser to open the app.",
      howStep3: "Confirm the source host and filename inside Win2Pod to download and apply.",
      submitTitle: "Want to Add More Themes?",
      submitDesc:
        "The catalog is driven by <code>website/data/skins.json</code> so verified <code>.wsz</code> or <code>.w2p-skin</code> entries can be submitted via Pull Request and deployed to GitHub Pages or Cloudflare Pages.",
      badgeZeroScript: "Data-driven · Zero scripts",
      badgeSizeCap: "15 MB max archive",
      footerCopy: "Win2Pod Themes · Static Theme Catalog",
      footerHosts: "Allowed hosts",
      customTitle: "Install from Custom HTTPS URL",
      customSub:
        "Paste a direct <code>.wsz</code> or <code>.w2p-skin</code> link from an allowed host to generate a safe <code>win2pod://install</code> URI.",
      customUrlLabel: "Download URL (HTTPS)",
      customNameLabel: "Filename (.wsz or .w2p-skin)",
      btnInstall: "Install in Win2Pod",
      btnCopyUri: "Copy URI",
      btnDetails: "Details",
      btnDownload: "Download File",
      btnSource: "Source Page ↗",
      badgeFeatured: "Featured",
      resultCount: (n) => `${n} theme${n === 1 ? "" : "s"} shown`,
      copied: "Copied win2pod:// URI",
      copyFailed: "Copy failed — please copy manually",
      loadError: "Could not load data/skins.json. Please serve this folder via a local HTTP server.",
      metaAuthor: "Author",
      metaFile: "Filename",
      metaHost: "Verified Host",
      metaVersion: "Version",
      validOk: (host) => `Verified allowlisted host (${host})`,
      errEmptyUrl: "Please enter an HTTPS download URL.",
      errNotHttps: "Download URL must use HTTPS.",
      errInvalidUrl: "Invalid URL format.",
      errHostDenied: (host) => `Host “${host}” is not in Win2Pod's allowlist.`,
      errBadName: "Filename must end with .wsz or .w2p-skin with no path traversal.",
      errUrlExt: "Download URL should point directly to a .wsz or .w2p-skin file.",
    },
  };

  const state = {
    lang: "zh-TW",
    filter: "all",
    sort: "featured",
    query: "",
    catalog: {
      allowedHosts: DEFAULT_ALLOWED_HOSTS,
      allowedHostSuffixes: DEFAULT_ALLOWED_SUFFIXES,
      skins: [],
    },
  };

  const el = {
    grid: document.getElementById("skinGrid"),
    empty: document.getElementById("emptyState"),
    resultCount: document.getElementById("resultCount"),
    search: document.getElementById("searchInput"),
    sort: document.getElementById("sortSelect"),
    emptyReset: document.getElementById("emptyResetBtn"),
    detailModal: document.getElementById("detailModal"),
    detailContent: document.getElementById("detailContent"),
    customModal: document.getElementById("customModal"),
    customUrl: document.getElementById("customUrl"),
    customName: document.getElementById("customName"),
    customValidation: document.getElementById("customValidation"),
    customUriPreview: document.getElementById("customUriPreview"),
    customInstallBtn: document.getElementById("customInstallBtn"),
    customCopyBtn: document.getElementById("customCopyBtn"),
    toast: document.getElementById("toast"),
  };

  function t(key, ...args) {
    const val = I18N[state.lang][key];
    return typeof val === "function" ? val(...args) : val ?? key;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.toast.classList.remove("show"), 1800);
  }

  function isAllowedHost(host) {
    const lower = host.toLowerCase();
    if (!lower) return false;
    if (state.catalog.allowedHosts.includes(lower)) return true;
    return state.catalog.allowedHostSuffixes.some(
      (suffix) => lower.endsWith(suffix) && lower.length > suffix.length
    );
  }

  function isValidFileName(name) {
    const trimmed = String(name ?? "").trim();
    if (!trimmed) return false;
    if (trimmed.includes("..") || /[\\/:*?"<>|]/.test(trimmed)) return false;
    const lower = trimmed.toLowerCase();
    return ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext) && lower.length > ext.length);
  }

  function buildInstallUri(url, fileName) {
    const params = new URLSearchParams();
    params.set("url", url);
    if (fileName) params.set("name", fileName);
    return `win2pod://install?${params.toString()}`;
  }

  function validateInstallRequest(rawUrl, rawName) {
    const urlStr = String(rawUrl ?? "").trim();
    const nameStr = String(rawName ?? "").trim();
    if (!urlStr) return { ok: false, error: t("errEmptyUrl") };

    let parsed;
    try {
      parsed = new URL(urlStr);
    } catch {
      return { ok: false, error: t("errInvalidUrl") };
    }

    if (parsed.protocol !== "https:") {
      return { ok: false, error: t("errNotHttps") };
    }

    const host = parsed.hostname.toLowerCase();
    if (!isAllowedHost(host)) {
      return { ok: false, error: t("errHostDenied", host) };
    }

    if (!isValidFileName(nameStr)) {
      return { ok: false, error: t("errBadName") };
    }

    const pathLower = parsed.pathname.toLowerCase();
    const warning = ALLOWED_EXTENSIONS.some((ext) => pathLower.endsWith(ext))
      ? null
      : t("errUrlExt");

    return {
      ok: true,
      host,
      url: urlStr,
      fileName: nameStr,
      uri: buildInstallUri(urlStr, nameStr),
      warning,
    };
  }

  function getPreviewBackground(palette) {
    const c1 = palette?.[0] || "#161d2b";
    const c2 = palette?.[1] || "#28354f";
    const c3 = palette?.[2] || "#58a6ff";
    return `radial-gradient(240px 140px at 88% 18%, ${c3}55, transparent 70%), linear-gradient(135deg, ${c1}, ${c2})`;
  }

  function getLocalizedDesc(skin) {
    if (!skin.description) return "";
    if (typeof skin.description === "string") return skin.description;
    return skin.description[state.lang] || skin.description["zh-TW"] || skin.description.en || "";
  }

  function getFilteredSkins() {
    const q = state.query.trim().toLowerCase();
    let list = state.catalog.skins.filter((skin) => {
      if (state.filter === "featured" && !skin.featured) return false;
      if (state.filter === "wsz" && skin.format !== "wsz") return false;
      if (state.filter === "w2p-skin" && skin.format !== "w2p-skin") return false;
      if (!q) return true;
      const haystack = [
        skin.name,
        skin.fileName,
        skin.author,
        skin.format,
        getLocalizedDesc(skin),
        ...(skin.tags || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    list = [...list].sort((a, b) => {
      if (state.sort === "name") return a.name.localeCompare(b.name);
      if (state.sort === "newest") return (b.addedAt || "").localeCompare(a.addedAt || "");
      const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      return featDiff !== 0 ? featDiff : a.name.localeCompare(b.name);
    });

    return list;
  }

  function renderSkins() {
    const skins = getFilteredSkins();
    el.resultCount.textContent = t("resultCount", skins.length);

    if (skins.length === 0) {
      el.grid.innerHTML = "";
      el.empty.classList.remove("hidden");
      return;
    }

    el.empty.classList.add("hidden");
    el.grid.innerHTML = skins
      .map((skin) => {
        const uri = buildInstallUri(skin.downloadUrl, skin.fileName);
        const swatches = (skin.palette || [])
          .slice(0, 5)
          .map(
            (color) =>
              `<span class="swatch" style="background:${escapeHtml(color)}" title="${escapeHtml(color)}"></span>`
          )
          .join("");
        const tags = (skin.tags || [])
          .slice(0, 4)
          .map((tag) => `<span class="tag">#${escapeHtml(tag)}</span>`)
          .join("");

        return `
          <article class="skin-card" data-skin-id="${escapeHtml(skin.id)}">
            <div class="skin-preview" data-open-detail="${escapeHtml(skin.id)}" style="background:${getPreviewBackground(skin.palette)}">
              ${
                skin.previewImage
                  ? `<img class="preview-img" src="${escapeHtml(skin.previewImage)}" alt="${escapeHtml(skin.name)} preview" loading="lazy" /><div class="preview-scrim"></div>`
                  : ""
              }
              <div class="preview-top">
                <span class="badge badge-format">.${escapeHtml(skin.format)}</span>
                ${skin.featured ? `<span class="badge badge-ok">${escapeHtml(t("badgeFeatured"))}</span>` : ""}
              </div>
              <div class="swatches">${swatches}</div>
            </div>
            <div class="skin-body">
              <div class="skin-header">
                <h3 class="skin-title" data-open-detail="${escapeHtml(skin.id)}">${escapeHtml(skin.name)}</h3>
                <span class="skin-author">${escapeHtml(skin.author || "")}</span>
              </div>
              <p class="skin-desc">${escapeHtml(getLocalizedDesc(skin))}</p>
              <div class="tag-row">${tags}</div>
              <div class="skin-actions">
                <a class="btn btn-primary" href="${escapeHtml(uri)}">${escapeHtml(t("btnInstall"))}</a>
                <button class="btn btn-secondary" type="button" data-open-detail="${escapeHtml(skin.id)}">${escapeHtml(t("btnDetails"))}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openDetailModal(skinId) {
    const skin = state.catalog.skins.find((s) => s.id === skinId);
    if (!skin) return;
    const result = validateInstallRequest(skin.downloadUrl, skin.fileName);
    const uri = buildInstallUri(skin.downloadUrl, skin.fileName);

    let host = "";
    try {
      host = new URL(skin.downloadUrl).hostname;
    } catch {
      host = "unknown";
    }

    el.detailContent.innerHTML = `
      <div class="detail-banner ${skin.previewImage ? "has-image" : ""}" style="background:${getPreviewBackground(skin.palette)}">
        ${
          skin.previewImage
            ? `<img class="detail-preview-img" src="${escapeHtml(skin.previewImage)}" alt="${escapeHtml(skin.name)} preview" />`
            : `<div class="preview-top">
                 <span class="badge badge-format">.${escapeHtml(skin.format)}</span>
                 ${result.ok ? `<span class="badge badge-ok">HTTPS ✓</span>` : ""}
               </div>
               <div class="swatches">
                 ${(skin.palette || [])
                   .map((c) => `<span class="swatch" style="background:${escapeHtml(c)}" title="${escapeHtml(c)}"></span>`)
                   .join("")}
               </div>`
        }
      </div>
      <h2 class="modal-title">${escapeHtml(skin.name)}</h2>
      <p class="modal-sub">${escapeHtml(getLocalizedDesc(skin))}</p>

      <div class="detail-meta-grid">
        <div class="meta-item"><small>${escapeHtml(t("metaAuthor"))}</small><span>${escapeHtml(skin.author || "-")}</span></div>
        <div class="meta-item"><small>${escapeHtml(t("metaVersion"))}</small><span>${escapeHtml(skin.version || "1.0")}</span></div>
        <div class="meta-item"><small>${escapeHtml(t("metaFile"))}</small><span>${escapeHtml(skin.fileName)}</span></div>
        <div class="meta-item"><small>${escapeHtml(t("metaHost"))}</small><span>${escapeHtml(host)}</span></div>
      </div>

      <pre class="uri-preview">${escapeHtml(uri)}</pre>

      <div class="modal-actions">
        <a class="btn btn-primary" href="${escapeHtml(uri)}">${escapeHtml(t("btnInstall"))}</a>
        <button class="btn btn-secondary" type="button" id="detailCopyBtn">${escapeHtml(t("btnCopyUri"))}</button>
        <a class="btn btn-secondary" href="${escapeHtml(skin.downloadUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("btnDownload"))}</a>
        ${
          skin.sourcePage
            ? `<a class="btn btn-ghost" href="${escapeHtml(skin.sourcePage)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("btnSource"))}</a>`
            : ""
        }
      </div>
    `;

    el.detailContent
      .querySelector("#detailCopyBtn")
      .addEventListener("click", () => copyText(uri));

    el.detailModal.showModal();
  }

  function updateCustomInstaller() {
    const result = validateInstallRequest(el.customUrl.value, el.customName.value);
    if (!result.ok) {
      el.customValidation.className = "validation-box error";
      el.customValidation.textContent = result.error;
      el.customUriPreview.textContent = "—";
      el.customInstallBtn.href = "#";
      el.customInstallBtn.setAttribute("aria-disabled", "true");
      el.customInstallBtn.classList.add("disabled");
      return;
    }

    el.customValidation.className = "validation-box ok";
    el.customValidation.textContent = result.warning
      ? `${t("validOk", result.host)} · ${result.warning}`
      : t("validOk", result.host);
    el.customUriPreview.textContent = result.uri;
    el.customInstallBtn.href = result.uri;
    el.customInstallBtn.removeAttribute("aria-disabled");
    el.customInstallBtn.classList.remove("disabled");
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t("copied"));
    } catch {
      showToast(t("copyFailed"));
    }
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang === "zh-TW" ? "zh-Hant" : "en";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      node.innerHTML = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.placeholder = t(node.getAttribute("data-i18n-placeholder"));
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    updateCustomInstaller();
    renderSkins();
  }

  async function loadCatalog() {
    try {
      const res = await fetch("data/skins.json", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      state.catalog = {
        allowedHosts: Array.isArray(data.allowedHosts)
          ? data.allowedHosts.map((h) => h.toLowerCase())
          : DEFAULT_ALLOWED_HOSTS,
        allowedHostSuffixes: Array.isArray(data.allowedHostSuffixes)
          ? data.allowedHostSuffixes.map((s) => s.toLowerCase())
          : DEFAULT_ALLOWED_SUFFIXES,
        skins: Array.isArray(data.skins) ? data.skins : [],
      };
      renderSkins();
    } catch (err) {
      el.resultCount.textContent = "";
      el.grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><p>${escapeHtml(t("loadError"))}</p></div>`;
      console.error("Failed to load skins.json:", err);
    }
  }

  // Events
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      applyLanguage();
    });
  });

  document.querySelectorAll(".filter-pills .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.filter = pill.dataset.filter;
      document
        .querySelectorAll(".filter-pills .pill")
        .forEach((p) => p.classList.toggle("active", p === pill));
      renderSkins();
    });
  });

  el.search.addEventListener("input", () => {
    state.query = el.search.value;
    renderSkins();
  });

  el.sort.addEventListener("change", () => {
    state.sort = el.sort.value;
    renderSkins();
  });

  el.emptyReset.addEventListener("click", () => {
    state.query = "";
    state.filter = "all";
    el.search.value = "";
    document
      .querySelectorAll(".filter-pills .pill")
      .forEach((p) => p.classList.toggle("active", p.dataset.filter === "all"));
    renderSkins();
  });

  el.grid.addEventListener("click", (ev) => {
    const trigger = ev.target.closest("[data-open-detail]");
    if (trigger) {
      openDetailModal(trigger.getAttribute("data-open-detail"));
    }
  });

  document.getElementById("openCustomBtn").addEventListener("click", () => {
    updateCustomInstaller();
    el.customModal.showModal();
  });
  document.getElementById("heroCustomBtn").addEventListener("click", () => {
    updateCustomInstaller();
    el.customModal.showModal();
  });

  el.customUrl.addEventListener("input", updateCustomInstaller);
  el.customName.addEventListener("input", updateCustomInstaller);
  el.customCopyBtn.addEventListener("click", () => {
    if (el.customUriPreview.textContent && el.customUriPreview.textContent !== "—") {
      copyText(el.customUriPreview.textContent);
    }
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.getAttribute("data-close-modal")).close();
    });
  });

  [el.detailModal, el.customModal].forEach((dialog) => {
    dialog.addEventListener("click", (ev) => {
      if (ev.target === dialog) dialog.close();
    });
  });

  applyLanguage();
  loadCatalog();
})();

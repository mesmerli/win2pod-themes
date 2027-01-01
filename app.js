(() => {
  const DEFAULT_ALLOWED_HOSTS = [
    "r2.webampskins.org",
    "cdn.webampskins.org",
    "skins.webamp.org",
    "archive.org",
  ];
  const DEFAULT_ALLOWED_SUFFIXES = [".webampskins.org", ".archive.org"];
  const ALLOWED_EXTENSIONS = [".wsz", ".w2p-skin"];
  const PAGE_SIZE = 24;

  const I18N = {
    "zh-TW": {
      brandSub: "佈景主題下載中心",
      navCustom: "自訂連結安裝",
      heroEyebrow: "支援 win2pod:// 安全一鍵安裝",
      heroTitle: "為你的 Win2Pod 換上新風格",
      heroDesc:
        "探索經典 Winamp <code>.wsz</code> 與原生 <code>.w2p-skin</code> 佈景主題。點擊即可透過 HTTPS 白名單驗證喚醒 Win2Pod 並安裝，零腳本執行、安全可預期。",
      heroBrowse: "瀏覽佈景主題",
      heroPaste: "貼上 .wsz 連結安裝",
      flowTitle: "一鍵安裝流程",
      flowStep1Title: "選擇主題",
      flowStep1Desc: "瀏覽並點擊「一鍵安裝到 Win2Pod」",
      flowStep2Title: "喚醒 Win2Pod",
      flowStep2Desc: "允許瀏覽器開啟應用程式",
      flowStep3Title: "確認套用",
      flowStep3Desc: "在確認框核對網域與檔名即可完成",
      flowNote: "首次使用請先啟動一次 Win2Pod 以註冊 <code>win2pod://</code>",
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
      footerCopy: "Win2Pod Themes · 靜態佈景主題索引站",
      footerHosts: "白名單網域",
      customTitle: "自訂 HTTPS 主題安裝",
      customSub:
        "直接貼上 <code>skins.webamp.org/skin/...</code> 主題頁面網址，或白名單網域的 <code>.wsz</code>／<code>.w2p-skin</code> 下載連結，系統會自動轉換並帶入檔名。",
      customUrlLabel: "主題頁面或下載網址（HTTPS）",
      customNameLabel: "安裝檔名（自動帶入，可自行修改）",
      btnInstall: "一鍵安裝到 Win2Pod",
      btnCopyUri: "複製 URI",
      btnShareLink: "分享主題",
      shareCopyLink: "複製分享連結",
      shareCopyUri: "複製安裝 URI",
      btnDetails: "詳情",
      btnSource: "來源頁面 ↗",
      btnLoadMore: "載入更多佈景主題",
      btnLoadMoreRemaining: (n) => `載入更多（尚有 ${n} 個）`,
      badgeFeatured: "精選",
      resultCount: (n) => `顯示 ${n} 個佈景主題`,
      resultCountPaged: (shown, total) => `已顯示 ${shown} / ${total} 個佈景主題`,
      copied: "已複製 win2pod:// URI",
      copiedShare: "已複製分享連結",
      copyFailed: "複製失敗，請手動選取複製",
      loadError: "無法讀取 data/skins.json，請透過本地 HTTP 伺服器開啟網站。",
      metaAuthor: "作者",
      metaFile: "安裝檔名",
      metaHost: "驗證網域",
      metaVersion: "版本",
      validOk: (host) => `已通過白名單驗證（${host}）`,
      validConverted: (host) => `已自動轉換 Webamp 頁面連結並通過驗證（${host}）`,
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
      heroEyebrow: "One-click install via win2pod://",
      heroTitle: "Give Your Win2Pod a Fresh Look",
      heroDesc:
        "Browse classic Winamp <code>.wsz</code> skins and native <code>.w2p-skin</code> packs. Launch Win2Pod directly with HTTPS host verification and zero script execution.",
      heroBrowse: "Browse Themes",
      heroPaste: "Paste .wsz URL",
      flowTitle: "One-Click Install Flow",
      flowStep1Title: "Pick a Theme",
      flowStep1Desc: "Click “Install in Win2Pod” on any card",
      flowStep2Title: "Launch Win2Pod",
      flowStep2Desc: "Allow your browser to open the app",
      flowStep3Title: "Confirm & Apply",
      flowStep3Desc: "Verify the host and filename in Win2Pod",
      flowNote: "Launch Win2Pod once first to register <code>win2pod://</code>",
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
      footerCopy: "Win2Pod Themes · Static Theme Catalog",
      footerHosts: "Allowed hosts",
      customTitle: "Install from Custom HTTPS URL",
      customSub:
        "Paste a <code>skins.webamp.org/skin/...</code> page URL or a direct allowlisted <code>.wsz</code> / <code>.w2p-skin</code> link — it will be auto-converted with the filename filled in.",
      customUrlLabel: "Theme page or download URL (HTTPS)",
      customNameLabel: "Filename (auto-filled, editable)",
      btnInstall: "Install in Win2Pod",
      btnCopyUri: "Copy URI",
      btnShareLink: "Share theme",
      shareCopyLink: "Copy share link",
      shareCopyUri: "Copy install URI",
      btnDetails: "Details",
      btnSource: "Source Page ↗",
      btnLoadMore: "Load More Themes",
      btnLoadMoreRemaining: (n) => `Load More (${n} remaining)`,
      badgeFeatured: "Featured",
      resultCount: (n) => `${n} theme${n === 1 ? "" : "s"} shown`,
      resultCountPaged: (shown, total) => `Showing ${shown} of ${total} themes`,
      copied: "Copied win2pod:// URI",
      copiedShare: "Copied share link",
      copyFailed: "Copy failed — please copy manually",
      loadError: "Could not load data/skins.json. Please serve this folder via a local HTTP server.",
      metaAuthor: "Author",
      metaFile: "Filename",
      metaHost: "Verified Host",
      metaVersion: "Version",
      validOk: (host) => `Verified allowlisted host (${host})`,
      validConverted: (host) => `Auto-converted Webamp page URL and verified (${host})`,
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
    visibleCount: PAGE_SIZE,
    customNameManuallyEdited: false,
    catalog: {
      allowedHosts: DEFAULT_ALLOWED_HOSTS,
      allowedHostSuffixes: DEFAULT_ALLOWED_SUFFIXES,
      skins: [],
    },
  };

  const el = {
    grid: document.getElementById("skinGrid"),
    loadMoreWrap: document.getElementById("loadMoreWrap"),
    loadMoreBtn: document.getElementById("loadMoreBtn"),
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

  function resolvePreviewImage(rawPreview) {
    const src = String(rawPreview ?? "").trim();
    if (!src) return "";
    if (/^https:\/\//i.test(src)) {
      try {
        const parsed = new URL(src);
        return isAllowedHost(parsed.hostname) ? src : "";
      } catch {
        return "";
      }
    }
    if (/^[a-z]+:/i.test(src)) return "";
    return src;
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
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });

    return list;
  }

  function renderSkins() {
    const skins = getFilteredSkins();

    if (skins.length === 0) {
      el.resultCount.textContent = t("resultCount", 0);
      el.grid.innerHTML = "";
      el.loadMoreWrap.classList.add("hidden");
      el.empty.classList.remove("hidden");
      return;
    }

    const visibleSkins = skins.slice(0, state.visibleCount);
    const remaining = skins.length - visibleSkins.length;
    el.resultCount.textContent =
      remaining > 0
        ? t("resultCountPaged", visibleSkins.length, skins.length)
        : t("resultCount", skins.length);

    if (remaining > 0) {
      el.loadMoreWrap.classList.remove("hidden");
      el.loadMoreBtn.textContent = t("btnLoadMoreRemaining", remaining);
    } else {
      el.loadMoreWrap.classList.add("hidden");
    }

    el.empty.classList.add("hidden");
    el.grid.innerHTML = visibleSkins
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

        const previewSrc = resolvePreviewImage(skin.previewImage);

        return `
          <article class="skin-card" data-skin-id="${escapeHtml(skin.id)}">
            <div class="skin-preview" data-open-detail="${escapeHtml(skin.id)}" style="background:${getPreviewBackground(skin.palette)}">
              ${
                previewSrc
                  ? `<img class="preview-img" src="${escapeHtml(previewSrc)}" alt="${escapeHtml(skin.name)} preview" loading="lazy" /><div class="preview-scrim"></div>`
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

  function buildShareUrl(skinId) {
    const url = new URL(window.location.href);
    url.searchParams.set("skin", skinId);
    url.hash = "";
    return url.toString();
  }

  function updateShareParam(skinId) {
    try {
      const url = new URL(window.location.href);
      if (skinId) url.searchParams.set("skin", skinId);
      else url.searchParams.delete("skin");
      history.replaceState(null, "", url.toString());
    } catch {
      // Ignore history API errors on restricted origins
    }
  }

  const ICON_SHARE = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`;

  function openDetailModal(skinId) {
    const skin = state.catalog.skins.find((s) => s.id === skinId);
    if (!skin) return;
    const result = validateInstallRequest(skin.downloadUrl, skin.fileName);
    const uri = buildInstallUri(skin.downloadUrl, skin.fileName);
    const shareUrl = buildShareUrl(skin.id);

    let host = "";
    try {
      host = new URL(skin.downloadUrl).hostname;
    } catch {
      host = "unknown";
    }

    const previewSrc = resolvePreviewImage(skin.previewImage);

    const shareText = `${skin.name} — Win2Pod Themes`;
    const encUrl = encodeURIComponent(shareUrl);
    const encText = encodeURIComponent(shareText);
    const lineUrl = `https://social-plugins.line.me/lineit/share?url=${encUrl}`;
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encUrl}`;
    const xUrl = `https://twitter.com/intent/tweet?url=${encUrl}&text=${encText}`;

    const bannerInner = previewSrc
      ? `<img class="detail-preview-img" src="${escapeHtml(previewSrc)}" alt="${escapeHtml(skin.name)} preview" />`
      : `<div class="preview-top">
           <span class="badge badge-format">.${escapeHtml(skin.format)}</span>
           ${result.ok ? `<span class="badge badge-ok">HTTPS ✓</span>` : ""}
         </div>
         <div class="swatches">
           ${(skin.palette || [])
             .map((c) => `<span class="swatch" style="background:${escapeHtml(c)}" title="${escapeHtml(c)}"></span>`)
             .join("")}
         </div>`;
    const bannerClasses = `detail-banner ${previewSrc ? "has-image" : ""}${skin.sourcePage ? " detail-banner-link" : ""}`;
    const bannerHtml = skin.sourcePage
      ? `<a class="${bannerClasses}" href="${escapeHtml(skin.sourcePage)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(t("btnSource"))}" style="background:${getPreviewBackground(skin.palette)}">${bannerInner}</a>`
      : `<div class="${bannerClasses}" style="background:${getPreviewBackground(skin.palette)}">${bannerInner}</div>`;

    el.detailContent.innerHTML = `
      ${bannerHtml}
      <h2 class="modal-title">${escapeHtml(skin.name)}</h2>
      <p class="modal-sub">${escapeHtml(getLocalizedDesc(skin))}</p>

      <div class="detail-meta-grid">
        <div class="meta-item"><small>${escapeHtml(t("metaAuthor"))}</small><span>${escapeHtml(skin.author || "-")}</span></div>
        <div class="meta-item"><small>${escapeHtml(t("metaVersion"))}</small><span>${escapeHtml(skin.version || "1.0")}</span></div>
        <div class="meta-item"><small>${escapeHtml(t("metaFile"))}</small><span>${escapeHtml(skin.fileName)}</span></div>
        <div class="meta-item"><small>${escapeHtml(t("metaHost"))}</small><span>${escapeHtml(host)}</span></div>
      </div>

      <div class="modal-actions">
        <a class="btn btn-primary" href="${escapeHtml(uri)}">${escapeHtml(t("btnInstall"))}</a>
        <div class="share-wrap">
          <button class="btn btn-secondary btn-icon" type="button" id="detailShareBtn" title="${escapeHtml(t("btnShareLink"))}" aria-label="${escapeHtml(t("btnShareLink"))}" aria-expanded="false" aria-haspopup="menu">${ICON_SHARE}</button>
          <div class="share-menu hidden" id="detailShareMenu" role="menu">
            <a class="share-item" role="menuitem" href="${escapeHtml(lineUrl)}" target="_blank" rel="noopener noreferrer">LINE</a>
            <a class="share-item" role="menuitem" href="${escapeHtml(fbUrl)}" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a class="share-item" role="menuitem" href="${escapeHtml(xUrl)}" target="_blank" rel="noopener noreferrer">X (Twitter)</a>
            <div class="share-divider" role="separator"></div>
            <button class="share-item" role="menuitem" type="button" id="detailShareCopyBtn">${escapeHtml(t("shareCopyLink"))}</button>
            <button class="share-item" role="menuitem" type="button" id="detailShareCopyUriBtn">${escapeHtml(t("shareCopyUri"))}</button>
          </div>
        </div>
      </div>
    `;

    const shareBtn = el.detailContent.querySelector("#detailShareBtn");
    const shareMenu = el.detailContent.querySelector("#detailShareMenu");
    const shareCopyBtn = el.detailContent.querySelector("#detailShareCopyBtn");
    const shareCopyUriBtn = el.detailContent.querySelector("#detailShareCopyUriBtn");

    function closeShareMenu() {
      shareMenu.classList.add("hidden");
      shareBtn.setAttribute("aria-expanded", "false");
    }

    shareBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const willOpen = shareMenu.classList.contains("hidden");
      shareMenu.classList.toggle("hidden", !willOpen);
      shareBtn.setAttribute("aria-expanded", String(willOpen));
    });

    shareMenu.addEventListener("click", (ev) => {
      if (ev.target.closest("a.share-item")) closeShareMenu();
    });

    shareCopyBtn.addEventListener("click", () => {
      closeShareMenu();
      copyText(shareUrl, t("copiedShare"));
    });

    shareCopyUriBtn.addEventListener("click", () => {
      closeShareMenu();
      copyText(uri, t("copied"));
    });

    updateShareParam(skin.id);
    el.detailModal.showModal();
  }

  function sanitizeSuggestedFileName(rawName, fallback) {
    let name = String(rawName ?? "").trim();
    if (!name) return fallback || "";
    try {
      name = decodeURIComponent(name);
    } catch {
      // Keep original string if URI decoding fails
    }
    name = name.replace(/[\\/:*?"<>|]/g, "_").replace(/\.\.+/g, ".");
    const lower = name.toLowerCase();
    if (!ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
      name = `${name}.wsz`;
    }
    return name;
  }

  function normalizeSkinUrl(rawInput) {
    const urlStr = String(rawInput ?? "").trim();
    if (!urlStr) return { url: "", fileName: "", converted: false };

    let parsed;
    try {
      parsed = new URL(urlStr);
    } catch {
      return { url: urlStr, fileName: "", converted: false };
    }

    const host = parsed.hostname.toLowerCase();
    if (host === "skins.webamp.org" || host === "www.skins.webamp.org") {
      const match = parsed.pathname.match(/^\/skin\/([a-f0-9]{32})(?:\/([^/]+))?\/?$/i);
      if (match) {
        const hash = match[1].toLowerCase();
        const fallback = `${hash.slice(0, 8)}.wsz`;
        const fileName = sanitizeSuggestedFileName(match[2], fallback);
        return {
          url: `https://r2.webampskins.org/skins/${hash}.wsz`,
          fileName,
          converted: true,
        };
      }
    }

    const lastSegment = parsed.pathname.split("/").filter(Boolean).pop() || "";
    let decodedSegment = lastSegment;
    try {
      decodedSegment = decodeURIComponent(lastSegment);
    } catch {
      // Ignore invalid escape sequences
    }
    const lower = decodedSegment.toLowerCase();
    const extractedName = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext))
      ? decodedSegment.replace(/[\\/:*?"<>|]/g, "_").replace(/\.\.+/g, ".")
      : "";

    return { url: urlStr, fileName: extractedName, converted: false };
  }

  function updateCustomInstaller(fromUrlInput = false) {
    const normalized = normalizeSkinUrl(el.customUrl.value);
    if (fromUrlInput) {
      if (!normalized.url) {
        if (!state.customNameManuallyEdited) el.customName.value = "";
      } else if (
        normalized.fileName &&
        (!state.customNameManuallyEdited || !el.customName.value.trim())
      ) {
        el.customName.value = normalized.fileName;
      }
    }

    const result = validateInstallRequest(normalized.url, el.customName.value);
    if (!result.ok) {
      el.customValidation.className = "validation-box error";
      el.customValidation.textContent = result.error;
      el.customUriPreview.textContent = "—";
      el.customInstallBtn.href = "#";
      el.customInstallBtn.setAttribute("aria-disabled", "true");
      el.customInstallBtn.classList.add("disabled");
      return;
    }

    const okMsg = normalized.converted
      ? t("validConverted", result.host)
      : t("validOk", result.host);
    el.customValidation.className = "validation-box ok";
    el.customValidation.textContent = result.warning
      ? `${okMsg} · ${result.warning}`
      : okMsg;
    el.customUriPreview.textContent = result.uri;
    el.customInstallBtn.href = result.uri;
    el.customInstallBtn.removeAttribute("aria-disabled");
    el.customInstallBtn.classList.remove("disabled");
  }

  async function copyText(text, successMsg) {
    const value = String(text ?? "");
    if (!value) {
      showToast(t("copyFailed"));
      return;
    }

    let ok = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        ok = true;
      } catch {
        ok = false;
      }
    }

    if (!ok) {
      const container = document.querySelector("dialog[open]") || document.body;
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      textarea.style.left = "-9999px";
      textarea.style.opacity = "0";
      container.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, value.length);
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      } finally {
        textarea.remove();
      }
    }

    showToast(ok ? successMsg || t("copied") : t("copyFailed"));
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
    if (el.customCopyBtn) {
      el.customCopyBtn.title = t("btnCopyUri");
      el.customCopyBtn.setAttribute("aria-label", t("btnCopyUri"));
    }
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
      const linkedSkinId = new URLSearchParams(window.location.search).get("skin");
      if (linkedSkinId && state.catalog.skins.some((s) => s.id === linkedSkinId)) {
        openDetailModal(linkedSkinId);
      }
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
      state.visibleCount = PAGE_SIZE;
      document
        .querySelectorAll(".filter-pills .pill")
        .forEach((p) => p.classList.toggle("active", p === pill));
      renderSkins();
    });
  });

  el.search.addEventListener("input", () => {
    state.query = el.search.value;
    state.visibleCount = PAGE_SIZE;
    renderSkins();
  });

  el.sort.addEventListener("change", () => {
    state.sort = el.sort.value;
    state.visibleCount = PAGE_SIZE;
    renderSkins();
  });

  function loadMoreSkins() {
    const total = getFilteredSkins().length;
    if (state.visibleCount >= total) return;
    state.visibleCount += PAGE_SIZE;
    renderSkins();
  }

  el.loadMoreBtn.addEventListener("click", loadMoreSkins);

  if ("IntersectionObserver" in window && el.loadMoreWrap) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadMoreSkins();
        }
      },
      { rootMargin: "320px 0px" }
    );
    observer.observe(el.loadMoreWrap);
  }

  el.emptyReset.addEventListener("click", () => {
    state.query = "";
    state.filter = "all";
    state.visibleCount = PAGE_SIZE;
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

  function handlePreviewImageError(ev) {
    const img = ev.target;
    if (!(img instanceof HTMLImageElement)) return;
    if (img.classList.contains("preview-img")) {
      const scrim = img.nextElementSibling;
      if (scrim && scrim.classList.contains("preview-scrim")) scrim.remove();
      img.remove();
    } else if (img.classList.contains("detail-preview-img")) {
      const banner = img.closest(".detail-banner");
      if (banner) banner.classList.remove("has-image");
      img.remove();
    }
  }

  el.grid.addEventListener("error", handlePreviewImageError, true);
  el.detailContent.addEventListener("error", handlePreviewImageError, true);

  document.getElementById("openCustomBtn").addEventListener("click", () => {
    updateCustomInstaller();
    el.customModal.showModal();
  });
  document.getElementById("heroCustomBtn").addEventListener("click", () => {
    updateCustomInstaller();
    el.customModal.showModal();
  });

  el.customUrl.addEventListener("input", () => {
    state.customNameManuallyEdited = false;
    updateCustomInstaller(true);
  });
  el.customName.addEventListener("input", () => {
    state.customNameManuallyEdited = el.customName.value.trim().length > 0;
    updateCustomInstaller(false);
  });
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

  el.detailModal.addEventListener("close", () => updateShareParam(""));
  el.detailModal.addEventListener("click", (ev) => {
    const shareMenu = el.detailContent.querySelector("#detailShareMenu");
    const shareBtn = el.detailContent.querySelector("#detailShareBtn");
    if (shareMenu && !shareMenu.classList.contains("hidden") && !ev.target.closest(".share-wrap")) {
      shareMenu.classList.add("hidden");
      if (shareBtn) shareBtn.setAttribute("aria-expanded", "false");
    }
  });

  applyLanguage();
  loadCatalog();
})();

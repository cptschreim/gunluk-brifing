// Günlük Brifing & Kişisel Gelişim Dashboard - Editorial Reader
(function () {
  const STATIC = window.BRIEFING_STATIC;
  const LS_SAVED_KEY = "briefing_saved_items";
  const LS_DOSSIERS_KEY = "briefing_saved_dossiers";
  const LS_NOTES_KEY = "briefing_notes";
  const LS_VOCAB_KEY = "briefing_vocab_notebook";
  const LS_CONCEPTS_KEY = "briefing_concept_notebook";
  const LS_USER_KEY = "briefing_user";
  const LS_FONT_KEY = "briefing_font_scale";
  const LS_OTD_CACHE_PREFIX = "briefing_cache_otd_";
  const LS_FIG_CACHE_PREFIX = "briefing_cache_fig_";
  const LS_SEEN_FIG_KEY = "briefing_seen_figures_v1";
  const LS_EN_CACHE_PREFIX = "briefing_cache_en_";
  const LS_SEEN_EN_KEY = "briefing_seen_en_words_v1";
  const LS_QUIZ_OFFSET_PREFIX = "briefing_quiz_offset_";
  const SRS_INTERVALS = [1, 3, 7, 14, 30];

  const SVG_MOON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const SVG_SUN = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
  const SVG_BOOKMARK = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`;
  const SVG_BOOKMARK_FILLED = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`;
  const SVG_CHECK = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;
  const SVG_STAR = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  const SVG_STAR_FILLED = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  const SVG_ARROW_NE = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>`;
  const SVG_SPEAKER = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  const SVG_REFRESH = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`;
  const SVG_INFO = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`;
  const SVG_CHEVRON_UP = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>`;

  const state = {
    activeNav: "feed",
    activeCat: "all",
    lastFeedCat: "all",
    gundemRegionFilter: "all",
    epistemicFilter: "all",
    unreadOnly: false,
    historySubTab: "dossiers",
    historySubMode: "figures",
    figureFilter: "all",
    figureOffset: 0,
    activeFigure: null,
    figureLoading: false,
    figureQuizAnswers: {},
    historyCatFilter: "Tümü",
    openNoteDossierId: null,
    showWeeklyPreview: false,
    savedSubTab: "all",
    vocabSubTab: "due",
    revealedSrsIds: {},
    wikiQuery: "",
    wikiResults: [],
    liveHistory: [],
    liveHistoryExtras: [],
    historyVisibleCount: 14,
    historyLoadingMore: false,
    liveEnglish: null,
    enSetOffset: 0,
    enLoadingNewSet: false,
    quizSeedOffset: 0,
    vocabSearch: "",
    fontScale: 1,
    briefing: null,
    isStaticHost: false,
    lanUrls: [],
    isRefreshing: false,
    currentReelIndex: 0,
    autoReadTimer: null,
    reelsDeck: [],
    reelsQuizMap: {},
    reelsObserver: null,
    renderedItemsMap: {},
    renderedContextsMap: {},
    renderedSheetPayload: {},
    renderedGundemMap: {},
    user: {
      streak: { count: 0, activeDays: [] },
      dailyChecklist: {},
      readCards: {},
      dailyQuiz: {},
      bottomMiniQuiz: {},
      savedItems: [],
      savedDossiers: [],
      notes: [],
      vocabNotebook: [],
      conceptNotebook: []
    }
  };

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function cardKey(item) {
    return item.url || item.id || item.title;
  }

  function hashSeed(str) {
    let h = 2166136261;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededShuffle(arr, seedStr) {
    const copy = [...(arr || [])];
    let s = hashSeed(seedStr) || 1;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      const j = s % (i + 1);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function pruneStaleDailyCaches() {
    const tk = todayKey();
    try {
      const prefixes = [LS_OTD_CACHE_PREFIX, LS_FIG_CACHE_PREFIX, LS_EN_CACHE_PREFIX, LS_QUIZ_OFFSET_PREFIX];
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const k = localStorage.key(i);
        if (!k) continue;
        for (const p of prefixes) {
          if (k.startsWith(p) && k !== `${p}${tk}`) {
            localStorage.removeItem(k);
          }
        }
      }
      const cutoffDate = addDaysStr(tk, -14);
      const seenRaw = localStorage.getItem(LS_SEEN_EN_KEY);
      if (seenRaw) {
        const seenMap = JSON.parse(seenRaw);
        if (seenMap && typeof seenMap === "object") {
          let changed = false;
          Object.keys(seenMap).forEach((dk) => {
            if (dk < cutoffDate) { delete seenMap[dk]; changed = true; }
          });
          if (changed) localStorage.setItem(LS_SEEN_EN_KEY, JSON.stringify(seenMap));
        }
      }
      if (state.user) {
        ["readCards", "dailyQuiz", "bottomMiniQuiz"].forEach((field) => {
          const obj = state.user[field];
          if (obj && typeof obj === "object") {
            Object.keys(obj).forEach((dk) => {
              if (/^\d{4}-\d{2}-\d{2}$/.test(dk) && dk < cutoffDate) delete obj[dk];
            });
          }
        });
      }
    } catch { }
  }

  function readTodayQuizOffset() {
    try {
      const raw = localStorage.getItem(`${LS_QUIZ_OFFSET_PREFIX}${todayKey()}`);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed.offset === "number" ? parsed.offset : 0;
    } catch { return 0; }
  }

  function saveTodayQuizOffset(offset) {
    try {
      localStorage.setItem(`${LS_QUIZ_OFFSET_PREFIX}${todayKey()}`, JSON.stringify({ dateKey: todayKey(), offset }));
    } catch { }
  }

  function preserveScrollRender() {
    const cont = document.getElementById("mainContainer");
    const prevTop = cont ? cont.scrollTop : 0;
    const prevWinY = window.scrollY;
    const prevIdx = state.currentReelIndex;
    render();
    if (isReelsModeActive() && cont) {
      if (prevTop > 0) cont.scrollTop = prevTop;
      state.currentReelIndex = prevIdx;
      updateReelsProgressUI(prevIdx);
    } else if (prevWinY > 0) {
      window.scrollTo({ top: prevWinY, behavior: "auto" });
    }
  }

  const HISTORY_CAT_POOL = [
    "Kategori:Bilim_tarihi",
    "Kategori:Türk_tarihi",
    "Kategori:Antik_çağ",
    "Kategori:Osmanlı_İmparatorluğu_tarihi",
    "Kategori:Orta_Çağ",
    "Kategori:Sanayi_Devrimi",
    "Kategori:Keşifler_tarihi",
    "Kategori:Tarih"
  ];

  function isIrrelevantHistoryText(text, year, isSelected) {
    const s = String(text || "").trim();
    if (!s || s.length < 18) return true;
    if (/\b(futbol|basketbol|voleybol|tenis|şampiyona|turnuva|kupası|maçı|eurovision|albüm|şarkı|şarkıcı|dizi|sinema|bölüm|sezonu|transfer|madalya|twitter|tiktok|instagram|youtube|popüler kültür)\b/i.test(s)) {
      return true;
    }
    const yNum = Number(year);
    if (!isSelected && Number.isFinite(yNum) && yNum > 2016) return true;
    return false;
  }

  function pickHighResWikiImage(pg) {
    if (!pg) return { imageUrl: "", largeImageUrl: "", caption: "" };
    const orig = pg.originalimage || pg.original || null;
    const th = pg.thumbnail || null;
    const cap = pg.description ? `${pg.normalizedtitle || pg.title || ""} — ${pg.description}` : (pg.normalizedtitle || pg.title || "");

    if (th && th.source && hasValidImage(th.source) && (th.width || 0) >= 540 && (th.height || 0) >= 320) {
      const large = (orig && orig.source && hasValidImage(orig.source) && (orig.width || 0) <= 3800) ? orig.source : th.source;
      return { imageUrl: th.source, largeImageUrl: large, caption: cap };
    }
    if (orig && orig.source && hasValidImage(orig.source)) {
      const ow = orig.width || 0;
      const oh = orig.height || 0;
      if (ow >= 560 && ow <= 3600 && oh >= 340) {
        return { imageUrl: orig.source, largeImageUrl: orig.source, caption: cap };
      }
    }
    return { imageUrl: "", largeImageUrl: "", caption: "" };
  }

  function mapWikiOtdItems(rawJson, langLabel, kindPairs, mm, dd) {
    const out = [];
    const seen = new Set();
    for (const pair of kindPairs) {
      const arr = (rawJson && rawJson[pair.key]) || [];
      const isSel = pair.key === "selected";
      for (const el of arr) {
        if (isIrrelevantHistoryText(el.text, el.year, isSel)) continue;
        const pages = el.pages || [];
        const p0 = pages[0] || {};
        const pageTitle = p0.normalizedtitle || p0.title || "Wikipedia";
        const key = `${el.year || ""}::${pageTitle}`;
        if (seen.has(key)) continue;
        seen.add(key);

        let imageUrl = "";
        let largeImageUrl = "";
        let imageCaption = "";
        for (const pg of pages) {
          const picked = pickHighResWikiImage(pg);
          if (picked.imageUrl) {
            imageUrl = picked.imageUrl;
            largeImageUrl = picked.largeImageUrl;
            imageCaption = picked.caption;
            break;
          }
        }
        const pageUrl = (p0.content_urls && p0.content_urls.desktop && p0.content_urls.desktop.page) || `https://${langLabel === "EN" ? "en" : "tr"}.wikipedia.org/wiki/Tarihte_bug%C3%BCn`;
        let summary = (p0.extract || el.text || "").replace(/\s+/g, " ").trim();
        if (summary.length < 45) continue;
        if (summary.length > 260) summary = summary.slice(0, 257).replace(/\s+\S*$/, "") + "...";
        out.push({
          category: "Tarih & Genel Kültür",
          historyKind: pair.label,
          otdType: pair.key,
          isSelected: isSel,
          lang: langLabel,
          title: el.year ? `${el.year} — ${el.text}` : el.text,
          eventText: el.text || "",
          summary,
          source: `Wikipedia (${pair.label}${langLabel === "EN" ? " · EN" : ""})`,
          pubDisplay: `${dd}.${mm}.${el.year || ""}`,
          url: pageUrl,
          imageUrl,
          largeImageUrl,
          imageCaption,
          year: el.year,
          pageTitle
        });
      }
    }
    return out;
  }

  async function fetchLiveOnThisDay(force = false) {
    const tk = todayKey();
    const cacheKey = `${LS_OTD_CACHE_PREFIX}${tk}`;
    if (!force) {
      try {
        const cachedRaw = localStorage.getItem(cacheKey);
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw);
          if (parsed && parsed.dateKey === tk && Array.isArray(parsed.items) && parsed.items.length >= 10) {
            state.liveHistory = parsed.items;
            state.liveHistoryExtras = Array.isArray(parsed.randomExtras) ? parsed.randomExtras : [];
            return;
          }
        }
      } catch { }
    }

    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    let combined = [];

    try {
      const resTr = await fetch(`https://tr.wikipedia.org/api/rest_v1/feed/onthisday/all/${mm}/${dd}`);
      if (resTr.ok) {
        const jTr = await resTr.json();
        const trItems = mapWikiOtdItems(jTr, "TR", [
          { key: "selected", label: "Öne Çıkan Tarih" },
          { key: "events", label: "Tarihte Bugün" }
        ], mm, dd);
        combined.push(...trItems);
      }
    } catch { }

    if (combined.length < 8) {
      try {
        const resEn = await fetch(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/all/${mm}/${dd}`);
        if (resEn.ok) {
          const jEn = await resEn.json();
          const enItems = mapWikiOtdItems(jEn, "EN", [
            { key: "selected", label: "Dünya Tarihi" },
            { key: "events", label: "Tarihi Olay" }
          ], mm, dd);
          const existingTitles = new Set(combined.map((x) => `${x.year}::${(x.pageTitle || "").toLowerCase()}`));
          enItems.forEach((ei) => {
            const k = `${ei.year}::${(ei.pageTitle || "").toLowerCase()}`;
            if (!existingTitles.has(k)) {
              existingTitles.add(k);
              combined.push(ei);
            }
          });
        }
      } catch { }
    }

    if (combined.length === 0 && state.briefing && state.briefing.history && Array.isArray(state.briefing.history.items)) {
      combined = state.briefing.history.items;
    }

    combined.sort((a, b) => {
      const aScore = (hasValidImage(a.imageUrl) ? 2 : 0) + (a.isSelected ? 1 : 0);
      const bScore = (hasValidImage(b.imageUrl) ? 2 : 0) + (b.isSelected ? 1 : 0);
      return bScore - aScore;
    });
    const prioritized = combined.slice(0, 30);

    state.liveHistory = prioritized;
    if (force) state.liveHistoryExtras = [];
    try {
      localStorage.setItem(cacheKey, JSON.stringify({
        dateKey: tk,
        fetchedAt: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
        items: prioritized,
        randomExtras: state.liveHistoryExtras || []
      }));
    } catch { }
  }

  async function loadMoreHistoryItems() {
    if (state.historyLoadingMore) return;
    state.historyLoadingMore = true;
    state.historyVisibleCount = Math.min(40, (state.historyVisibleCount || 14) + 8);
    showToast("Seçilmiş Wikipedia tarih maddeleri yükleniyor...");

    const fetchedExtras = [];
    const dayNum = Math.floor(Date.now() / 86400000);
    const catIdx = (dayNum + (state.historyCatOffset || 0)) % HISTORY_CAT_POOL.length;
    state.historyCatOffset = (state.historyCatOffset || 0) + 1;
    const targetCat = HISTORY_CAT_POOL[catIdx];

    try {
      const apiUrl = `https://tr.wikipedia.org/w/api.php?action=query&generator=categorymembers&gcmtitle=${encodeURIComponent(targetCat)}&gcmlimit=20&gcmnamespace=0&prop=extracts|pageimages|info&exintro=1&explaintext=1&exchars=260&piprop=thumbnail|original&pithumbsize=960&inprop=url&format=json&origin=*`;
      const res = await fetch(apiUrl);
      if (res.ok) {
        const j = await res.json();
        const pages = Object.values((j && j.query && j.query.pages) || {});
        const cleanCatLabel = targetCat.replace(/^Kategori:/, "").replace(/_/g, " ");
        const seenUrls = new Set([
          ...(state.liveHistory || []).map((x) => x.url),
          ...(state.liveHistoryExtras || []).map((x) => x.url)
        ]);
        const shuffled = seededShuffle(pages, `${todayKey()}#${state.historyCatOffset}`);
        for (const pg of shuffled) {
          if (fetchedExtras.length >= 6) break;
          const ext = (pg.extract || "").replace(/\s+/g, " ").trim();
          const pageUrl = pg.fullurl || `https://tr.wikipedia.org/?curid=${pg.pageid}`;
          if (!ext || ext.length < 85 || seenUrls.has(pageUrl)) continue;
          if (/^(Kategori|Liste|Şablon|Dosya|Wikipedia)/i.test(pg.title || "")) continue;
          const img = pickHighResWikiImage(pg);
          if (!img.imageUrl) continue;
          seenUrls.add(pageUrl);
          const sum = ext.length > 250 ? ext.slice(0, 247).replace(/\s+\S*$/, "") + "..." : ext;
          fetchedExtras.push({
            category: "Tarih & Genel Kültür",
            historyKind: cleanCatLabel,
            title: pg.title,
            summary: sum,
            source: `Wikipedia (${cleanCatLabel})`,
            pubDisplay: todayKey(),
            url: pageUrl,
            imageUrl: img.imageUrl,
            largeImageUrl: img.largeImageUrl,
            imageCaption: img.caption,
            pageTitle: pg.title
          });
        }
      }
    } catch { }

    if (fetchedExtras.length) {
      state.liveHistoryExtras = [...(state.liveHistoryExtras || []), ...fetchedExtras];
      const tk = todayKey();
      try {
        localStorage.setItem(`${LS_OTD_CACHE_PREFIX}${tk}`, JSON.stringify({
          dateKey: tk,
          fetchedAt: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
          items: state.liveHistory || [],
          randomExtras: state.liveHistoryExtras
        }));
      } catch { }
    } else {
      showToast("Bu tarih kategorisinde yeni görselli madde bulunamadı.");
    }
    state.historyLoadingMore = false;
    preserveScrollRender();
  }

  function getSeenFigureIds(excludeToday = true) {
    const tk = todayKey();
    const seen = new Set();
    try {
      const map = JSON.parse(localStorage.getItem(LS_SEEN_FIG_KEY) || "{}");
      Object.keys(map).forEach((dk) => {
        if (excludeToday && dk === tk) return;
        (map[dk] || []).forEach((id) => seen.add(id));
      });
    } catch { }
    return seen;
  }

  function recordSeenFigureToday(figId) {
    if (!figId) return;
    const tk = todayKey();
    try {
      const map = JSON.parse(localStorage.getItem(LS_SEEN_FIG_KEY) || "{}");
      const list = Array.isArray(map[tk]) ? map[tk] : [];
      if (!list.includes(figId)) list.push(figId);
      map[tk] = list;
      const keys = Object.keys(map).sort().slice(-30);
      const trimmed = {};
      keys.forEach((k) => { trimmed[k] = map[k]; });
      localStorage.setItem(LS_SEEN_FIG_KEY, JSON.stringify(trimmed));
    } catch { }
  }

  function pickFigurePortraitUrl(sumJson, queryPg) {
    const candidates = [
      sumJson && sumJson.originalimage,
      queryPg && queryPg.thumbnail,
      queryPg && queryPg.original,
      sumJson && sumJson.thumbnail
    ];
    for (const c of candidates) {
      if (!c || !c.source) continue;
      const u = String(c.source).trim();
      const low = u.toLowerCase();
      if (/(\.svg(\?|$)|flag_of_|coat_of_arms|emblem_of|seal_of|commons-logo|map_of|locator|blank_|placeholder|avatar|sprite)/i.test(low)) continue;
      const w = Number(c.width || 0);
      const h = Number(c.height || 0);
      if (w > 0 && w < 320) continue;
      if (w > 4200 || (h > 0 && h < 220)) continue;
      return u;
    }
    return "";
  }

  function extractWikiSectionSnippet(extractText, headingRegex, maxLen = 360) {
    if (!extractText) return "";
    const parts = String(extractText).split(/\n={2,3}\s*([^=\n]+?)\s*={2,3}\n/);
    for (let i = 1; i < parts.length; i += 2) {
      const hTitle = (parts[i] || "").trim();
      const body = (parts[i + 1] || "").trim();
      if (headingRegex.test(hTitle) && body.length > 55) {
        const clean = body.replace(/\[[^\]]*\]/g, "").replace(/\s+/g, " ").trim();
        const sents = clean.match(/[^.!?]+[.!?]+(?:\s|$)/g) || [clean];
        let out = "";
        for (let j = 0; j < Math.min(3, sents.length); j++) {
          const cand = (out ? out + " " : "") + sents[j].trim();
          if (cand.length <= maxLen || j === 0) out = cand;
          else break;
        }
        return out.length > maxLen ? out.slice(0, maxLen - 3).replace(/\s+\S*$/, "") + "..." : out;
      }
    }
    return "";
  }

  function toFigureDossierObj(fig) {
    if (!fig) return null;
    const isScholar = Array.isArray(fig.tags) && fig.tags.includes("bilim_kultur") && !fig.tags.includes("komutanlar");
    return {
      id: `fig_${fig.id}`,
      category: isScholar ? "Tarih & Bilim İnsanı" : "Tarihi Şahsiyet",
      title: fig.name,
      era: fig.era || "",
      period: fig.years || "",
      geography: fig.realm || "",
      howItStarted: fig.liveBio || `${fig.name} (${fig.years}), ${fig.role}.`,
      turningPoint: (fig.milestones || []).join(" "),
      fascinatingDetails: [
        fig.liveLegacy || fig.legacy || "",
        fig.liveDeath || fig.death || ""
      ].filter(Boolean),
      sourcesCited: "Türkçe Wikipedia Biyografi Kaydı",
      links: [{ label: "Wikipedia'da Devamını Oku", url: fig.wikiUrl || `https://tr.wikipedia.org/wiki/${encodeURIComponent(fig.wikiTitle || fig.name)}` }],
      imageUrl: fig.imageUrl || ""
    };
  }

  async function selectActiveFigure(advanceNext = false) {
    const catalog = STATIC.historicalFiguresCatalog || [];
    if (!catalog.length) return;
    if (advanceNext) state.figureOffset = (state.figureOffset || 0) + 1;

    const filter = state.figureFilter || "all";
    let pool = filter === "all"
      ? catalog
      : catalog.filter((f) => Array.isArray(f.tags) && f.tags.includes(filter));
    if (!pool.length) pool = catalog;

    const tk = todayKey();
    const priorSeen = getSeenFigureIds(!advanceNext);
    if (advanceNext && state.activeFigure && state.activeFigure.id) {
      priorSeen.add(state.activeFigure.id);
    }

    const unseen = pool.filter((f) => !priorSeen.has(f.id));
    const candidateList = unseen.length ? unseen : pool;
    const ordered = seededShuffle(candidateList, `${tk}#fig#${filter}`);
    const chosen = ordered[(state.figureOffset || 0) % ordered.length] || pool[0];
    recordSeenFigureToday(chosen.id);

    // Check today's figure cache map first
    const cacheKey = `${LS_FIG_CACHE_PREFIX}${tk}`;
    let cacheMap = {};
    try { cacheMap = JSON.parse(localStorage.getItem(cacheKey) || "{}"); } catch { }

    if (cacheMap[chosen.id] && cacheMap[chosen.id].liveBio) {
      state.activeFigure = Object.assign({}, chosen, cacheMap[chosen.id]);
      state.figureLoading = false;
      return;
    }

    state.activeFigure = Object.assign({}, chosen, {
      imageUrl: "",
      wikiUrl: `https://tr.wikipedia.org/wiki/${encodeURIComponent(chosen.wikiTitle)}`,
      liveBio: `${chosen.name} (${chosen.years}), ${chosen.role}. Wikipedia biyografi özeti yükleniyor...`,
      liveLegacy: "",
      liveDeath: ""
    });
    state.figureLoading = true;
    await fetchLiveFigureDetails(chosen);
  }

  async function fetchLiveFigureDetails(fig) {
    if (!fig) return;
    const tk = todayKey();
    const wikiSlug = encodeURIComponent(fig.wikiTitle || fig.name);
    let sumJson = null;
    let queryPg = null;

    await Promise.all([
      fetch(`https://tr.wikipedia.org/api/rest_v1/page/summary/${wikiSlug}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => { sumJson = j; })
        .catch(() => { }),
      fetch(`https://tr.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(String(fig.wikiTitle || fig.name).replace(/_/g, " "))}&prop=extracts|pageimages|info&explaintext=1&exsectionformat=wiki&piprop=thumbnail|original&pithumbsize=960&inprop=url&format=json&origin=*`)
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          const pages = j && j.query && j.query.pages ? Object.values(j.query.pages) : [];
          if (pages.length && !pages[0].missing) queryPg = pages[0];
        })
        .catch(() => { })
    ]);

    const imgUrl = pickFigurePortraitUrl(sumJson, queryPg);
    const liveUrl = (sumJson && sumJson.content_urls && sumJson.content_urls.desktop && sumJson.content_urls.desktop.page)
      || (queryPg && queryPg.fullurl)
      || `https://tr.wikipedia.org/wiki/${wikiSlug}`;

    let rawIntro = (sumJson && sumJson.extract) ? String(sumJson.extract).replace(/\s+/g, " ").trim() : "";
    if (rawIntro) {
      const sents = rawIntro.match(/[^.!?]+[.!?]+(?:\s|$)/g) || [rawIntro];
      let built = "";
      for (let i = 0; i < Math.min(3, sents.length); i++) {
        const cand = (built ? built + " " : "") + sents[i].trim();
        if (cand.length <= 340 || i === 0) built = cand;
        else break;
      }
      rawIntro = built.length > 340 ? built.slice(0, 337).replace(/\s+\S*$/, "") + "..." : built;
    }

    const fullExt = (queryPg && queryPg.extract) || "";
    const liveLegacy = extractWikiSectionSnippet(fullExt, /(miras|etki|katk|eser|değerlendirme|bilim|mimari|önemi)/i, 360);
    const liveDeath = extractWikiSectionSnippet(fullExt, /(ölüm|vefat|son yıllar|sonrası|defni)/i, 340);

    const enriched = {
      imageUrl: imgUrl,
      wikiUrl: liveUrl,
      wikiDesc: (sumJson && sumJson.description) || fig.role,
      liveBio: rawIntro || `${fig.name} (${fig.years}), ${fig.role} olarak ${fig.realm} coğrafyasında tarihî iz bıraktı.`,
      liveLegacy,
      liveDeath
    };

    if (state.activeFigure && state.activeFigure.id === fig.id) {
      state.activeFigure = Object.assign({}, state.activeFigure, enriched);
    }
    state.figureLoading = false;

    try {
      const cacheKey = `${LS_FIG_CACHE_PREFIX}${tk}`;
      const existing = JSON.parse(localStorage.getItem(cacheKey) || "{}");
      existing[fig.id] = enriched;
      localStorage.setItem(cacheKey, JSON.stringify(existing));
    } catch { }

    if ((state.activeCat === "tarih_kultur" && state.historySubMode === "figures") || isReelsModeActive()) {
      preserveScrollRender();
    }
  }

  function buildFigureMiniQuiz(fig) {
    const catalog = STATIC.historicalFiguresCatalog || [];
    if (!fig || catalog.length < 4) return null;
    const seed = hashSeed(`${todayKey()}#figq#${fig.id}`);
    const others = seededShuffle(catalog.filter((c) => c.id !== fig.id), `${todayKey()}#fdist#${fig.id}`);
    const mode = seed % 3;

    if (mode === 0 && fig.milestones && fig.milestones.length) {
      const cleanMs = (s) => String(s || "").split(":")[0].trim();
      const target = cleanMs(fig.milestones[0]);
      const wrongs = others.filter((o) => o.milestones && o.milestones.length).slice(0, 3).map((o) => cleanMs(o.milestones[0]));
      if (target && wrongs.length === 3) {
        const opts = seededShuffle([target, ...wrongs], `${fig.id}#mopts`);
        return {
          id: `figq_m_${fig.id}`,
          q: `Hatırlıyor musun? Yukarıdaki bilgiler ışığında "${fig.name}" ile doğrudan özdeşleşen tarihî gelişme hangisidir?`,
          options: opts,
          answer: opts.indexOf(target),
          exp: `${fig.milestones[0]}`
        };
      }
    }

    if (mode === 1 && fig.realm) {
      const target = fig.realm;
      const wrongs = others.filter((o) => o.realm && o.realm !== target).slice(0, 3).map((o) => o.realm);
      if (wrongs.length === 3) {
        const opts = seededShuffle([target, ...wrongs], `${fig.id}#ropts`);
        return {
          id: `figq_r_${fig.id}`,
          q: `Hatırlıyor musun? ${fig.name} (${fig.years}) başlıca nerelere hükmetti veya nerede öne çıktı?`,
          options: opts,
          answer: opts.indexOf(target),
          exp: `${fig.name}, ${fig.realm} çevresindeki faaliyetleriyle tanınır.`
        };
      }
    }

    const eraPool = [...new Set(catalog.map((c) => c.era).filter((e) => e && e !== fig.era))];
    const wrongEras = seededShuffle(eraPool, `${fig.id}#eopts`).slice(0, 3);
    if (wrongEras.length === 3) {
      const opts = seededShuffle([fig.era, ...wrongEras], `${fig.id}#eord`);
      return {
        id: `figq_e_${fig.id}`,
        q: `Hatırlıyor musun? ${fig.name} hangi tarihî dönemde yaşamıştır?`,
        options: opts,
        answer: opts.indexOf(fig.era),
        exp: `${fig.name}, ${fig.era} (${fig.years}) döneminde yaşamış ${fig.role} olarak bilinir.`
      };
    }
    return null;
  }

  function renderTarihFiguresView() {
    if (!state.activeFigure) {
      selectActiveFigure(false);
    }
    const fig = state.activeFigure;
    const isScholar = fig && Array.isArray(fig.tags) && fig.tags.includes("bilim_kultur") && !fig.tags.includes("komutanlar");
    const dossierId = fig ? `fig_${fig.id}` : "";
    const isFav = dossierId ? isDossierSaved(dossierId) : false;
    const isRead = dossierId ? isCardReadToday(dossierId) : false;
    const hasImg = fig && hasValidImage(fig.imageUrl);
    const quiz = fig ? buildFigureMiniQuiz(fig) : null;
    const pickedQuiz = fig && state.figureQuizAnswers ? state.figureQuizAnswers[fig.id] : undefined;

    const filterBtns = [
      { id: "all", label: "Tümü" },
      { id: "turk_osmanli", label: "Türk & Osmanlı" },
      { id: "dunya", label: "Dünya Tarihi" },
      { id: "komutanlar", label: "Komutanlar" },
      { id: "bilim_kultur", label: "Bilim & Kültür" }
    ];

    const subModeBar = `
      <div class="tarih-mode-switch" role="tablist" aria-label="Tarih görünümü">
        <button class="tarih-mode-btn ${state.historySubMode === "figures" ? "active" : ""}" data-hist-sub="figures">Tarihi Şahsiyetler</button>
        <button class="tarih-mode-btn ${state.historySubMode === "otd" ? "active" : ""}" data-hist-sub="otd">Tarihte Bugün</button>
      </div>
    `;

    if (!fig) {
      return `<section class="section-block">${subModeBar}<div class="empty-box">Tarih figürü yükleniyor...</div></section>`;
    }

    return `
      <section class="section-block" style="margin-bottom:18px;">
        ${subModeBar}

        <div class="filter-pills" style="margin-bottom:12px;">
          ${filterBtns.map((fb) => `
            <button class="filter-pill ${state.figureFilter === fb.id ? "active" : ""}" data-fig-filter="${fb.id}">${escapeHtml(fb.label)}</button>
          `).join("")}
        </div>

        <article class="bio-card ${isRead ? "is-read" : ""}">
          <div class="bio-portrait-stage ${hasImg ? "" : "no-img"}">
            ${hasImg ? `
              <div class="bio-portrait-blur" style="background-image:url('${escapeHtml(fig.imageUrl)}');"></div>
              <img class="bio-portrait-img" src="${escapeHtml(fig.imageUrl)}" alt="${escapeHtml(fig.name)}" loading="eager" decoding="async" referrerpolicy="no-referrer" onload="if(this.naturalWidth<260||this.naturalHeight<200){this.closest('.bio-portrait-stage').classList.add('no-img');this.remove();return;}this.classList.add('loaded');" onerror="this.closest('.bio-portrait-stage').classList.add('no-img');this.remove();" />
            ` : `
              <div class="bio-portrait-fallback">
                <span>${escapeHtml(fig.era)}</span>
              </div>
            `}
            <div class="bio-portrait-badges">
              <span class="pill pill-accent" style="background:rgba(15,23,42,0.74); color:#FDE68A; border:1px solid rgba(253,230,138,0.3);">${escapeHtml(fig.era)}</span>
              <span class="pill" style="background:rgba(15,23,42,0.74); color:#E2E8F0;">Günün Figürü · ${todayKey()}</span>
            </div>
            <div class="bio-portrait-actions">
              <button class="bio-icon-btn ${isFav ? "active" : ""}" data-fav-figure="${escapeHtml(fig.id)}" title="Kaydet (Yer İmi)" aria-label="Kaydet">
                ${isFav ? SVG_BOOKMARK_FILLED : SVG_BOOKMARK}
              </button>
              <button class="bio-icon-btn ${isRead ? "active" : ""}" data-read-key="${escapeHtml(dossierId)}" title="Okundu İşaretle" aria-label="Okundu">
                ${SVG_CHECK}
              </button>
            </div>
          </div>

          <div class="bio-card-body">
            <div class="bio-identity">
              <h2 class="bio-name">${escapeHtml(fig.name)}</h2>
              <div class="bio-meta-line">${escapeHtml(fig.years)} · ${escapeHtml(fig.wikiDesc || fig.role)}</div>
            </div>

            <div class="bio-section">
              <div class="bio-sec-lbl">Kısa Hayat Hikayesi</div>
              <p class="bio-sec-text ${state.figureLoading ? "is-loading" : ""}">${escapeHtml(fig.liveBio || "")}</p>
            </div>

            <div class="bio-section bio-realm-box">
              <div class="bio-sec-lbl">${isScholar ? "Çalışma Merkezleri & Etki Alanı" : "Nerelere Hükmetti & Etki Alanı"}</div>
              <p class="bio-sec-text" style="margin:0;">${escapeHtml(fig.realm)}</p>
            </div>

            <div class="bio-section">
              <div class="bio-sec-lbl">${isScholar ? "Önemli Katkıları & Dönüm Noktaları" : "Kimlerle Savaştı & Dönüm Noktaları"}</div>
              <ul class="bio-bullets">
                ${(fig.milestones || []).map((m) => `<li>${escapeHtml(m)}</li>`).join("")}
              </ul>
            </div>

            <div class="bio-accordions">
              <details class="bio-accordion">
                <summary>
                  <span>Neler Yaptı / Mirası</span>
                  <span class="bio-acc-chev">▾</span>
                </summary>
                <div class="bio-acc-body">
                  <p style="margin:0 0 8px;">${escapeHtml(fig.legacy)}</p>
                  ${fig.liveLegacy ? `<p class="bio-wiki-extra"><strong>Wikipedia Notu:</strong> ${escapeHtml(fig.liveLegacy)}</p>` : ""}
                </div>
              </details>

              <details class="bio-accordion">
                <summary>
                  <span>Ölümü ve Sonrası</span>
                  <span class="bio-acc-chev">▾</span>
                </summary>
                <div class="bio-acc-body">
                  <p style="margin:0 0 8px;">${escapeHtml(fig.death)}</p>
                  ${fig.liveDeath ? `<p class="bio-wiki-extra"><strong>Wikipedia Notu:</strong> ${escapeHtml(fig.liveDeath)}</p>` : ""}
                </div>
              </details>
            </div>

            <div class="bio-footer-actions">
              <button class="btn btn-accent" id="nextFigureBtn" style="flex:1; min-height:44px; justify-content:center;">
                Başka Bir İsim Getir →
              </button>
              <a class="btn" href="${escapeHtml(fig.wikiUrl)}" target="_blank" rel="noopener noreferrer" style="min-height:44px;">
                Wikipedia'da Devamını Oku ${SVG_ARROW_NE}
              </a>
            </div>
          </div>
        </article>

        ${quiz ? `
          <div class="card bio-quiz-card" style="margin-top:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
              <span class="tag tag-accent">Hızlı Kontrol · Hatırlıyor musun?</span>
              <span class="section-sub">${escapeHtml(fig.name)}</span>
            </div>
            <h3 class="card-title" style="margin-bottom:10px; font-size:1rem;">${escapeHtml(quiz.q)}</h3>
            <div class="quiz-options">
              ${quiz.options.map((opt, oIdx) => {
                let cls = "quiz-option";
                if (pickedQuiz !== undefined) {
                  if (oIdx === quiz.answer) cls += " correct";
                  else if (oIdx === pickedQuiz) cls += " wrong";
                }
                return `<button class="${cls}" data-figquiz-id="${escapeHtml(fig.id)}" data-figquiz-opt="${oIdx}" ${pickedQuiz !== undefined ? "disabled" : ""}>${String.fromCharCode(65 + oIdx)}) ${escapeHtml(opt)}</button>`;
              }).join("")}
            </div>
            ${pickedQuiz !== undefined ? `
              <div class="sheet-section" style="margin-top:10px;">
                <strong>${pickedQuiz === quiz.answer ? "Doğru." : `Doğru Cevap: ${String.fromCharCode(65 + quiz.answer)})`}</strong> ${escapeHtml(quiz.exp)}
              </div>` : ""}
          </div>` : ""}
      </section>
    `;
  }

  const EN_TRIVIAL_STOPWORDS = new Set([
    "about", "after", "again", "against", "almost", "along", "already", "also", "although", "always",
    "among", "another", "around", "because", "became", "become", "before", "being", "below", "between",
    "beyond", "billion", "both", "could", "country", "countries", "currently", "during", "early", "either",
    "enough", "every", "first", "former", "found", "further", "general", "government", "great", "group",
    "having", "however", "important", "including", "instead", "known", "large", "later", "least", "local",
    "major", "making", "million", "month", "months", "might", "never", "night", "often", "other", "others",
    "people", "percent", "place", "point", "possible", "public", "quite", "rather", "recent", "recently",
    "right", "several", "should", "since", "small", "something", "sometimes", "south", "north", "state",
    "states", "still", "such", "taken", "their", "there", "these", "thing", "think", "third", "those",
    "though", "three", "through", "today", "together", "under", "until", "using", "water", "where",
    "whether", "which", "while", "whose", "within", "without", "woman", "women", "world", "would", "years",
    "trump", "biden", "putin", "reuters", "bbcnews", "guardian", "monday", "tuesday", "wednesday",
    "thursday", "friday", "saturday", "sunday", "january", "february", "march", "april", "august",
    "september", "october", "november", "december"
  ]);

  function getPreviousDaysSeenWords(excludeToday = true) {
    const tk = todayKey();
    const seen = new Set();
    try {
      const map = JSON.parse(localStorage.getItem(LS_SEEN_EN_KEY) || "{}");
      Object.keys(map).forEach((dk) => {
        if (excludeToday && dk === tk) return;
        (map[dk] || []).forEach((w) => seen.add(String(w).toLowerCase()));
      });
    } catch { }
    return seen;
  }

  function recordSeenEnWordsToday(words) {
    const tk = todayKey();
    try {
      const map = JSON.parse(localStorage.getItem(LS_SEEN_EN_KEY) || "{}");
      const set = new Set(map[tk] || []);
      (words || []).forEach((w) => {
        if (w && w.word) set.add(w.word.toLowerCase());
      });
      map[tk] = Array.from(set);
      localStorage.setItem(LS_SEEN_EN_KEY, JSON.stringify(map));
    } catch { }
  }

  async function enrichEnglishWordsAsync(enObj, tk) {
    if (!enObj || !enObj.words || !enObj.words.length) return;
    let updatedAny = false;
    await Promise.all(enObj.words.map(async (wObj) => {
      if (wObj.dictEnriched) return;
      try {
        const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(wObj.word)}`);
        if (res.ok) {
          const data = await res.json();
          const entry = Array.isArray(data) ? data[0] : null;
          if (entry) {
            const ph = (entry.phonetics || []).find((p) => p.text) || {};
            const aud = (entry.phonetics || []).find((p) => p.audio && /^https?:\/\//i.test(p.audio)) || {};
            const m0 = (entry.meanings || [])[0] || {};
            const defObj = (m0.definitions || [])[0] || {};
            wObj.phonetic = entry.phonetic || ph.text || "";
            wObj.audioUrl = aud.audio || "";
            wObj.pos = m0.partOfSpeech || "";
            wObj.enDef = defObj.definition || "";
            if (defObj.example) wObj.example = defObj.example;
            wObj.dictEnriched = true;
            updatedAny = true;
          }
        }
      } catch { }

      if (!wObj.tr || wObj.tr === "haber terimi") {
        try {
          const trRes = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(wObj.word)}&langpair=en|tr`);
          if (trRes.ok) {
            const trJson = await trRes.json();
            const txt = trJson && trJson.responseData && trJson.responseData.translatedText;
            if (txt && txt.toLowerCase() !== wObj.word.toLowerCase()) {
              wObj.tr = txt;
              updatedAny = true;
            }
          }
        } catch { }
      }
    }));

    if (updatedAny) {
      try {
        localStorage.setItem(`${LS_EN_CACHE_PREFIX}${tk}`, JSON.stringify({
          dateKey: tk,
          setOffset: state.enSetOffset,
          article: enObj.article,
          words: enObj.words
        }));
      } catch { }
      if (state.activeNav === "vocab" || (isReelsModeActive() && (state.activeCat === "ingilizce" || state.activeCat === "all"))) {
        preserveScrollRender();
      }
    }
  }

  function initDailyEnglishSet(forceNextSet = false) {
    const tk = todayKey();
    const cacheKey = `${LS_EN_CACHE_PREFIX}${tk}`;
    if (!forceNextSet) {
      try {
        const raw = localStorage.getItem(cacheKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.dateKey === tk && Array.isArray(parsed.words) && parsed.words.length >= 5) {
            state.enSetOffset = parsed.setOffset || 0;
            state.liveEnglish = { article: parsed.article, words: parsed.words };
            autoCollectTodayEnglishVocab();
            enrichEnglishWordsAsync(state.liveEnglish, tk);
            return;
          }
        }
      } catch { }
    } else {
      state.enSetOffset = (state.enSetOffset || 0) + 1;
    }

    const b = state.briefing;
    const lex = STATIC.englishNewsLexicon || {};
    const allEnArticles = [];
    if (b && b.englishSources) {
      b.englishSources.forEach((s) => { if (s.ok && s.items) allEnArticles.push(...s.items); });
    }
    if (b && b.gundem && b.gundem.items) {
      b.gundem.items.forEach((it) => {
        if (it.region === "dunya" && !/[çğıöşüÇĞİÖŞÜ]/.test(it.title || "")) {
          allEnArticles.push(it);
        }
      });
    }

    const seenWords = getPreviousDaysSeenWords(!forceNextSet);
    if (forceNextSet && state.liveEnglish && state.liveEnglish.words) {
      state.liveEnglish.words.forEach((w) => seenWords.add(w.word.toLowerCase()));
    }

    const normalizeWord = (tok) => {
      if (lex[tok]) return tok;
      if (tok.endsWith("ies") && lex[tok.slice(0, -3) + "y"]) return tok.slice(0, -3) + "y";
      if (tok.endsWith("ied") && lex[tok.slice(0, -3) + "y"]) return tok.slice(0, -3) + "y";
      if (tok.endsWith("s") && lex[tok.slice(0, -1)]) return tok.slice(0, -1);
      if (tok.endsWith("es") && lex[tok.slice(0, -2)]) return tok.slice(0, -2);
      if (tok.endsWith("ed") && lex[tok.slice(0, -2)]) return tok.slice(0, -2);
      if (tok.endsWith("ed") && lex[tok.slice(0, -1)]) return tok.slice(0, -1);
      if (tok.endsWith("ing") && lex[tok.slice(0, -3)]) return tok.slice(0, -3);
      if (tok.endsWith("ing") && lex[tok.slice(0, -3) + "e"]) return tok.slice(0, -3) + "e";
      if (tok.endsWith("ly") && lex[tok.slice(0, -2)]) return tok.slice(0, -2);
      return tok;
    };

    const candidates = [];
    const candSeen = new Set();
    allEnArticles.forEach((art) => {
      const txt = `${art.title || ""} ${art.summary || ""}`;
      const sentences = txt.split(/(?<=[.!?])\s+/).filter(Boolean);
      const rawTokens = txt.toLowerCase().match(/[a-z]{5,}/g) || [];
      rawTokens.forEach((tok) => {
        if (EN_TRIVIAL_STOPWORDS.has(tok)) return;
        const base = normalizeWord(tok);
        if (EN_TRIVIAL_STOPWORDS.has(base) || seenWords.has(base) || candSeen.has(base)) return;
        // Prefer words with bilingual entry first, otherwise clean >=6 char authentic news terms
        if (!lex[base] && base.length < 6) return;
        candSeen.add(base);
        const newsSentence = sentences.find((s) => new RegExp(`\\b${tok}\\b`, "i").test(s)) || art.title;
        candidates.push({
          word: base,
          surface: tok,
          tr: lex[base] ? lex[base].tr : "",
          newsSentence,
          example: lex[base] ? lex[base].example : newsSentence,
          source: art.source || "BBC / Guardian",
          articleUrl: art.url || "",
          articleRef: art,
          priority: lex[base] ? 1 : 2
        });
      });
    });

    const knownLive = seededShuffle(candidates.filter((c) => c.priority === 1), `${tk}#enKnown#${state.enSetOffset}`);
    const novelLive = seededShuffle(candidates.filter((c) => c.priority === 2), `${tk}#enNovel#${state.enSetOffset}`);
    const selected = [...knownLive.slice(0, 5), ...novelLive.slice(0, 2), ...knownLive.slice(5, 8)].slice(0, 7);

    // Date-seeded fallback fill ONLY from unseen words if feeds yielded fewer than 6 unseen words
    if (selected.length < 6) {
      const lexKeys = seededShuffle(Object.keys(lex).filter((k) => !seenWords.has(k) && !candSeen.has(k)), `${tk}#lexFill#${state.enSetOffset}`);
      for (const lk of lexKeys) {
        if (selected.length >= 6) break;
        selected.push({
          word: lk,
          surface: lk,
          tr: lex[lk].tr,
          newsSentence: lex[lk].example,
          example: lex[lk].example,
          source: "İngilizce Haber Sözlüğü",
          articleUrl: allEnArticles[0] ? allEnArticles[0].url : "",
          articleRef: allEnArticles[0] || null
        });
      }
    }

    const leadArticle = (selected[0] && selected[0].articleRef) || allEnArticles[0] || {
      category: "İngilizce Pratiği",
      title: "Günün Seçilmiş İngilizce Kelimeleri",
      summary: "Canlı küresel haber başlıklarından günlük kelime çalışması.",
      source: "BBC / The Guardian",
      url: "https://www.bbc.com/news/world",
      imageUrl: ""
    };

    const cleanWords = selected.map(({ articleRef, priority, ...rest }) => rest);
    state.liveEnglish = { article: leadArticle, words: cleanWords };
    recordSeenEnWordsToday(cleanWords);

    try {
      localStorage.setItem(cacheKey, JSON.stringify({
        dateKey: tk,
        setOffset: state.enSetOffset,
        article: leadArticle,
        words: cleanWords
      }));
    } catch { }

    autoCollectTodayEnglishVocab();
    enrichEnglishWordsAsync(state.liveEnglish, tk);
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function speakEnglish(text, audioUrl = "") {
    if (audioUrl && /^https?:\/\//i.test(audioUrl)) {
      try {
        const audio = new Audio(audioUrl);
        audio.play().catch(() => { });
        return;
      } catch { }
    }
    if (!("speechSynthesis" in window)) {
      showToast("Tarayıcınız sesli telaffuzu desteklemiyor.");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  }

  function readLocalArray(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  async function loadUserProgress() {
    const lsUser = (() => {
      try { return JSON.parse(localStorage.getItem(LS_USER_KEY) || "{}"); } catch { return {}; }
    })();
    const lsSaved = readLocalArray(LS_SAVED_KEY);
    const lsDossiers = readLocalArray(LS_DOSSIERS_KEY);
    const lsNotes = readLocalArray(LS_NOTES_KEY);
    const lsVocab = readLocalArray(LS_VOCAB_KEY);
    const lsConcepts = readLocalArray(LS_CONCEPTS_KEY);

    try {
      const res = await fetch("api/user");
      if (res.ok) {
        const remote = await res.json();
        state.user = Object.assign({}, state.user, remote);
      } else {
        state.user = Object.assign({}, state.user, lsUser);
      }
    } catch {
      state.user = Object.assign({}, state.user, lsUser);
    }

    if (!state.user.streak) state.user.streak = { count: 0, activeDays: [] };
    if (!Array.isArray(state.user.streak.activeDays)) state.user.streak.activeDays = [];
    if (!state.user.dailyChecklist) state.user.dailyChecklist = {};
    if (!state.user.readCards) state.user.readCards = {};
    if (!state.user.dailyQuiz) state.user.dailyQuiz = {};
    if (!state.user.bottomMiniQuiz) state.user.bottomMiniQuiz = {};
    if (!Array.isArray(state.user.savedItems)) state.user.savedItems = [];
    if (!Array.isArray(state.user.savedDossiers)) state.user.savedDossiers = [];
    if (!Array.isArray(state.user.notes)) state.user.notes = [];
    if (!Array.isArray(state.user.vocabNotebook)) state.user.vocabNotebook = [];
    if (!Array.isArray(state.user.conceptNotebook)) state.user.conceptNotebook = [];

    const savedUrls = new Set(state.user.savedItems.map((i) => i.url));
    lsSaved.forEach((item) => {
      if (item && item.url && !savedUrls.has(item.url)) {
        savedUrls.add(item.url);
        state.user.savedItems.push(item);
      }
    });

    const savedDossierIds = new Set(state.user.savedDossiers.map((d) => d.id));
    lsDossiers.forEach((d) => {
      if (d && d.id && !savedDossierIds.has(d.id)) {
        savedDossierIds.add(d.id);
        state.user.savedDossiers.push(d);
      }
    });

    const noteIds = new Set(state.user.notes.map((n) => n.id));
    lsNotes.forEach((n) => {
      if (n && n.id && !noteIds.has(n.id)) {
        noteIds.add(n.id);
        state.user.notes.push(n);
      }
    });

    const vocabWords = new Set(state.user.vocabNotebook.map((v) => v.word));
    lsVocab.forEach((v) => {
      if (v && v.word && !vocabWords.has(v.word)) {
        vocabWords.add(v.word);
        state.user.vocabNotebook.push(v);
      }
    });

    const conceptIds = new Set(state.user.conceptNotebook.map((c) => c.id));
    lsConcepts.forEach((c) => {
      if (c && c.id && !conceptIds.has(c.id)) {
        conceptIds.add(c.id);
        state.user.conceptNotebook.push(c);
      }
    });

    // Ensure all existing vocab & concepts have SRS fields (1, 3, 7, 14, 30 day intervals)
    const tk = todayKey();
    state.user.vocabNotebook.forEach((v) => {
      if (typeof v.srsLevel !== "number") v.srsLevel = 0;
      if (!v.nextReviewDate) v.nextReviewDate = tk;
    });
    state.user.conceptNotebook.forEach((c) => {
      if (typeof c.srsLevel !== "number") c.srsLevel = 0;
      if (!c.nextReviewDate) c.nextReviewDate = tk;
    });

    recalcStreak();
    syncLocalStorage();
    updateProgressHeader();
  }

  function syncLocalStorage() {
    localStorage.setItem(LS_USER_KEY, JSON.stringify(state.user));
    localStorage.setItem(LS_SAVED_KEY, JSON.stringify(state.user.savedItems));
    localStorage.setItem(LS_DOSSIERS_KEY, JSON.stringify(state.user.savedDossiers));
    localStorage.setItem(LS_NOTES_KEY, JSON.stringify(state.user.notes));
    localStorage.setItem(LS_VOCAB_KEY, JSON.stringify(state.user.vocabNotebook));
    localStorage.setItem(LS_CONCEPTS_KEY, JSON.stringify(state.user.conceptNotebook));
  }

  async function saveUserProgress() {
    recalcStreak();
    syncLocalStorage();
    updateProgressHeader();
    try {
      await fetch("api/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state.user)
      });
    } catch { }
  }

  function recalcStreak() {
    const active = new Set(state.user.streak.activeDays || []);
    let count = 0;
    const d = new Date();
    while (true) {
      const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if (active.has(k)) {
        count++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    state.user.streak.count = count;
  }

  function isCardReadToday(key) {
    const list = state.user.readCards[todayKey()] || [];
    return list.includes(key);
  }

  function isReelsModeActive() {
    if (state.activeNav === "gundem") return true;
    if (state.activeNav === "feed") {
      if (state.activeCat === "tarih_kultur" && state.historySubMode === "figures") return false;
      return true;
    }
    return false;
  }

  function pulseButton(btnEl) {
    if (!btnEl) return;
    btnEl.classList.remove("is-pop");
    void btnEl.offsetWidth;
    btnEl.classList.add("is-pop");
    if (navigator.vibrate) {
      try { navigator.vibrate(12); } catch { }
    }
  }

  function toggleCardRead(key, sourceBtn = null) {
    const tk = todayKey();
    if (!Array.isArray(state.user.readCards[tk])) state.user.readCards[tk] = [];
    const list = state.user.readCards[tk];
    let nowRead = false;
    if (list.includes(key)) {
      state.user.readCards[tk] = list.filter((x) => x !== key);
      nowRead = false;
    } else {
      list.push(key);
      nowRead = true;
      if (!state.user.streak.activeDays.includes(tk)) {
        state.user.streak.activeDays.push(tk);
      }
    }
    saveUserProgress();
    if (isReelsModeActive()) {
      pulseButton(sourceBtn);
      document.querySelectorAll("[data-read-key]").forEach((b) => {
        if (b.dataset.readKey === key) b.classList.toggle("active", nowRead);
      });
      if (nowRead) showToast("Okundu olarak işaretlendi.");
      return;
    }
    render();
  }

  function countTodayBriefingCards() {
    if (!state.briefing || !state.briefing.sections) return { read: 0, total: 0 };
    const b = state.briefing;
    const keys = new Set();

    // Count daily briefing cards (up to 3 per source in overview + history + english)
    Object.keys(b.sections).forEach((cat) => {
      ((b.clusters && b.clusters[cat]) || []).slice(0, 3).forEach((c) => {
        (c.angles || []).forEach((a) => keys.add(cardKey(a)));
      });
      (b.sections[cat] || []).forEach((s) => {
        (s.items || []).slice(0, 3).forEach((it) => keys.add(cardKey(it)));
      });
    });
    if (b.history && b.history.items) {
      b.history.items.slice(0, 3).forEach((it) => keys.add(cardKey(it)));
    }
    const readToday = new Set(state.user.readCards[todayKey()] || []);
    let readCount = 0;
    keys.forEach((k) => { if (readToday.has(k)) readCount++; });
    // Also include any extra cards read from expanded tabs
    const total = Math.max(keys.size, 1);
    const displayRead = Math.max(readCount, readToday.size);
    return { read: displayRead, total: Math.max(total, displayRead) };
  }

  function updateProgressHeader() {
    const stats = countTodayBriefingCards();
    const pct = stats.total > 0 ? Math.min(100, Math.round((stats.read / stats.total) * 100)) : 0;
    const textEl = document.getElementById("readProgressText");
    const fillEl = document.getElementById("readProgressFill");
    const streakEl = document.getElementById("streakCounter");

    if (textEl) textEl.textContent = `${stats.read} / ${stats.total} okundu (%${pct})`;
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (streakEl) streakEl.textContent = `${state.user.streak.count || 0} gün seri`;
  }

  function updateBottomNav() {
    const nav = document.getElementById("bottomNav");
    if (!nav) return;
    nav.querySelectorAll("[data-bnav]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.bnav === state.activeNav);
    });
    const dueBadge = document.getElementById("bnavDueBadge");
    const savedBadge = document.getElementById("bnavSavedBadge");
    const { totalDue } = getDueSrsSummary();
    const totalSaved =
      (state.user.savedItems ? state.user.savedItems.length : 0) +
      (state.user.savedDossiers ? state.user.savedDossiers.length : 0) +
      (state.user.notes ? state.user.notes.length : 0);
    if (dueBadge) {
      dueBadge.textContent = String(totalDue);
      dueBadge.classList.toggle("hidden", totalDue === 0);
    }
    if (savedBadge) {
      savedBadge.textContent = String(totalSaved);
      savedBadge.classList.toggle("hidden", totalSaved === 0);
    }
  }

  function isItemSaved(url) {
    return state.user.savedItems.some((i) => i.url === url);
  }

  function toggleSaveItem(item, sourceBtn = null) {
    if (!item || !item.url) return;
    let nowSaved = false;
    if (isItemSaved(item.url)) {
      state.user.savedItems = state.user.savedItems.filter((i) => i.url !== item.url);
      nowSaved = false;
      showToast("Sonra Oku listesinden çıkarıldı.");
    } else {
      state.user.savedItems.unshift({
        category: item.category || "Genel",
        title: item.title,
        summary: item.summary || "",
        source: item.source || "",
        pubDisplay: item.pubDisplay || "",
        url: item.url,
        epistemic: item.epistemic || null,
        savedAt: new Date().toLocaleString("tr-TR")
      });
      nowSaved = true;
      showToast("Sonra Oku listesine kaydedildi.");
    }
    saveUserProgress();
    updateBottomNav();
    if (isReelsModeActive()) {
      pulseButton(sourceBtn);
      document.querySelectorAll("[data-save-key]").forEach((b) => {
        const it = state.renderedItemsMap[b.dataset.saveKey];
        if (it && it.url === item.url) {
          b.classList.toggle("active", nowSaved);
          b.innerHTML = nowSaved ? SVG_BOOKMARK_FILLED : SVG_BOOKMARK;
        }
      });
      return;
    }
    render();
  }

  function registerCardItem(item) {
    const key = "item_" + Object.keys(state.renderedItemsMap).length;
    state.renderedItemsMap[key] = item;
    return key;
  }

  function getSourceStatusRows() {
    const b = state.briefing;
    if (!b) return [];
    const catNames = {
      bilim: "Bilim",
      tr_siyaset: "Türkiye Siyaseti",
      dunya_siyaset: "Dünya Siyaseti",
      finans: "Finans",
      futbol: "Futbol"
    };
    const rows = [];
    Object.keys(catNames).forEach((k) => {
      (b.sections[k] || []).forEach((s) => {
        const clusteredCount = ((b.clusters && b.clusters[k]) || []).reduce((acc, c) => {
          return acc + (c.angles || []).filter((a) => a.source === s.name).length;
        }, 0);
        rows.push({
          category: catNames[k],
          name: s.name,
          ok: !!s.ok,
          count: (s.items ? s.items.length : 0) + clusteredCount,
          fetchedAt: s.fetchedAt || b.updatedAt,
          error: s.ok ? "" : s.errorDetail || s.message || "Veri şu an bu kaynaktan alınamadı",
          siteUrl: s.siteUrl || "#"
        });
      });
    });
    if (b.markets) {
      const mCount =
        (b.markets.currencies ? b.markets.currencies.length : 0) +
        (b.markets.gold ? 1 : 0) +
        (b.markets.bist ? 1 : 0) +
        (b.markets.btc ? 1 : 0);
      rows.push({
        category: "Finans (Piyasa)",
        name: "ECB / Frankfurter & Yahoo Finance",
        ok: !!b.markets.ok,
        count: mCount,
        fetchedAt: b.markets.fetchedAt || b.updatedAt,
        error: b.markets.ok ? "" : b.markets.message || "Veri alınamadı",
        siteUrl: "https://www.frankfurter.app"
      });
    }
    if (b.history) {
      rows.push({
        category: "Tarih & Kültür",
        name: "Wikipedia (On This Day)",
        ok: !!b.history.ok,
        count: b.history.items ? b.history.items.length : 0,
        fetchedAt: b.history.fetchedAt || b.updatedAt,
        error: b.history.ok ? "" : b.history.message || "Veri alınamadı",
        siteUrl: "https://tr.wikipedia.org"
      });
    }
    (b.englishSources || []).forEach((s) => {
      rows.push({
        category: "İngilizce Pratiği",
        name: s.name,
        ok: !!s.ok,
        count: s.items ? s.items.length : 0,
        fetchedAt: s.fetchedAt || b.updatedAt,
        error: s.ok ? "" : s.errorDetail || s.message || "Veri alınamadı",
        siteUrl: s.siteUrl || "#"
      });
    });
    return rows;
  }

  function updateSystemStatusPill() {
    const btn = document.getElementById("systemStatusBtn");
    if (!btn || !state.briefing) return;
    const rows = getSourceStatusRows();
    const okCount = rows.filter((r) => r.ok).length;
    const errCount = rows.length - okCount;
    btn.textContent = errCount === 0 ? `Sistem (${okCount}/${rows.length} Kaynak)` : `Sistem (${okCount}/${rows.length})`;
  }

  async function loadBriefing(forceRefresh = false) {
    const btn = document.getElementById("refreshNowBtn");
    state.isRefreshing = true;
    if (btn) {
      btn.disabled = true;
      btn.classList.add("spinning");
    }

    try {
      let fetched = null;
      try {
        const res = await fetch(`api/briefing?refresh=${forceRefresh ? 1 : 0}`);
        if (res.ok) {
          fetched = await res.json();
          state.isStaticHost = false;
        }
      } catch { }

      if (!fetched) {
        const staticRes = await fetch(`data/daily-briefing.json?t=${Date.now()}`);
        if (!staticRes.ok) throw new Error("Brifing verisi yüklenemedi.");
        fetched = await staticRes.json();
        fetched.servedFromCache = true;
        state.isStaticHost = true;
      }

      state.briefing = fetched;

      try {
        const netRes = await fetch("api/network");
        if (netRes.ok) {
          const netJson = await netRes.json();
          state.lanUrls = netJson.lanUrls || [];
        }
      } catch { }

      const dateLine = document.getElementById("todayMetaLine");
      if (dateLine) {
        const formatted = new Date().toLocaleDateString("tr-TR", { weekday: "long", month: "long", day: "numeric" });
        const timePart = (state.briefing.updatedAt || "").split(" ")[1] || "";
        dateLine.textContent = timePart ? `${formatted} · Güncel ${timePart}` : formatted;
      }

      pruneStaleDailyCaches();
      state.quizSeedOffset = readTodayQuizOffset();
      // Hydrate cached or fresh daily English word set immediately, then enrich async via dictionaryapi.dev
      initDailyEnglishSet(false);
      // Select today's non-repeating historical figure & hydrate live Wikipedia TR summary/extracts
      selectActiveFigure(false);
      // Hydrate cached or live device-date Wikipedia On This Day (15+ items with images)
      fetchLiveOnThisDay(forceRefresh).then(() => {
        if (isReelsModeActive() && (state.activeCat === "tarih_kultur" || state.activeCat === "all")) {
          preserveScrollRender();
        }
      });

      updateSystemStatusPill();
      updateProgressHeader();

      if (forceRefresh) showToast(state.isStaticHost ? "Güncel yayın kontrol edildi." : "Tüm kaynaklar güncellendi.");
    } catch (e) {
      document.getElementById("mainContainer").innerHTML =
        `<div class="error-state-box">Sunucuya bağlanılamadı: ${escapeHtml(e.message)}</div>`;
    } finally {
      state.isRefreshing = false;
      if (btn) {
        btn.disabled = false;
        btn.classList.remove("spinning");
      }
      render();
    }
  }

  function addDaysStr(baseDateStr, days) {
    const d = new Date(baseDateStr + "T12:00:00");
    d.setDate(d.getDate() + days);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function getDueSrsSummary() {
    const tk = todayKey();
    const dueVocab = (state.user.vocabNotebook || []).filter((v) => !v.nextReviewDate || v.nextReviewDate <= tk);
    const dueConcepts = (state.user.conceptNotebook || []).filter((c) => !c.nextReviewDate || c.nextReviewDate <= tk);
    return { dueVocab, dueConcepts, totalDue: dueVocab.length + dueConcepts.length };
  }

  function reviewSrsItem(kind, idOrWord, remembered) {
    const tk = todayKey();
    const list = kind === "vocab" ? state.user.vocabNotebook : state.user.conceptNotebook;
    const item = list.find((x) => (kind === "vocab" ? x.word === idOrWord : x.id === idOrWord));
    if (!item) return;

    if (remembered) {
      const nextLvl = Math.min(SRS_INTERVALS.length - 1, (item.srsLevel || 0) + 1);
      const waitDays = SRS_INTERVALS[nextLvl];
      item.srsLevel = nextLvl;
      item.nextReviewDate = addDaysStr(tk, waitDays);
      item.lastReviewed = tk;
      showToast(`Pekiştirildi! Sonraki tekrar: ${waitDays} gün sonra.`);
    } else {
      item.srsLevel = 0;
      item.nextReviewDate = addDaysStr(tk, 1);
      item.lastReviewed = tk;
      showToast("Tekrar listesinde tutuldu — yarın tekrar sorulacak.");
    }
    delete state.revealedSrsIds[`${kind}_${idOrWord}`];
    saveUserProgress();
    render();
  }

  function saveToConceptNotebook(title, summary, category = "Genel", skipRender = false) {
    const cleanTitle = (title || "").trim();
    const cleanSum = (summary || "").trim();
    if (!cleanTitle || !cleanSum) {
      showToast("Lütfen kavram başlığı ve açıklaması girin.");
      return false;
    }
    const exists = (state.user.conceptNotebook || []).some(
      (c) => c.title.toLowerCase() === cleanTitle.toLowerCase()
    );
    if (exists) {
      showToast("Bu kavram zaten Kavram Defterinizde mevcut.");
      return false;
    }
    const tk = todayKey();
    state.user.conceptNotebook.unshift({
      id: "cpt_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      title: cleanTitle,
      summary: cleanSum,
      category,
      addedDate: tk,
      srsLevel: 0,
      nextReviewDate: tk
    });
    saveUserProgress();
    showToast("Kavram Defterine eklendi (aralıklı tekrar aktif)!");
    if (!skipRender) render();
    return true;
  }

  function getArticleContext(item) {
    let cat = item.category || "";
    if (cat === "Türkiye" || item.region === "turkiye") cat = "Türkiye Siyaseti & Gündem";
    else if (cat === "Dünya" || item.region === "dunya") cat = "Dünya Siyaseti & Gündem";
    const targetCats = ["Bilim", "Türkiye Siyaseti & Gündem", "Dünya Siyaseti & Gündem", "Finans", "Futbol"];
    if (!targetCats.includes(cat)) return null;

    const text = `${item.title || ""} ${item.summary || ""}`.toLocaleLowerCase("tr-TR");
    const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const rules = STATIC.contextRules || [];
    let bestRule = null;
    let bestScore = 0;

    for (const r of rules) {
      let score = 0;
      for (const kw of r.keywords) {
        const cleanKw = kw.trim().toLocaleLowerCase("tr-TR");
        if (!cleanKw) continue;
        const pat = new RegExp(`(?:^|[^a-z0-9çğıöşü])${escRe(cleanKw)}(?:[^a-z0-9çğıöşü]|$)`);
        if (pat.test(text)) {
          score += cleanKw.includes(" ") ? 2 : 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestRule = r;
      }
    }

    if (bestRule) {
      return {
        conceptTitle: bestRule.conceptTitle,
        whyImportant: bestRule.whyImportant,
        background: bestRule.background,
        crossConnection: bestRule.crossConnection || ""
      };
    }
    return (STATIC.defaultContextByCategory && STATIC.defaultContextByCategory[cat]) || null;
  }

  function formatRelativeTime(pubIso, fallbackDisplay = "") {
    if (!pubIso) return fallbackDisplay || "Yeni";
    const dt = new Date(pubIso);
    if (Number.isNaN(dt.getTime())) return fallbackDisplay || "Yeni";
    const diffMs = Date.now() - dt.getTime();
    if (diffMs < 60000) return "Az önce";
    const mins = Math.floor(diffMs / 60000);
    if (mins < 60) return `${mins} dk önce`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} saat önce`;
    return fallbackDisplay || `${Math.floor(hours / 24)} gün önce`;
  }

  function openGundemDetailSheet(gKey) {
    const it = state.renderedGundemMap[gKey];
    if (!it) return;
    const ctx = getArticleContext(it);
    const relTime = formatRelativeTime(it.pubIso, it.pubDisplay);
    const comps = it.comparisons || [];

    const badgesHtml = `
      <span class="pill">${escapeHtml(it.regionLabel || (it.region === "turkiye" ? "Türkiye" : "Dünya"))}</span>
      <span class="section-sub">${escapeHtml(relTime)}</span>
      ${it.epistemic ? renderEpistemicBadge(it.epistemic) : ""}
    `;

    const comparisonsHtml = comps.length > 1
      ? `
        <div class="sheet-section">
          <div class="sheet-section-lbl">Kaynak Karşılaştırması (${comps.length} Farklı Kaynak)</div>
          <div style="display:flex; flex-direction:column; gap:10px; margin-top:6px;">
            ${comps.map((c) => `
              <div style="padding:10px 12px; background:var(--surface); border:1px solid var(--border-soft); border-radius:10px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
                  <strong style="font-size:0.84rem; color:var(--accent);">${escapeHtml(c.source)}</strong>
                  <span style="font-size:0.74rem; color:var(--muted);">${escapeHtml(c.pubDisplay || "")}</span>
                </div>
                <div style="font-weight:700; font-size:0.92rem; margin-bottom:4px;">${escapeHtml(c.title)}</div>
                <div style="font-size:0.86rem; color:var(--muted); margin-bottom:6px;">${escapeHtml(c.summary || "")}</div>
                <a class="source-link-inline" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer"><span>Habere Git</span> ${SVG_ARROW_NE}</a>
              </div>`).join("")}
          </div>
        </div>`
      : "";

    const bodyHtml = `
      ${renderSheetFigureHtml(it.imageUrl || "", it.primarySource || it.source || "")}
      <div class="sheet-section">
        <div class="sheet-section-lbl">Özet (${escapeHtml(it.source || "")})</div>
        <div>${escapeHtml(it.summary || "")}</div>
      </div>
      ${ctx ? `
        <div class="sheet-section">
          <div class="sheet-section-lbl">Neden Önemli?</div>
          <div>${escapeHtml(ctx.whyImportant)}</div>
        </div>
        ${ctx.crossConnection ? `
          <div class="sheet-section" style="background:var(--accent-soft);">
            <div class="sheet-section-lbl">Konular Arası Bağlantı</div>
            <div>${escapeHtml(ctx.crossConnection)}</div>
          </div>` : ""}
      ` : ""}
      ${comparisonsHtml}
    `;

    const footerHtml = `
      <a class="btn btn-accent" href="${escapeHtml(it.url)}" target="_blank" rel="noopener noreferrer" style="margin-left:auto;">Kaynağa Git ${SVG_ARROW_NE}</a>
    `;

    openBottomSheet({
      badgesHtml,
      title: it.title,
      bodyHtml,
      footerHtml
    });
  }

  function renderGundemView() {
    const b = state.briefing;
    const g = b.gundem || null;
    if (!g) {
      return `
        <section class="section-block">
          <div class="gundem-topbar">
            <h2 class="section-title">Gündem</h2>
            <button class="btn" id="gundemRefreshBtn">${SVG_REFRESH} Yenile</button>
          </div>
          <div class="error-state-box">Gündem akışı henüz oluşturulmadı. Lütfen yenileyin.</div>
        </section>
      `;
    }

    const trSources = g.turkiyeSources || [];
    const worldSources = g.dunyaSources || [];
    const activeSources = state.gundemRegionFilter === "turkiye"
      ? trSources
      : state.gundemRegionFilter === "dunya"
        ? worldSources
        : [...trSources, ...worldSources];
    const failedSources = activeSources.filter((s) => !s.ok);

    let items = (g.items || []).filter((it) => {
      if (state.gundemRegionFilter === "turkiye") return it.region === "turkiye";
      if (state.gundemRegionFilter === "dunya") return it.region === "dunya";
      return true;
    });

    if (state.unreadOnly) {
      items = items.filter((it) => !isCardReadToday(cardKey(it)));
    } else {
      items = [
        ...items.filter((it) => !isCardReadToday(cardKey(it))),
        ...items.filter((it) => isCardReadToday(cardKey(it)))
      ];
    }

    const warningsHtml = failedSources.length
      ? `<div class="gundem-warn-strip">
          ${failedSources.map((fs) => `<div class="gundem-warn-item"><strong>${escapeHtml(fs.name)}:</strong> ${escapeHtml(fs.message || "Bu kaynak şu an güncellenemedi")}</div>`).join("")}
         </div>`
      : "";

    let leadHeroAssigned = false;
    const cardsHtml = items.length
      ? `<div class="feed-group">
          ${items.map((it, idx) => {
            const gKey = `gundem_${idx}_${state.gundemRegionFilter}`;
            state.renderedGundemMap[gKey] = it;
            const relTime = formatRelativeTime(it.pubIso, it.pubDisplay);
            const regionLabel = it.regionLabel || (it.region === "turkiye" ? "Türkiye" : "Dünya");
            const canHero = !leadHeroAssigned && hasValidImage(it.imageUrl);
            if (canHero) leadHeroAssigned = true;
            return renderEditorialStory(it, {
              showEpistemic: true,
              isHero: canHero,
              openAttr: "data-open-gundem",
              openVal: gKey,
              badgeLabel: regionLabel,
              timeMeta: relTime,
              mergedCount: it.isMerged && it.comparisons ? it.comparisons.length : 0
            });
          }).join("")}
         </div>`
      : `<div class="empty-box">Son 24 saat için seçili filtrede yeni gündem kaydı bulunamadı.</div>`;

    return `
      <section class="section-block">
        <div class="gundem-topbar">
          <div>
            <h2 class="section-title">Gündem <span class="tag tag-accent">Son 24 Saat</span></h2>
            <div class="brand-sub">Son Güncellenme: ${escapeHtml(g.updatedAt || b.updatedAt || "--")}</div>
          </div>
          <button class="btn" id="gundemRefreshBtn">${SVG_REFRESH} Yenile</button>
        </div>

        <div class="gundem-segment" role="tablist" aria-label="Gündem bölge filtresi">
          <button class="gundem-seg-btn ${state.gundemRegionFilter === "all" ? "active" : ""}" data-gundem-reg="all">Tümü</button>
          <button class="gundem-seg-btn ${state.gundemRegionFilter === "turkiye" ? "active" : ""}" data-gundem-reg="turkiye">Türkiye</button>
          <button class="gundem-seg-btn ${state.gundemRegionFilter === "dunya" ? "active" : ""}" data-gundem-reg="dunya">Dünya</button>
        </div>

        ${warningsHtml}
        ${cardsHtml}
      </section>
    `;
  }

  function getCategoryPillClass() {
    return "";
  }

  function estimateReadMinutes(item) {
    const words = `${item.title || ""} ${item.summary || ""}`.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.min(4, Math.ceil(words / 90)));
  }

  function formatBriefSummary(text, maxChars = 115) {
    const clean = (text || "").replace(/\s+/g, " ").trim();
    if (!clean) return "";
    const sentences = clean.match(/[^.!?]+[.!?]+(?:\s|$)/g);
    let snippet = clean;
    if (sentences && sentences.length > 0) {
      snippet = sentences[0].trim();
    }
    if (snippet.length > maxChars) {
      return snippet.slice(0, maxChars - 3).replace(/\s+\S*$/, "") + "...";
    }
    return snippet;
  }

  function getCategoryDotClass(catName) {
    const c = (catName || "").toLowerCase();
    if (c.includes("bilim")) return "dot-science";
    if (c.includes("finans")) return "dot-finance";
    if (c.includes("tarih") || c.includes("kültür") || c.includes("wikipedia")) return "dot-history";
    if (c.includes("siyaset") || c.includes("gündem") || c.includes("türkiye") || c.includes("dünya")) return "dot-politics";
    if (c.includes("futbol")) return "dot-football";
    if (c.includes("ingilizce")) return "dot-english";
    return "";
  }

  function hasValidImage(url) {
    if (!url || typeof url !== "string") return false;
    const u = url.trim();
    if (!/^https?:\/\//i.test(u)) return false;
    const low = u.toLowerCase();
    if (/(1x1|pixel|spacer|blank\.gif|favicon|\.svg(\?|$)|flag_of_|coat_of_arms|emblem_of|seal_of|commons-logo|locator_map|map_of|blank_|placeholder|no-image|no_image|default-thumb|avatar|sprite)/i.test(low)) {
      return false;
    }
    if (/\/ace\/ws\/(?:1\d\d|2\d\d|3\d\d|4\d\d)\/|\/width\/(?:1\d\d|2\d\d|3\d\d|4\d\d)\/|\/(?:[1-9]\d|[1-4]\d\d)px-/i.test(low)) {
      return false;
    }
    const dimM = low.match(/-(\d{2,4})x(\d{2,4})\.(?:jpe?g|png|webp)(?:\?|$)/);
    if (dimM && (Number(dimM[1]) < 500 || Number(dimM[2]) < 280)) {
      return false;
    }
    return true;
  }

  function renderHeroMediaHtml(imageUrl, altText) {
    if (!hasValidImage(imageUrl)) return "";
    return `
      <div class="hero-media">
        <div class="media-shimmer"></div>
        <img src="${escapeHtml(imageUrl.trim())}" alt="${escapeHtml(altText || "")}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="if(this.naturalWidth<500||this.naturalHeight<260||(this.naturalWidth/Math.max(1,this.naturalHeight))>3.2){this.parentElement.remove();return;}this.classList.add('loaded');if(this.previousElementSibling)this.previousElementSibling.remove();" onerror="this.parentElement.remove();" />
      </div>
    `;
  }

  function renderThumbMediaHtml(imageUrl, altText) {
    if (!hasValidImage(imageUrl)) return "";
    return `
      <div class="story-thumb">
        <div class="media-shimmer"></div>
        <img src="${escapeHtml(imageUrl.trim())}" alt="${escapeHtml(altText || "")}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="if(this.naturalWidth===0){this.parentElement.remove();return;}this.classList.add('loaded');if(this.previousElementSibling)this.previousElementSibling.remove();" onerror="this.parentElement.remove();" />
      </div>
    `;
  }

  function renderEditorialStory(item, opts = {}) {
    const showEpistemic = opts.showEpistemic !== false;
    const isHero = !!opts.isHero && hasValidImage(item.imageUrl);
    const ep = item.epistemic;
    const isClaim = ep && ep.type === "iddia";
    const isOpinion = ep && ep.type === "yorum";
    const saved = isItemSaved(item.url);
    const ck = cardKey(item);
    const isRead = isCardReadToday(ck);
    const key = registerCardItem(item);

    const openAttr = opts.openAttr || "data-open-sheet";
    let openVal = opts.openVal || key;
    if (!opts.openVal) {
      const ctx = getArticleContext(item);
      const ctxKey = ctx ? "ctx_" + key : "";
      if (ctx) state.renderedContextsMap[ctxKey] = { title: ctx.conceptTitle, summary: ctx.background, category: item.category };
      state.renderedSheetPayload[key] = { item, ctx, ctxKey };
      openVal = key;
    }

    const badgeLabel = opts.badgeLabel || item.category || "Genel";
    const dotCls = getCategoryDotClass(badgeLabel);
    const timeMeta = opts.timeMeta || `${estimateReadMinutes(item)} dk`;
    const mergedCount = opts.mergedCount || 0;
    const brief = formatBriefSummary(item.summary, isHero ? 140 : 115);

    const eyebrowHtml = `
      <div class="eyebrow">
        <span class="eyebrow-dot ${dotCls}" aria-hidden="true"></span>
        <span class="eyebrow-cat">${escapeHtml(badgeLabel)}</span>
        <span>· ${escapeHtml(timeMeta)}</span>
        ${mergedCount > 1 ? `<span>· ${mergedCount} kaynak</span>` : ""}
        ${showEpistemic && isClaim ? `<span class="eyebrow-claim">· Teyitsiz İddia</span>` : ""}
        ${showEpistemic && isOpinion ? `<span>· Yorum</span>` : ""}
      </div>
    `;

    const actionsHtml = `
      <div class="story-actions">
        <a class="source-link-inline" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(item.source || "")}</span>
          ${SVG_ARROW_NE}
        </a>
        <div class="row-icon-group">
          <button class="micro-action-btn ${saved ? "active" : ""}" data-save-key="${key}" title="Kaydet / Yer İmi" aria-label="Kaydet">
            ${saved ? SVG_BOOKMARK_FILLED : SVG_BOOKMARK}
          </button>
          <button class="micro-action-btn ${isRead ? "active" : ""}" data-read-key="${escapeHtml(ck)}" title="Okundu işaretle" aria-label="Okundu">
            ${SVG_CHECK}
          </button>
        </div>
      </div>
    `;

    if (isHero) {
      return `
        <article class="story-hero ${isRead ? "is-read" : ""}" ${openAttr}="${escapeHtml(openVal)}">
          ${renderHeroMediaHtml(item.imageUrl, item.title)}
          ${eyebrowHtml}
          <h3 class="story-title">${escapeHtml(item.title)}</h3>
          ${brief ? `<p class="story-excerpt">${escapeHtml(brief)}</p>` : ""}
          ${actionsHtml}
        </article>
      `;
    }

    return `
      <article class="story-row ${isRead ? "is-read" : ""}" ${openAttr}="${escapeHtml(openVal)}">
        <div class="story-row-main">
          <div class="story-row-text">
            ${eyebrowHtml}
            <h3 class="story-title">${escapeHtml(item.title)}</h3>
            ${brief ? `<p class="story-excerpt">${escapeHtml(brief)}</p>` : ""}
          </div>
          ${renderThumbMediaHtml(item.imageUrl, item.title)}
        </div>
        ${actionsHtml}
      </article>
    `;
  }

  function renderSheetFigureHtml(imgUrl, caption) {
    if (!imgUrl || !/^https?:\/\//i.test(imgUrl.trim())) return "";
    return `
      <figure class="sheet-figure">
        <img src="${escapeHtml(imgUrl.trim())}" alt="${escapeHtml(caption || "")}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentElement.remove();" />
        ${caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ""}
      </figure>
    `;
  }

  function openDossierSheet(dossierId) {
    let d = (state.user.savedDossiers || []).find((x) => x.id === dossierId);
    if (!d && dossierId && dossierId.startsWith("fig_")) {
      const slug = dossierId.slice(4);
      if (state.activeFigure && state.activeFigure.id === slug) {
        d = toFigureDossierObj(state.activeFigure);
      } else {
        const found = (STATIC.historicalFiguresCatalog || []).find((x) => x.id === slug);
        if (found) d = toFigureDossierObj(found);
      }
    }
    if (!d) return;
    const isFav = isDossierSaved(d.id);
    const attachedNotes = (state.user.notes || []).filter((n) => n.dossierId === d.id);
    const heroUrl = d.imageUrl || "";
    const heroCaption = d.geography || "";

    const badgesHtml = `
      <span class="pill">${escapeHtml(d.category)}</span>
      <span class="pill">${escapeHtml(d.era)} (${escapeHtml(d.period)})</span>
    `;

    const bodyHtml = `
      ${renderSheetFigureHtml(heroUrl, heroCaption)}
      <div class="sheet-section">
        <div class="sheet-section-lbl">Hayatı, Başlangıç ve Gelişmeler</div>
        <p style="margin:0 0 8px;">${escapeHtml(d.howItStarted)}</p>
        <p style="margin:0;">${escapeHtml(d.turningPoint)}</p>
      </div>
      ${(d.fascinatingDetails && d.fascinatingDetails.length) ? `
        <div class="sheet-section" style="background:var(--accent-soft);">
          <div class="sheet-section-lbl">Bilim, Mühendislik ve Günlük Hayat Detayları</div>
          <ul style="margin:4px 0 0; padding-left:18px;">
            ${d.fascinatingDetails.map((fd) => `<li style="margin-bottom:6px;">${escapeHtml(fd)}</li>`).join("")}
          </ul>
        </div>` : ""}
      ${d.factCheckNote ? `
        <div class="sheet-section" style="background:var(--warn-bg); color:var(--warn-fg);">
          <div class="sheet-section-lbl" style="color:var(--warn-fg);">Tarihsel Doğrulama Notu</div>
          <div>${escapeHtml(d.factCheckNote)}</div>
        </div>` : ""}
      <div class="sheet-section">
        <div class="sheet-section-lbl">Önemli Dönemeçler ve Sonuçları</div>
        <ul style="margin:4px 0 0; padding-left:18px;">
          ${(d.warsAndRivals || []).map((w) => `<li style="margin-bottom:4px;">${escapeHtml(w)}</li>`).join("")}
        </ul>
      </div>
      <div class="sheet-section">
        <div class="sheet-section-lbl">Tarihteki Yeri ve Günümüze Etkisi</div>
        <p style="margin:0;">${escapeHtml(d.howTableChanged)}</p>
        ${d.crossConnection ? `<p style="margin:8px 0 0; padding-top:8px; border-top:1px dashed var(--border);">${escapeHtml(d.crossConnection)}</p>` : ""}
      </div>
      <div class="sheet-section">
        <div class="sheet-section-lbl">Kaynakça ve İleri Okuma (${(d.links || []).length} Kaynak)</div>
        <div style="font-size:0.82rem; color:var(--muted); margin-bottom:8px;">${escapeHtml(d.sourcesCited)}</div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          ${(d.links || []).map((lk) => `<a class="btn" style="min-height:36px; padding:6px 11px; font-size:0.78rem;" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lk.label)} ${SVG_ARROW_NE}</a>`).join("")}
        </div>
      </div>
      <div class="sheet-section">
        <div class="sheet-section-lbl">Kişisel Not Ekle</div>
        <textarea class="note-textarea" id="sheetDossierNoteInput" placeholder="Bu konu hakkında notunu yaz..."></textarea>
        <div style="margin-top:8px;">
          <button class="btn-soft" id="sheetSaveDossierNoteBtn">Notu Kaydet</button>
        </div>
        ${attachedNotes.length ? `
          <div style="margin-top:10px; border-top:1px dashed var(--border); padding-top:8px;">
            ${attachedNotes.map((n) => `<div style="font-size:0.86rem; margin-bottom:6px;">• ${escapeHtml(n.content)}</div>`).join("")}
          </div>` : ""}
      </div>
    `;

    const footerHtml = `
      <button class="btn-soft" id="sheetFavDossierBtn">${isFav ? "Beğenilenlerde" : "Beğen & Kaydet"}</button>
      ${(d.links || []).slice(0, 1).map((lk) => `<a class="btn btn-accent" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer" style="margin-left:auto;">Ana Kaynağa Git ${SVG_ARROW_NE}</a>`).join("")}
    `;

    openBottomSheet({
      badgesHtml,
      title: d.title,
      bodyHtml,
      footerHtml,
      onBind: (sh) => {
        const favBtn = sh.querySelector("#sheetFavDossierBtn");
        if (favBtn) {
          favBtn.addEventListener("click", () => {
            toggleSaveDossier(d);
            favBtn.textContent = isDossierSaved(d.id) ? "Beğenilenlerde" : "Beğen & Kaydet";
          });
        }
        const saveNoteBtn = sh.querySelector("#sheetSaveDossierNoteBtn");
        if (saveNoteBtn) {
          saveNoteBtn.addEventListener("click", () => {
            const inp = sh.querySelector("#sheetDossierNoteInput");
            if (inp && inp.value.trim()) {
              addPersonalNote(d.title, "Tarih", inp.value, d.id);
              openDossierSheet(d.id);
            }
          });
        }
      }
    });
  }

  function openFinanceGuideSheet(kind) {
    if (kind === "tips") {
      const tips = STATIC.stockTips || [];
      openBottomSheet({
        badgesHtml: `<span class="pill pill-info">Borsa İlkeleri</span><span class="section-sub">Eğitici Rehber</span>`,
        title: "Borsada Temel Yatırım İlkeleri",
        bodyHtml: `
          ${tips.map((t) => `<div class="sheet-section"><div class="sheet-section-lbl">${escapeHtml(t.title)}</div><div>${escapeHtml(t.summary)}</div></div>`).join("")}
          <div style="font-size:0.78rem; color:var(--muted);">Genel finansal okuryazarlık bilgilendirmesidir; kişisel al-sat tavsiyesi değildir.</div>
        `,
        footerHtml: `<button class="btn btn-accent" id="sheetCloseOk">Anlaşıldı</button>`,
        onBind: (sh) => sh.querySelector("#sheetCloseOk").addEventListener("click", closeBottomSheet)
      });
    } else {
      const signals = STATIC.marketSignals || [];
      openBottomSheet({
        badgesHtml: `<span class="pill pill-warn">Piyasa Yorumlama</span>`,
        title: "Yükseliş ve Düşüşü Basitçe Yorumlama",
        bodyHtml: signals.map((s) => `<div class="sheet-section"><div class="sheet-section-lbl">${escapeHtml(s.label)}</div><div>${escapeHtml(s.effect)}</div></div>`).join(""),
        footerHtml: `<button class="btn btn-accent" id="sheetCloseOk">Tamam</button>`,
        onBind: (sh) => sh.querySelector("#sheetCloseOk").addEventListener("click", closeBottomSheet)
      });
    }
  }

  function openVocabDetailSheet(idx) {
    const enData = computeTodayEnglishData();
    const w = enData && enData.words && enData.words[Number(idx)];
    if (!w) return;
    openBottomSheet({
      badgesHtml: `<span class="pill pill-info">Günün Kelimesi</span>${w.pos ? `<span class="pill">${escapeHtml(w.pos)}</span>` : ""}${w.phonetic ? `<span class="section-sub">${escapeHtml(w.phonetic)}</span>` : ""}`,
      title: `${w.word.charAt(0).toUpperCase() + w.word.slice(1)} — ${w.tr || ""}`,
      bodyHtml: `
        ${w.enDef ? `
        <div class="sheet-section">
          <div class="sheet-section-lbl">Sözlük Tanımı (DictionaryAPI)</div>
          <div>${escapeHtml(w.enDef)}</div>
        </div>` : ""}
        <div class="sheet-section">
          <div class="sheet-section-lbl">Canlı Haberde Kullanımı</div>
          <div>"${escapeHtml(w.newsSentence)}"</div>
        </div>
        <div class="sheet-section">
          <div class="sheet-section-lbl">Örnek Cümle</div>
          <div>${escapeHtml(w.example)}</div>
        </div>
      `,
      footerHtml: `
        <button class="btn-soft" id="sheetSpeakWordBtn">${SVG_SPEAKER} Telaffuzu Dinle</button>
        ${w.articleUrl ? `<a class="btn btn-accent" href="${escapeHtml(w.articleUrl)}" target="_blank" rel="noopener noreferrer" style="margin-left:auto;">Habere Git ${SVG_ARROW_NE}</a>` : ""}
      `,
      onBind: (sh) => sh.querySelector("#sheetSpeakWordBtn").addEventListener("click", () => speakEnglish(w.word, w.audioUrl || ""))
    });
  }

  function openWeeklyItemSheet(idx) {
    const b = state.briefing;
    const rawWeekly = b.weeklyBigPicture && b.weeklyBigPicture.items && b.weeklyBigPicture.items.length
      ? b.weeklyBigPicture
      : buildFallbackWeeklyFromSnapshot(b);
    const it = (rawWeekly.items || [])[Number(idx)];
    if (!it) return;
    const ctx = getArticleContext(it);
    const figUrl = it.largeImageUrl || it.imageUrl || "";
    openBottomSheet({
      badgesHtml: `<span class="pill">${escapeHtml(it.category || "")}</span><span class="section-sub">${escapeHtml(it.dateKey || "")}</span>`,
      title: it.title,
      bodyHtml: `
        ${renderSheetFigureHtml(figUrl, it.imageCaption || it.source || "")}
        <div class="sheet-section">
          <div class="sheet-section-lbl">Haftalık Gelişme Özeti (${escapeHtml(it.source || "")})</div>
          <div>${escapeHtml(it.summary || "")}</div>
        </div>
        ${ctx && ctx.crossConnection ? `
          <div class="sheet-section" style="background:var(--accent-soft);">
            <div class="sheet-section-lbl">Konular Arası Bağlantı</div>
            <div>${escapeHtml(ctx.crossConnection)}</div>
          </div>` : ""}
      `,
      footerHtml: `
        <a class="btn btn-accent" href="${escapeHtml(it.url)}" target="_blank" rel="noopener noreferrer">Kaynağa Git ${SVG_ARROW_NE}</a>
        ${it.secondUrl ? `<a class="btn" href="${escapeHtml(it.secondUrl)}" target="_blank" rel="noopener noreferrer">2. Kaynak ${SVG_ARROW_NE}</a>` : ""}
      `
    });
  }

  function renderEpistemicBadge(ep) {
    if (!ep) return "";
    if (ep.type === "iddia") return `<span class="pill pill-danger">Teyitsiz İddia</span>`;
    if (ep.type === "yorum") return `<span class="pill pill-info">Yorum</span>`;
    return `<span class="pill pill-ok">Olgu</span>`;
  }

  function closeBottomSheet() {
    const bd = document.getElementById("bottomSheetBackdrop");
    const sh = document.getElementById("bottomSheet");
    if (!bd || !sh) return;
    bd.classList.remove("open");
    sh.classList.remove("open");
    setTimeout(() => {
      bd.classList.add("hidden");
      sh.classList.add("hidden");
    }, 240);
  }

  function openBottomSheet({ badgesHtml = "", title = "", bodyHtml = "", footerHtml = "", onBind = null }) {
    const bd = document.getElementById("bottomSheetBackdrop");
    const sh = document.getElementById("bottomSheet");
    if (!bd || !sh) return;
    document.getElementById("sheetBadges").innerHTML = badgesHtml;
    document.getElementById("sheetTitle").textContent = title;
    document.getElementById("sheetBody").innerHTML = bodyHtml;
    document.getElementById("sheetFooter").innerHTML = footerHtml;
    bd.classList.remove("hidden");
    sh.classList.remove("hidden");
    requestAnimationFrame(() => {
      bd.classList.add("open");
      sh.classList.add("open");
    });
    if (typeof onBind === "function") onBind(sh);
  }

  function openArticleDetailSheet(sheetKey) {
    const payload = state.renderedSheetPayload[sheetKey];
    if (!payload) return;
    const { item, ctx, ctxKey } = payload;
    const pillCls = getCategoryPillClass(item.category);
    const readMin = estimateReadMinutes(item);

    const badgesHtml = `
      <span class="pill ${pillCls}">${escapeHtml(item.category)}</span>
      <span class="section-sub">${readMin} dk okuma</span>
      ${item.epistemic ? renderEpistemicBadge(item.epistemic) : ""}
    `;

    const bodyHtml = `
      ${renderSheetFigureHtml(item.largeImageUrl || item.imageUrl || "", item.imageCaption || (item.category && (item.category.includes("Tarih") || item.category.includes("Wikipedia")) ? item.title : ""))}
      <div class="sheet-section">
        <div class="sheet-section-lbl">Haber Özeti (${escapeHtml(item.source || "")})</div>
        <div>${escapeHtml(item.summary || "")}</div>
      </div>
      ${ctx ? `
        <div class="sheet-section">
          <div class="sheet-section-lbl">Neden Önemli?</div>
          <div>${escapeHtml(ctx.whyImportant)}</div>
        </div>
        <div class="sheet-section">
          <div class="sheet-section-lbl">Arka Plan &amp; Bağlam</div>
          <div>${escapeHtml(ctx.background)}</div>
        </div>
        ${ctx.crossConnection ? `
          <div class="sheet-section" style="background:var(--accent-soft);">
            <div class="sheet-section-lbl">Konular Arası Bağlantı</div>
            <div>${escapeHtml(ctx.crossConnection)}</div>
          </div>` : ""}
      ` : ""}
    `;

    const footerHtml = `
      ${ctx ? `<button class="btn-soft" id="sheetAddConceptBtn">Kavram Defterine Ekle</button>` : ""}
      <a class="btn btn-accent" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" style="margin-left:auto;">Kaynağa Git ${SVG_ARROW_NE}</a>
    `;

    openBottomSheet({
      badgesHtml,
      title: item.title,
      bodyHtml,
      footerHtml,
      onBind: (sh) => {
        const addBtn = sh.querySelector("#sheetAddConceptBtn");
        if (addBtn && ctxKey) {
          addBtn.addEventListener("click", () => {
            const c = state.renderedContextsMap[ctxKey];
            if (c) saveToConceptNotebook(c.title, c.summary, c.category);
          });
        }
      }
    });
  }

  function openReaderToolsSheet() {
    const b = state.briefing;
    const rows = getSourceStatusRows();
    const okCount = rows.filter((r) => r.ok).length;
    const cacheBadge = state.isStaticHost ? "Statik PWA" : b && b.servedFromCache ? "Önbellek" : "Canlı";
    const stats = countTodayBriefingCards();
    const pct = stats.total > 0 ? Math.min(100, Math.round((stats.read / stats.total) * 100)) : 0;

    openBottomSheet({
      badgesHtml: `<span class="pill pill-info">Okuma &amp; Sistem Ayarları</span>`,
      title: "Görünüm ve İlerleme",
      bodyHtml: `
        <div class="sheet-section">
          <div class="sheet-section-lbl">Bugünkü İlerleme</div>
          <div><strong>${stats.read} / ${stats.total} kart okundu (%${pct})</strong> · ${state.user.streak.count || 0} gün seri (2.5 sn okunan kartlar otomatik sayılır).</div>
        </div>
        <div class="sheet-section" style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
          <div>
            <strong>Sadece okunmamışları göster</strong>
            <div style="font-size:0.8rem; color:var(--muted);">Okunan kartları akıştan gizler</div>
          </div>
          <input type="checkbox" id="sheetUnreadToggle" ${state.unreadOnly ? "checked" : ""} style="width:22px; height:22px; accent-color:var(--accent);" />
        </div>
        <div class="sheet-section" style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
          <div>
            <strong>Yazı Boyutu</strong>
            <div style="font-size:0.8rem; color:var(--muted);">Göz yorgunluğuna göre büyütün</div>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <button class="btn" id="sheetFontDec">A-</button>
            <span id="sheetFontLbl" style="font-weight:700; min-width:44px; text-align:center;">%${Math.round(state.fontScale * 100)}</span>
            <button class="btn" id="sheetFontInc">A+</button>
          </div>
        </div>
        <div class="sheet-section">
          <div class="sheet-section-lbl">Ek Modüller</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
            <button class="btn" id="sheetGoSummaryBtn">Haftalık Özet &amp; Test</button>
            <button class="btn" id="sheetGoSystemBtn">Sistem Durumu</button>
            <button class="btn btn-accent" id="sheetGoMobileBtn">iPhone'da Aç</button>
          </div>
        </div>
        <div class="sheet-section">
          <div class="sheet-section-lbl">Veri &amp; Sistem Durumu</div>
          <div>Son Güncellenme: <strong>${escapeHtml((b && b.updatedAt) || "--")}</strong> (${cacheBadge}) • ${okCount}/${rows.length} kaynak aktif.</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
            <button class="btn" id="sheetExportBackupBtn">Tam Yedek İndir</button>
            <button class="btn" id="sheetImportBackupBtn">Yedekten Yükle</button>
            <input type="file" id="sheetImportBackupFile" accept=".json,application/json" class="hidden" />
          </div>
        </div>
      `,
      footerHtml: `<button class="btn btn-accent" id="sheetCloseToolsBtn" style="margin-left:auto;">Kapat</button>`,
      onBind: (sh) => {
        sh.querySelector("#sheetCloseToolsBtn").addEventListener("click", closeBottomSheet);
        sh.querySelector("#sheetUnreadToggle").addEventListener("change", (e) => {
          state.unreadOnly = !!e.target.checked;
          state.currentReelIndex = 0;
          render();
        });
        sh.querySelector("#sheetFontDec").addEventListener("click", () => {
          applyFontScale(state.fontScale - 0.1);
          sh.querySelector("#sheetFontLbl").textContent = `%${Math.round(state.fontScale * 100)}`;
        });
        sh.querySelector("#sheetFontInc").addEventListener("click", () => {
          applyFontScale(state.fontScale + 0.1);
          sh.querySelector("#sheetFontLbl").textContent = `%${Math.round(state.fontScale * 100)}`;
        });
        sh.querySelector("#sheetGoSummaryBtn").addEventListener("click", () => {
          closeBottomSheet();
          state.activeNav = "summary";
          state.activeCat = "quiz";
          render();
        });
        sh.querySelector("#sheetGoSystemBtn").addEventListener("click", () => {
          closeBottomSheet();
          state.activeNav = "summary";
          state.activeCat = "sistem";
          render();
        });
        sh.querySelector("#sheetGoMobileBtn").addEventListener("click", () => {
          closeBottomSheet();
          state.activeNav = "summary";
          state.activeCat = "mobile";
          render();
        });
        const shExp = sh.querySelector("#sheetExportBackupBtn");
        if (shExp) shExp.addEventListener("click", exportFullProfileBackup);
        const shImpBtn = sh.querySelector("#sheetImportBackupBtn");
        const shImpFile = sh.querySelector("#sheetImportBackupFile");
        if (shImpBtn && shImpFile) {
          shImpBtn.addEventListener("click", () => shImpFile.click());
          shImpFile.addEventListener("change", (e) => {
            if (e.target.files && e.target.files[0]) {
              importFullProfileBackup(e.target.files[0], () => closeBottomSheet());
            }
          });
        }
      }
    });
  }

  function renderArticleCard(item, showEpistemic = true, isHero = false) {
    return renderEditorialStory(item, { showEpistemic, isHero });
  }

  function renderClusterCard(cluster) {
    let angles = cluster.angles || [];
    if (state.unreadOnly) {
      angles = angles.filter((a) => !isCardReadToday(cardKey(a)));
      if (!angles.length) return "";
    }
    const allRead = angles.length > 0 && angles.every((a) => isCardReadToday(cardKey(a)));
    return `
      <div class="cluster-banner ${allRead ? "is-read" : ""}">
        <div class="cluster-banner-head">
          <span>Çoklu Kaynak Karşılaştırması · ${escapeHtml(angles.map((a) => a.source).join(" / "))}</span>
          <span>${escapeHtml(cluster.pubDisplay || "")}</span>
        </div>
        <div>
          ${angles.map((ang) => renderEditorialStory(ang, { showEpistemic: true, isHero: false })).join("")}
        </div>
      </div>
    `;
  }

  function renderSourceColumn(srcBlock, maxItems = 4, applyEpFilter = false) {
    let items = srcBlock.items || [];
    if (applyEpFilter && state.epistemicFilter !== "all") {
      items = items.filter((it) => it.epistemic && it.epistemic.type === state.epistemicFilter);
    }
    if (state.unreadOnly) {
      items = items.filter((it) => !isCardReadToday(cardKey(it)));
    } else {
      items = [
        ...items.filter((it) => !isCardReadToday(cardKey(it))),
        ...items.filter((it) => isCardReadToday(cardKey(it)))
      ];
    }
    items = items.slice(0, maxItems);

    let leadDone = false;
    return `
      <div class="feed-group">
        <div class="source-group-head">
          <span class="source-name">${escapeHtml(srcBlock.name)}</span>
          <span class="${srcBlock.ok ? "status-ok" : "status-err"}">
            ${srcBlock.ok ? `${items.length} haber` : "Veri Yok"}
          </span>
        </div>
        ${srcBlock.ok && items.length
        ? items.map((it) => {
            const canHero = !leadDone && hasValidImage(it.imageUrl);
            if (canHero) leadDone = true;
            return renderEditorialStory(it, { showEpistemic: true, isHero: canHero });
          }).join("")
        : srcBlock.ok
          ? `<div class="empty-box" style="border:none; border-radius:0;">${state.unreadOnly ? "Bu kaynaktaki tüm kartları okudunuz." : "Uygun kayıt bulunamadı."}</div>`
          : `<div class="error-state-box" style="margin:12px;">${escapeHtml(srcBlock.message || "Veri şu an bu kaynaktan alınamadı")}</div>`
      }
      </div>
    `;
  }

  function sectionHeader(catId, title, minutes, badge24h = false) {
    return `
      <div class="section-head">
        <h2 class="section-title">
          ${title}
          ${badge24h ? `<span class="tag tag-accent">Son 24 Saat</span>` : ""}
        </h2>
        <span class="section-sub">~${minutes} dk</span>
      </div>
    `;
  }

  function renderDualSourceSection(catId, title, minutes, sources, maxPerSource, opts = {}) {
    const clusters = (state.briefing.clusters && state.briefing.clusters[catId]) || [];
    const showEpFilter = !!opts.epistemicFilter;
    const epFiltersHtml = showEpFilter
      ? `
        <div class="filter-pills">
          <button class="filter-pill ${state.epistemicFilter === "all" ? "active" : ""}" data-epf="all">Tümü</button>
          <button class="filter-pill ${state.epistemicFilter === "olgu" ? "active" : ""}" data-epf="olgu">Olgu</button>
          <button class="filter-pill ${state.epistemicFilter === "yorum" ? "active" : ""}" data-epf="yorum">Yorum</button>
          <button class="filter-pill ${state.epistemicFilter === "iddia" ? "active" : ""}" data-epf="iddia">İddia</button>
        </div>`
      : "";

    const filteredClusters =
      showEpFilter && state.epistemicFilter !== "all"
        ? clusters.filter((c) => c.angles.some((a) => a.epistemic && a.epistemic.type === state.epistemicFilter))
        : clusters;

    return `
      <section class="section-block">
        ${sectionHeader(catId, title, minutes, !!opts.strict24h)}
        ${epFiltersHtml}
        ${filteredClusters.slice(0, 3).map(renderClusterCard).join("")}
        ${(sources || []).map((s) => renderSourceColumn(s, maxPerSource, showEpFilter)).join("")}
      </section>
    `;
  }

  function renderFinanceSection(maxPerSource) {
    const b = state.briefing;
    const m = b.markets || { ok: false };
    const dayIdx = new Date().getDate() + new Date().getMonth() * 31;
    const concept = STATIC.financeConcepts[dayIdx % STATIC.financeConcepts.length];

    let marketCardsHtml = "";
    if (!m.ok) {
      marketCardsHtml = `<div class="error-state-box" style="margin-bottom:14px;">Veri şu an bu kaynaktan alınamadı (Piyasa Özeti)</div>`;
    } else {
      const fxHtml = (m.currencies || [])
        .map(
          (c) => `
          <a class="market-chip" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">
            <div class="market-chip-label">${escapeHtml(c.code)}</div>
            <div class="market-chip-val">${c.price.toFixed(2)} ₺</div>
            <div class="market-chip-sub">${escapeHtml(c.source)}</div>
          </a>`
        )
        .join("");

      const goldHtml = m.gold
        ? `
          <a class="market-chip" href="${escapeHtml(m.gold.url)}" target="_blank" rel="noopener noreferrer">
            <div class="market-chip-label">GRAM ALTIN</div>
            <div class="market-chip-val">${m.gold.gramTry.toLocaleString("tr-TR")} ₺</div>
            <div class="market-chip-sub">Ons $${m.gold.onsUsd.toLocaleString("en-US")} (${m.gold.change >= 0 ? "+" : ""}${m.gold.change}%)</div>
          </a>`
        : "";

      const bistHtml = m.bist
        ? `
          <a class="market-chip" href="${escapeHtml(m.bist.url)}" target="_blank" rel="noopener noreferrer">
            <div class="market-chip-label">BIST 100</div>
            <div class="market-chip-val">${m.bist.price.toLocaleString("tr-TR")}</div>
            <div class="market-chip-sub">${m.bist.change >= 0 ? "+" : ""}${m.bist.change}%</div>
          </a>`
        : "";

      marketCardsHtml = `<div class="market-strip">${fxHtml}${goldHtml}${bistHtml}</div>`;
    }

    const conceptItem = {
      category: "Finans • Günün Kavramı",
      title: concept.title,
      summary: concept.summary,
      source: concept.source,
      pubDisplay: "Günlük Kavram",
      url: concept.url
    };

    const showConcept = !state.unreadOnly || !isCardReadToday(cardKey(conceptItem));
    const tips = STATIC.stockTips || [];
    const tipToday = tips.length ? tips[dayIdx % tips.length] : null;

    const financeGuideHtml = `
      <div class="feed-group">
        <article class="story-row" data-open-fin-guide="tips">
          <div class="eyebrow">
            <span class="eyebrow-dot dot-finance" aria-hidden="true"></span>
            <span class="eyebrow-cat">Borsa İlkeleri</span>
            <span>· 6 Temel Kural</span>
          </div>
          <h3 class="story-title">${tipToday ? escapeHtml(tipToday.title) : "Borsada Temel Yatırım İlkeleri"}</h3>
          ${tipToday ? `<p class="story-excerpt">${escapeHtml(formatBriefSummary(tipToday.summary, 115))}</p>` : ""}
        </article>
        <article class="story-row" data-open-fin-guide="signals">
          <div class="eyebrow">
            <span class="eyebrow-dot dot-finance" aria-hidden="true"></span>
            <span class="eyebrow-cat">Yükseliş &amp; Düşüş Rehberi</span>
            <span>· 4 Ana Etken</span>
          </div>
          <h3 class="story-title">Faiz, Dolar, Altın ve Borsa Hareketlerini Yorumlama</h3>
          <p class="story-excerpt">Piyasaların neden yükselip düştüğünü tek dokunuşla basitçe okuyun.</p>
        </article>
      </div>
    `;

    return `
      <section class="section-block">
        ${sectionHeader("finans", "Finans", 4, true)}
        ${marketCardsHtml}
        ${showConcept ? `<div class="feed-group">${renderEditorialStory(conceptItem, { showEpistemic: false })}</div>` : ""}
        ${financeGuideHtml}
        ${(b.sections.finans || []).map((s) => renderSourceColumn(s, maxPerSource)).join("")}
      </section>
    `;
  }

  function getCombinedLiveHistoryItems() {
    const base = (state.liveHistory && state.liveHistory.length)
      ? state.liveHistory
      : ((state.briefing && state.briefing.history && state.briefing.history.items) || []);
    const extras = state.liveHistoryExtras || [];
    return [...base, ...extras];
  }

  function isDossierSaved(id) {
    return (state.user.savedDossiers || []).some((d) => d.id === id);
  }

  function toggleSaveDossier(dossier) {
    if (!dossier || !dossier.id) return;
    if (isDossierSaved(dossier.id)) {
      state.user.savedDossiers = state.user.savedDossiers.filter((d) => d.id !== dossier.id);
      showToast("Tarih dosyası beğenilenlerden çıkarıldı.");
    } else {
      state.user.savedDossiers.unshift(Object.assign({}, dossier, { savedAt: new Date().toLocaleDateString("tr-TR") }));
      showToast("Tarih dosyası Kayıtlar & Notlar'a kaydedildi!");
    }
    saveUserProgress();
    render();
  }

  function addPersonalNote(title, topic, content, dossierId = "") {
    const cleanContent = (content || "").trim();
    if (!cleanContent) {
      showToast("Lütfen not metni girin.");
      return;
    }
    state.user.notes.unshift({
      id: "note_" + Date.now(),
      title: (title || "Kişisel Not").trim(),
      topic: topic || "Genel",
      content: cleanContent,
      dossierId: dossierId || "",
      createdAt: new Date().toLocaleString("tr-TR")
    });
    saveUserProgress();
    showToast("Notunuz kaydedildi!");
  }

  function renderDossierCard(d, isDailySpotlight = false) {
    const isFav = isDossierSaved(d.id);
    const isRead = isCardReadToday(d.id);
    const attachedNotes = (state.user.notes || []).filter((n) => n.dossierId === d.id);
    const intro = formatBriefSummary(d.howItStarted, 130);
    const dImg = (state.briefing && state.briefing.dossierImages && state.briefing.dossierImages[d.id]) || null;
    const imgUrl = dImg ? dImg.imageUrl : "";
    const hasImg = hasValidImage(imgUrl);

    return `
      <div class="feed-group">
        <article class="${hasImg ? "story-hero" : "story-row"} ${isRead ? "is-read" : ""}" data-open-dossier="${escapeHtml(d.id)}">
          ${hasImg ? renderHeroMediaHtml(imgUrl, d.title) : ""}
          <div class="eyebrow">
            <span class="eyebrow-dot dot-history" aria-hidden="true"></span>
            <span class="eyebrow-cat">${escapeHtml(isDailySpotlight ? "Günün Tarih Dosyası" : d.category)}</span>
            <span>· ${escapeHtml(d.era)}</span>
            ${attachedNotes.length ? `<span>· ${attachedNotes.length} Not</span>` : ""}
          </div>
          <h3 class="story-title">${escapeHtml(d.title)}</h3>
          <p class="story-excerpt">${escapeHtml(intro)}</p>
          <div class="story-actions">
            <span class="source-link-inline">${escapeHtml(d.geography)}</span>
            <div class="row-icon-group">
              <button class="micro-action-btn ${isFav ? "active" : ""}" data-fav-dossier="${escapeHtml(d.id)}" title="Beğen ve Kaydet" aria-label="Beğen">
                ${isFav ? SVG_STAR_FILLED : SVG_STAR}
              </button>
              <button class="micro-action-btn ${isRead ? "active" : ""}" data-read-key="${escapeHtml(d.id)}" title="Okundu işaretle" aria-label="Okundu">
                ${SVG_CHECK}
              </button>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  function getCombinedLiveHistoryItems() {
    const base = (state.liveHistory && state.liveHistory.length)
      ? state.liveHistory
      : ((state.briefing && state.briefing.history && state.briefing.history.items) || []);
    const extras = state.liveHistoryExtras || [];
    return [...base, ...extras];
  }

  function renderHistoryCultureSection(limit = 15, expanded = false) {
    const allHist = getCombinedLiveHistoryItems();
    const visibleLimit = expanded ? (state.historyVisibleCount || 15) : limit;
    let histItems = allHist.slice(0, visibleLimit);
    if (state.unreadOnly) histItems = histItems.filter((it) => !isCardReadToday(cardKey(it)));

    const historyBody = allHist.length
      ? histItems.length
        ? `<div class="feed-group">${histItems.map((it) => renderEditorialStory(it, { showEpistemic: false, isHero: hasValidImage(it.imageUrl) && it === histItems[0] })).join("")}</div>`
        : `<div class="empty-box" style="margin-bottom:14px;">Bugünkü Tarihte Bugün kartlarının tamamını okudunuz.</div>`
      : `<div class="error-state-box" style="margin-bottom:14px;">Wikipedia Tarihte Bugün verisi yükleniyor veya ulaşılamadı.</div>`;

    return `
      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">Tarih &amp; Genel Kültür <span class="tag tag-accent">${todayKey()}</span></h2>
          <button class="btn" style="min-height:34px; padding:4px 12px; font-size:0.76rem;" id="refreshOtdBtn">${SVG_REFRESH} Yenile</button>
        </div>

        <div style="display:flex; gap:8px; margin-bottom:14px;">
          <input type="search" id="wikiHistoryInput" class="search-input" placeholder="Wikipedia'da tarih veya kültür ara..." value="${escapeHtml(state.wikiQuery)}" />
          <button class="btn btn-accent" id="wikiHistoryBtn" style="flex-shrink:0;">Ara</button>
        </div>

        ${state.wikiResults.length
        ? `<div class="feed-group">
                ${state.wikiResults
          .map((w) =>
            renderEditorialStory(
              {
                category: "Wikipedia Canlı Arama",
                title: w.title,
                summary: w.extract || "Wikipedia Türkçe özeti.",
                source: w.source,
                pubDisplay: "Canlı API",
                url: w.url,
                imageUrl: w.imageUrl || "",
                largeImageUrl: w.largeImageUrl || w.imageUrl || "",
                imageCaption: w.imageCaption || w.title
              },
              { showEpistemic: false, isHero: false }
            )
          )
          .join("")}
               </div>`
        : ""
      }

        ${historyBody}

        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
          <button class="btn btn-accent" id="loadMoreHistoryBtn" ${state.historyLoadingMore ? "disabled" : ""}>${state.historyLoadingMore ? "Yükleniyor..." : "Daha Fazla Tarih &amp; Kültür Yükle"}</button>
        </div>
      </section>
    `;
  }

  function extractEnglishWordsFromArticle(article) {
    const lex = STATIC.englishNewsLexicon || {};
    const text = `${article.title || ""} ${article.summary || ""}`;
    const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
    const rawTokens = text.toLowerCase().match(/[a-z]{5,}/g) || [];

    const matched = [];
    const seen = new Set();

    const tryLookup = (tok) => {
      if (lex[tok]) return tok;
      if (tok.endsWith("ies") && lex[tok.slice(0, -3) + "y"]) return tok.slice(0, -3) + "y";
      if (tok.endsWith("ied") && lex[tok.slice(0, -3) + "y"]) return tok.slice(0, -3) + "y";
      if (tok.endsWith("s") && lex[tok.slice(0, -1)]) return tok.slice(0, -1);
      if (tok.endsWith("es") && lex[tok.slice(0, -2)]) return tok.slice(0, -2);
      if (tok.endsWith("ed") && lex[tok.slice(0, -2)]) return tok.slice(0, -2);
      if (tok.endsWith("ed") && lex[tok.slice(0, -1)]) return tok.slice(0, -1);
      if (tok.endsWith("ing") && lex[tok.slice(0, -3)]) return tok.slice(0, -3);
      if (tok.endsWith("ing") && lex[tok.slice(0, -3) + "e"]) return tok.slice(0, -3) + "e";
      if (tok.endsWith("ly") && lex[tok.slice(0, -2)]) return tok.slice(0, -2);
      return null;
    };

    for (const tok of rawTokens) {
      if (EN_TRIVIAL_STOPWORDS.has(tok)) continue;
      const key = tryLookup(tok);
      if (key && !seen.has(key)) {
        seen.add(key);
        const newsSentence = sentences.find((s) => new RegExp(`\\b${tok}\\b`, "i").test(s)) || article.title;
        matched.push({
          word: key,
          surface: tok,
          tr: lex[key].tr,
          newsSentence,
          example: lex[key].example,
          source: article.source,
          articleUrl: article.url
        });
        if (matched.length >= 6) break;
      }
    }
    return matched;
  }

  function computeTodayEnglishData() {
    if (!state.briefing) return null;
    if (!state.liveEnglish) {
      initDailyEnglishSet(false);
    }
    return state.liveEnglish;
  }

  function autoCollectTodayEnglishVocab() {
    const enData = computeTodayEnglishData();
    if (!enData || !enData.words.length) return;

    const existing = new Set(state.user.vocabNotebook.map((v) => v.word.toLowerCase()));
    let added = 0;
    const today = todayKey();
    enData.words.forEach((w) => {
      if (!existing.has(w.word.toLowerCase())) {
        existing.add(w.word.toLowerCase());
        state.user.vocabNotebook.unshift({
          word: w.word,
          tr: w.tr,
          newsSentence: w.newsSentence,
          example: w.example,
          source: w.source,
          articleUrl: w.articleUrl,
          addedDate: today,
          srsLevel: 0,
          nextReviewDate: today
        });
        added++;
      }
    });
    if (added > 0) saveUserProgress();
  }

  function renderEnglishSection() {
    const enData = computeTodayEnglishData();
    if (!enData) {
      return `
        <section class="section-block">
          ${sectionHeader("ingilizce", "İngilizce Pratiği", 4)}
          <div class="error-state-box">Veri şu an bu kaynaktan alınamadı (BBC World News / Reuters akışı yok)</div>
        </section>
      `;
    }

    const { article: bestArticle, words: bestWords } = enData;

    return `
      <section class="section-block">
        ${sectionHeader("ingilizce", "İngilizce Pratiği — 5 Kelime", 4)}
        <div class="feed-group">${renderEditorialStory(bestArticle, { showEpistemic: false, isHero: hasValidImage(bestArticle.imageUrl) })}</div>
        <div style="margin-bottom:14px; display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <button class="btn" id="speakEnArticleBtn" data-text="${escapeHtml(bestArticle.title + '. ' + bestArticle.summary)}">${SVG_SPEAKER} Haberi Dinle</button>
          <button class="btn" data-goto-cat="vocab">Kelime Defterim (${state.user.vocabNotebook.length})</button>
        </div>

        <div class="vocab-grid">
          ${bestWords
        .map(
          (w, idx) => `
            <div class="card card-clickable" data-open-vocab="${idx}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
                <span class="pill pill-info">Kelime ${idx + 1}</span>
                <button class="micro-action-btn" data-speak-word="${escapeHtml(w.word)}" title="Sesli Dinle" aria-label="Dinle">${SVG_SPEAKER}</button>
              </div>
              <div class="vocab-word" style="text-transform:capitalize;">${escapeHtml(w.word)}</div>
              <div class="vocab-tr">${escapeHtml(w.tr)}</div>
            </div>`
        )
        .join("")}
        </div>
        <div style="margin-top:16px;">${renderDueReviewsBlock(true)}</div>
      </section>
    `;
  }

  function buildTodayQuizQuestions(customSeed = null) {
    const b = state.briefing;
    if (!b) return [];
    const tk = todayKey();
    const seedVal = customSeed !== null ? customSeed : (state.quizSeedOffset || 0);
    const seedKey = `${tk}#quiz#${seedVal}`;
    const questions = [];

    // 1. Live Wikipedia "Tarihte Bugün" Questions (up to 2 per test set: Year + Subject Match)
    const liveHist = getCombinedLiveHistoryItems();
    const now = new Date();
    const dayLabel = `${String(now.getDate()).padStart(2, "0")}.${String(now.getMonth() + 1).padStart(2, "0")}`;

    const yearCandidates = seededShuffle(
      liveHist.filter((it) => {
        const y = parseInt(it.year, 10);
        return !Number.isNaN(y) && y >= 900 && y <= 2024 && it.eventText && !String(it.eventText).includes(String(y));
      }),
      `${seedKey}#otdY`
    );

    if (yearCandidates.length > 0) {
      const h1 = yearCandidates[0];
      const yr = parseInt(h1.year, 10);
      const offsets = seededShuffle([-22, -11, -6, 7, 13, 19], `${seedKey}#off1`);
      const opts = [String(yr)];
      for (const off of offsets) {
        const cand = yr + off;
        if (cand >= 600 && cand <= 2025 && !opts.includes(String(cand))) opts.push(String(cand));
        if (opts.length >= 4) break;
      }
      const sortedOpts = opts.sort((a, z) => Number(a) - Number(z));
      questions.push({
        id: `dyn_otd_yr_${tk}_${seedVal}_0`,
        category: `Tarihte Bugün (${dayLabel})`,
        tag: `Tarihte Bugün (${dayLabel})`,
        q: `Tarihte bugün (${dayLabel}) yaşanan şu gelişme hangi yılda gerçekleşmiştir: "${firstSentence(h1.eventText, 130)}"?`,
        options: sortedOpts,
        answer: sortedOpts.indexOf(String(yr)),
        exp: h1.summary || `Wikipedia kayıtlarına göre bu olay ${yr} yılında yaşandı.`,
        source: h1.source || "Wikipedia On This Day",
        sourceUrl: h1.url || "https://tr.wikipedia.org"
      });
    }

    const topicPool = seededShuffle(
      liveHist.filter((it) => it.pageTitle && it.pageTitle !== "Wikipedia" && it.eventText && !it.eventText.toLowerCase().includes(it.pageTitle.toLowerCase().slice(0, 6))),
      `${seedKey}#otdT`
    );
    if (topicPool.length >= 4) {
      const target = topicPool[0];
      const wrongTitles = topicPool.slice(1, 4).map((x) => x.pageTitle);
      const rotated = seededShuffle([target.pageTitle, ...wrongTitles], `${seedKey}#otdTOpts`);
      questions.push({
        id: `dyn_otd_top_${tk}_${seedVal}_1`,
        category: `Tarih & Kişiler (${dayLabel})`,
        tag: `Tarihte Bugün (${dayLabel})`,
        q: `Tarihte bugün (${dayLabel}${target.year ? ` · ${target.year}` : ""}) şu kayıt hangi isim veya konuyla ilgilidir: "${firstSentence(target.eventText, 125)}"?`,
        options: rotated,
        answer: rotated.indexOf(target.pageTitle),
        exp: target.summary || `${target.pageTitle}: ${target.eventText}`,
        source: target.source || "Wikipedia On This Day",
        sourceUrl: target.url || "https://tr.wikipedia.org"
      });
    }

    // 2. Live English Vocabulary Questions (up to 2 per test set: Meaning + News Cloze)
    const enData = computeTodayEnglishData();
    const lexVals = Object.values(STATIC.englishNewsLexicon || {});
    if (enData && enData.words && enData.words.length > 0) {
      const shuffledEn = seededShuffle(enData.words, `${seedKey}#enQ`);
      const w1 = shuffledEn[0];
      if (w1 && w1.tr) {
        const otherTodayTr = shuffledEn.slice(1).map((x) => x.tr).filter((t) => t && t !== w1.tr);
        const fillPool = seededShuffle(lexVals.map((e) => e.tr).filter((t) => t && t !== w1.tr && !otherTodayTr.includes(t)), `${seedKey}#enDist`);
        const distractors = [...otherTodayTr, ...fillPool].slice(0, 3);
        const opts = seededShuffle([w1.tr, ...distractors], `${seedKey}#enOpts1`);
        questions.push({
          id: `dyn_en_tr_${tk}_${seedVal}_0`,
          category: "İngilizce Pratiği",
          tag: "Günün İngilizce Kelimesi",
          q: `Bugünkü haber setindeki "${w1.word}"${w1.phonetic ? ` (${w1.phonetic})` : ""} kelimesinin Türkçe anlamı nedir?`,
          options: opts,
          answer: opts.indexOf(w1.tr),
          exp: `"${w1.word}" → "${w1.tr}". Canlı haberde: "${w1.newsSentence || w1.example}"`,
          source: w1.source || "BBC / The Guardian",
          sourceUrl: w1.articleUrl || "https://www.bbc.com/news/world"
        });
      }

      if (shuffledEn.length >= 2) {
        const w2 = shuffledEn[1];
        const sent = w2.newsSentence || w2.example || "";
        const targetTok = w2.surface || w2.word;
        const blankRe = new RegExp(`\\b${targetTok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
        if (blankRe.test(sent)) {
          const masked = sent.replace(blankRe, "______");
          const sameSetOthers = shuffledEn.filter((x) => x.word !== w2.word).map((x) => x.surface || x.word);
          const fallbackWords = seededShuffle(Object.keys(STATIC.englishNewsLexicon || {}).filter((k) => k !== w2.word && !sameSetOthers.includes(k)), `${seedKey}#clozeFill`);
          const distractors = [...sameSetOthers, ...fallbackWords].slice(0, 3);
          const opts = seededShuffle([targetTok, ...distractors], `${seedKey}#clozeOpts`);
          questions.push({
            id: `dyn_en_cloze_${tk}_${seedVal}_1`,
            category: "İngilizce Cümle Tamamlama",
            tag: "İngilizce Pratiği",
            q: `Canlı haber cümlesindeki boşluğu hangi kelime doğru tamamlar?\n"${firstSentence(masked, 135)}"`,
            options: opts,
            answer: opts.indexOf(targetTok),
            exp: `Doğru kelime "${targetTok}" (${w2.tr || "haber terimi"}). Tam cümle: "${sent}"`,
            source: w2.source || "BBC / The Guardian",
            sourceUrl: w2.articleUrl || "https://www.bbc.com/news/world"
          });
        }
      }
    }

    // 3. Live Today News & Finance Questions (2 questions from on-screen Bilim / Gündem / Markets)
    const m = b.markets;
    const marketChoices = [];
    if (m && m.ok) {
      const usd = (m.currencies || []).find((c) => c.code === "USD/TRY");
      if (usd) {
        const real = usd.price;
        marketChoices.push({
          id: `dyn_fin_usd_${tk}_${seedVal}`,
          category: "Finans & Piyasa",
          tag: "Canlı Piyasa",
          q: "Bugünkü canlı kur verilerine göre 1 ABD Doları (USD/TRY) yaklaşık kaç TL seviyesindedir?",
          options: seededShuffle([`${(real - 2.4).toFixed(2)} ₺`, `${real.toFixed(2)} ₺`, `${(real + 2.8).toFixed(2)} ₺`, `${(real + 5.6).toFixed(2)} ₺`], `${seedKey}#usd`),
          correctVal: `${real.toFixed(2)} ₺`,
          exp: `Bugünkü ECB/Frankfurter piyasa verisine göre 1 USD = ${real.toFixed(4)} ₺ olarak ölçüldü.`,
          source: "ECB / Frankfurter",
          sourceUrl: "https://www.frankfurter.app"
        });
      }
      if (m.bist && m.bist.price) {
        const p = Math.round(m.bist.price);
        marketChoices.push({
          id: `dyn_fin_bist_${tk}_${seedVal}`,
          category: "Finans & Borsa",
          tag: "BIST 100",
          q: "Bugünkü canlı verilere göre Borsa İstanbul BIST 100 endeksi hangi seviyede işlem görüyor?",
          options: seededShuffle([
            (p - 650).toLocaleString("tr-TR"),
            p.toLocaleString("tr-TR"),
            (p + 580).toLocaleString("tr-TR"),
            (p + 1240).toLocaleString("tr-TR")
          ], `${seedKey}#bist`),
          correctVal: p.toLocaleString("tr-TR"),
          exp: `Günün canlı verisinde BIST 100 endeksi ${m.bist.price.toLocaleString("tr-TR")} (%${m.bist.change >= 0 ? "+" : ""}${m.bist.change}) seviyesindedir.`,
          source: "Yahoo Finance (XU100.IS)",
          sourceUrl: m.bist.url || "https://finance.yahoo.com/quote/XU100.IS"
        });
      }
    }
    if (marketChoices.length > 0) {
      const pickedM = marketChoices[seedVal % marketChoices.length];
      questions.push({
        id: pickedM.id,
        category: pickedM.category,
        tag: pickedM.tag,
        q: pickedM.q,
        options: pickedM.options,
        answer: pickedM.options.indexOf(pickedM.correctVal),
        exp: pickedM.exp,
        source: pickedM.source,
        sourceUrl: pickedM.sourceUrl
      });
    }

    // Headline-to-Category recognition using today's live Bilim / Finans / Futbol / Gündem headlines
    const bucketPool = [];
    [["bilim", "Bilim"], ["finans", "Finans"], ["futbol", "Futbol"], ["tr_siyaset", "Türkiye Siyaseti"]].forEach(([ck, lbl]) => {
      const items = [];
      ((b.sections && b.sections[ck]) || []).forEach((s) => { if (s.ok && s.items) items.push(...s.items); });
      if (items.length) bucketPool.push({ catKey: ck, label: lbl, items });
    });
    if (bucketPool.length >= 4) {
      const shuffledBuckets = seededShuffle(bucketPool, `${seedKey}#catB`);
      const targetBucket = shuffledBuckets[0];
      const itemPool = seededShuffle(targetBucket.items, `${seedKey}#itemPick`);
      const lead = itemPool[0];
      if (lead && lead.title) {
        const wrongTitles = shuffledBuckets.slice(1, 4).map((bk) => seededShuffle(bk.items, `${seedKey}#w_${bk.catKey}`)[0].title);
        const opts = seededShuffle([lead.title, ...wrongTitles], `${seedKey}#headOpts`);
        questions.push({
          id: `dyn_news_cat_${tk}_${seedVal}`,
          category: `Günün ${targetBucket.label} Akışı`,
          tag: targetBucket.label,
          q: `Aşağıdaki başlıklardan hangisi bugünkü "${targetBucket.label}" akışında (${lead.source}) yer alan gelişmedir?`,
          options: opts,
          answer: opts.indexOf(lead.title),
          exp: `"${lead.title}" bugün ${lead.source} tarafından ${targetBucket.label} kategorisinde yayımlandı.`,
          source: lead.source || targetBucket.label,
          sourceUrl: lead.url || "#"
        });
      }
    }

    return questions;
  }

  function renderDailyQuizSection(compact = false) {
    const questions = buildTodayQuizQuestions();
    const tk = todayKey();
    const roundKey = `${tk}#${state.quizSeedOffset || 0}`;
    const answers = state.user.dailyQuiz[roundKey] || {};
    const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
    const correctCount = questions.filter((q) => answers[q.id] === q.answer).length;
    const visibleQuestions = compact ? questions.slice(0, 2) : questions;

    return `
      <section class="section-block">
        <div class="section-head">
          <div>
            <h2 class="section-title">
              Günlük Canlı Mini Test
              <span class="tag tag-accent">${correctCount} / ${questions.length}</span>
            </h2>
            <div class="section-sub">Tarih: ${tk} · Canlı Wikipedia, İngilizce ve haberlerden üretildi (Set #${(state.quizSeedOffset || 0) + 1})</div>
          </div>
          <button class="btn btn-accent" style="min-height:34px; padding:5px 12px; font-size:0.76rem;" data-new-quiz-set="1">Yeni Test Oluştur</button>
        </div>

        ${visibleQuestions.length ? `
        <div class="compare-grid">
          ${visibleQuestions
        .map((q, idx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          return `
              <div class="card">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
                    <span class="tag tag-accent">Soru ${idx + 1} · ${escapeHtml(q.category)}</span>
                    <span class="tag tag-warn">Kaynaklı</span>
                  </div>
                  <h3 class="card-title" style="margin-bottom:10px;">${escapeHtml(q.q)}</h3>
                  <div class="quiz-options">
                    ${(q.options || [])
              .map((opt, oIdx) => {
                let cls = "quiz-option";
                if (isAnswered) {
                  if (oIdx === q.answer) cls += " correct";
                  else if (oIdx === picked) cls += " wrong";
                }
                return `<button class="${cls}" data-quiz-qid="${escapeHtml(q.id)}" data-quiz-opt="${oIdx}" ${isAnswered ? "disabled" : ""}>${String.fromCharCode(65 + oIdx)}) ${escapeHtml(opt)}</button>`;
              })
              .join("")}
                  </div>
                  ${isAnswered
              ? `<div class="sheet-section" style="margin-top:10px;">
                           <strong>${picked === q.answer ? "Doğru." : "Yanlış."}</strong> ${escapeHtml(q.exp)}
                         </div>`
              : ""
            }
                </div>
                <div class="story-actions" style="margin-top:12px;">
                  <span class="section-sub">Kaynakça: ${escapeHtml(q.source)}</span>
                  <a class="source-link-inline" href="${escapeHtml(q.sourceUrl)}" target="_blank" rel="noopener noreferrer"><span>Kaynağa Git</span> ${SVG_ARROW_NE}</a>
                </div>
              </div>`;
        })
        .join("")}
        </div>` : `<div class="empty-box">Canlı soru üretmek için haber veya Wikipedia akışı bekleniyor.</div>`}
        ${compact && questions.length > 2
        ? `<div style="margin-top:12px;"><button class="btn btn-accent" data-goto-cat="quiz">Bugünkü Tüm Soruları Çöz (${answeredCount}/${questions.length})</button></div>`
        : ""
      }
      </section>
    `;
  }

  function exportFullProfileBackup() {
    const payload = {
      version: 1,
      app: "BugununBrifingi",
      exportedAt: new Date().toISOString(),
      user: state.user
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    triggerDownload(blob, `gunluk-brifing-yedek-${todayKey()}.json`);
    showToast("Tam profil yedeği indirildi.");
  }

  function importFullProfileBackup(file, onDone = null) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        const u = parsed && parsed.user ? parsed.user : parsed;
        if (!u || typeof u !== "object") throw new Error("Geçersiz yedek dosyası.");

        const mergeBy = (existing, incoming, getId) => {
          const out = [...(existing || [])];
          const seen = new Set(out.map(getId));
          (incoming || []).forEach((it) => {
            const k = it ? getId(it) : "";
            if (k && !seen.has(k)) {
              seen.add(k);
              out.push(it);
            }
          });
          return out;
        };

        state.user.savedItems = mergeBy(state.user.savedItems, u.savedItems, (i) => i.url || i.title);
        state.user.savedDossiers = mergeBy(state.user.savedDossiers, u.savedDossiers, (d) => d.id);
        state.user.notes = mergeBy(state.user.notes, u.notes, (n) => n.id);
        state.user.vocabNotebook = mergeBy(state.user.vocabNotebook, u.vocabNotebook, (v) => (v.word || "").toLowerCase());
        state.user.conceptNotebook = mergeBy(state.user.conceptNotebook, u.conceptNotebook, (c) => c.id || (c.title || "").toLowerCase());

        if (u.streak && Array.isArray(u.streak.activeDays)) {
          const days = new Set([...(state.user.streak.activeDays || []), ...u.streak.activeDays]);
          state.user.streak.activeDays = Array.from(days).sort();
        }
        if (u.readCards && typeof u.readCards === "object") {
          Object.keys(u.readCards).forEach((dk) => {
            const merged = new Set([...(state.user.readCards[dk] || []), ...(u.readCards[dk] || [])]);
            state.user.readCards[dk] = Array.from(merged);
          });
        }
        if (u.dailyQuiz && typeof u.dailyQuiz === "object") {
          Object.keys(u.dailyQuiz).forEach((dk) => {
            state.user.dailyQuiz[dk] = Object.assign({}, u.dailyQuiz[dk], state.user.dailyQuiz[dk] || {});
          });
        }
        if (u.bottomMiniQuiz && typeof u.bottomMiniQuiz === "object") {
          Object.keys(u.bottomMiniQuiz).forEach((dk) => {
            state.user.bottomMiniQuiz[dk] = Object.assign({}, u.bottomMiniQuiz[dk], state.user.bottomMiniQuiz[dk] || {});
          });
        }

        saveUserProgress();
        showToast("Profil yedeği başarıyla geri yüklendi.");
        if (typeof onDone === "function") onDone();
        render();
      } catch {
        showToast("Yedek dosyası okunamadı. Lütfen geçerli JSON seçin.");
      }
    };
    reader.readAsText(file, "UTF-8");
  }

  function openAddNoteSheet() {
    openBottomSheet({
      badgesHtml: `<span class="pill pill-info">Yeni Kişisel Not</span>`,
      title: "Not Defterine Ekle",
      bodyHtml: `
        <div class="sheet-section">
          <div class="sheet-section-lbl">Başlık &amp; Konu</div>
          <div class="dossier-grid" style="margin-top:6px;">
            <input type="text" id="sheetNoteTitleInp" class="search-input" placeholder="Not başlığı (ör. Timur üzerine çıkarım)..." />
            <select id="sheetNoteTopicInp" class="search-input">
              <option value="Tarih">Tarih</option>
              <option value="Siyaset">Siyaset</option>
              <option value="Bilim">Bilim</option>
              <option value="Finans">Finans</option>
              <option value="Genel">Genel</option>
            </select>
          </div>
          <textarea id="sheetNoteContentInp" class="note-textarea" style="margin-top:10px;" placeholder="Öğrendiklerini, yorumlarını veya tekrar bakmak istediklerini yaz..."></textarea>
        </div>
      `,
      footerHtml: `<button class="btn btn-accent" id="sheetSaveNoteAction" style="margin-left:auto;">Notu Kaydet</button>`,
      onBind: (sh) => {
        sh.querySelector("#sheetSaveNoteAction").addEventListener("click", () => {
          const t = sh.querySelector("#sheetNoteTitleInp").value;
          const tp = sh.querySelector("#sheetNoteTopicInp").value;
          const c = sh.querySelector("#sheetNoteContentInp").value;
          if (!c.trim()) { showToast("Lütfen not metni girin."); return; }
          addPersonalNote(t, tp, c);
          closeBottomSheet();
          render();
        });
      }
    });
  }

  function openAddConceptSheet() {
    openBottomSheet({
      badgesHtml: `<span class="pill pill-info">Aralıklı Tekrar (SRS)</span>`,
      title: "Kavram Defterine Terim Ekle",
      bodyHtml: `
        <div class="sheet-section">
          <div class="sheet-section-lbl">Terim &amp; Kategori</div>
          <div class="dossier-grid" style="margin-top:6px;">
            <input type="text" id="sheetConceptTitleInp" class="search-input" placeholder="Terim (ör. Reel Getiri, xG, Çekirdek Enflasyon)..." />
            <select id="sheetConceptCatInp" class="search-input">
              <option value="Finans">Finans</option>
              <option value="Siyaset">Siyaset</option>
              <option value="Bilim">Bilim</option>
              <option value="Tarih & Kültür">Tarih &amp; Kültür</option>
              <option value="Futbol">Futbol</option>
              <option value="Genel">Genel</option>
            </select>
          </div>
          <textarea id="sheetConceptSummaryInp" class="note-textarea" style="margin-top:10px;" placeholder="Kısa ve net tanımını yaz..."></textarea>
        </div>
      `,
      footerHtml: `<button class="btn btn-accent" id="sheetSaveConceptAction" style="margin-left:auto;">Kaydet ve Tekrar Planla</button>`,
      onBind: (sh) => {
        sh.querySelector("#sheetSaveConceptAction").addEventListener("click", () => {
          const t = sh.querySelector("#sheetConceptTitleInp").value;
          const cat = sh.querySelector("#sheetConceptCatInp").value;
          const s = sh.querySelector("#sheetConceptSummaryInp").value;
          if (!t.trim() || !s.trim()) { showToast("Lütfen kavram başlığı ve tanımı girin."); return; }
          closeBottomSheet();
          saveToConceptNotebook(t, s, cat);
        });
      }
    });
  }

  function renderSavedView() {
    const items = state.user.savedItems || [];
    const dossiers = state.user.savedDossiers || [];
    const notes = state.user.notes || [];
    const tab = state.savedSubTab || "all";

    const showItems = tab === "all" || tab === "items";
    const showDossiers = tab === "all" || tab === "dossiers";
    const showNotes = tab === "all" || tab === "notes";

    return `
      <section class="section-block">
        <div class="subview-top-row">
          <h2 class="section-title">Kaydedilenler &amp; Notlar</h2>
          <button class="btn btn-accent" id="openAddNoteBtn">+ Not Ekle</button>
        </div>

        <div class="filter-pills">
          <button class="filter-pill ${tab === "all" ? "active" : ""}" data-saved-tab="all">Tümü (${items.length + dossiers.length + notes.length})</button>
          <button class="filter-pill ${tab === "items" ? "active" : ""}" data-saved-tab="items">Haberler (${items.length})</button>
          <button class="filter-pill ${tab === "dossiers" ? "active" : ""}" data-saved-tab="dossiers">Tarih (${dossiers.length})</button>
          <button class="filter-pill ${tab === "notes" ? "active" : ""}" data-saved-tab="notes">Notlar (${notes.length})</button>
        </div>

        ${showItems ? `
          <div style="margin-bottom:24px;">
            <div class="section-head">
              <h3 class="section-title">Sonra Oku (${items.length})</h3>
              ${items.length ? `<button class="btn" style="min-height:34px; padding:4px 12px; font-size:0.76rem;" id="clearSavedBtn">Temizle</button>` : ""}
            </div>
            ${items.length
          ? `<div class="feed-group">${items.map((it) => renderEditorialStory(it, { showEpistemic: true, isHero: false })).join("")}</div>`
          : `<div class="empty-box">Henüz kaydedilmiş haber yok. Akıştaki yer imi butonuna basarak buraya ekleyebilirsiniz.</div>`
        }
          </div>` : ""}

        ${showDossiers ? `
          <div style="margin-bottom:24px;">
            <div class="section-head">
              <h3 class="section-title">Beğenilen Tarih Dosyaları (${dossiers.length})</h3>
            </div>
            ${dossiers.length
          ? dossiers.map((d) => renderDossierCard(d, false)).join("")
          : `<div class="empty-box">Henüz beğenilen tarih dosyası yok.</div>`
        }
          </div>` : ""}

        ${showNotes ? `
          <div style="margin-bottom:24px;">
            <div class="section-head">
              <h3 class="section-title">Kişisel Notlar (${notes.length})</h3>
            </div>
            ${notes.length
          ? `<div class="feed-group">
                  ${notes.map((n) => `
                    <div class="story-row" style="cursor:default;">
                      <div class="eyebrow">
                        <span class="eyebrow-dot dot-history" aria-hidden="true"></span>
                        <span class="eyebrow-cat">${escapeHtml(n.topic || "Genel")}</span>
                        <span>· ${escapeHtml(n.createdAt || "")}</span>
                      </div>
                      <h4 class="story-title">${escapeHtml(n.title)}</h4>
                      <p class="card-summary" style="white-space:pre-wrap; margin-top:6px;">${escapeHtml(n.content)}</p>
                      <div class="story-actions">
                        <span></span>
                        <button class="micro-action-btn" data-del-note="${escapeHtml(n.id)}" title="Notu Sil" aria-label="Sil">✕</button>
                      </div>
                    </div>`).join("")}
                 </div>`
          : `<div class="empty-box">Henüz kişisel notunuz yok. Sağ üstteki <strong>+ Not Ekle</strong> butonunu kullanabilirsiniz.</div>`
        }
          </div>` : ""}

        <div class="backup-bar">
          <div>
            <div class="sheet-section-lbl" style="margin-bottom:2px;">Tam Profil Yedeği (iPhone Safari Koruması)</div>
            <div class="section-sub">Okunanlar, seri (${state.user.streak.count || 0} gün), notlar, kavramlar ve kelimeleri tek dosyada yedekleyin.</div>
          </div>
          <div class="backup-actions">
            <button class="btn btn-accent" id="exportBackupBtn">Yedek İndir (.json)</button>
            <button class="btn" id="importBackupBtn">Yedekten Yükle</button>
            <input type="file" id="importBackupFile" accept=".json,application/json" class="hidden" />
          </div>
        </div>
      </section>
    `;
  }

  function exportVocabJson() {
    const blob = new Blob([JSON.stringify(state.user.vocabNotebook, null, 2)], { type: "application/json;charset=utf-8" });
    triggerDownload(blob, `kelime-defteri-${todayKey()}.json`);
  }

  function exportVocabCsv() {
    const csvEscape = (v) => `"${String(v || "").replace(/"/g, '""')}"`;
    const headers = ["Kelime", "Türkçe Anlamı", "Haber Cümlesi", "Örnek Cümle", "Kaynak", "Haber URL", "Eklenme Tarihi"];
    const rows = state.user.vocabNotebook.map((v) =>
      [v.word, v.tr, v.newsSentence, v.example, v.source, v.articleUrl, v.addedDate].map(csvEscape).join(",")
    );
    const csvContent = "\uFEFF" + [headers.map(csvEscape).join(","), ...rows].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
    triggerDownload(blob, `kelime-defteri-${todayKey()}.csv`);
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function renderDueReviewsBlock(compact = false) {
    const { dueVocab, dueConcepts, totalDue } = getDueSrsSummary();
    if (totalDue === 0) {
      return compact
        ? ""
        : `
          <div class="flash-stage" style="cursor:default; min-height:210px; text-align:center; justify-content:center;">
            <div>
              <span class="flash-pill">Bugünkü Tekrarlar Tamamlandı</span>
              <div class="flash-front-word" style="margin-top:14px; font-size:1.45rem;">Tüm Kartları Pekiştirdiniz</div>
              <div class="flash-tap-hint">1 · 3 · 7 · 14 · 30 günlük aralıklı tekrar planında bekleyen kart kalmadı.</div>
            </div>
          </div>
        `;
    }

    if (compact) {
      return `
        <div class="srs-banner">
          <div>
            <strong>Bugün Tekrar Etmen Gerekenler (${totalDue})</strong>
            <div class="card-summary">Aralıklı tekrar takviminde bugün ${dueVocab.length} İngilizce kelime ve ${dueConcepts.length} kavram bekliyor.</div>
          </div>
          <button class="btn btn-accent" data-goto-cat="vocab">Tekrar Et</button>
        </div>
      `;
    }

    // Build ordered Flashcard queue (interleave concepts + vocab so review feels fresh)
    const queue = [];
    const maxLen = Math.max(dueVocab.length, dueConcepts.length);
    for (let i = 0; i < maxLen; i++) {
      if (dueVocab[i]) queue.push({ kind: "vocab", item: dueVocab[i] });
      if (dueConcepts[i]) queue.push({ kind: "concept", item: dueConcepts[i] });
    }
    const active = queue[0];
    const isVocab = active.kind === "vocab";
    const obj = active.item;
    const itemId = isVocab ? obj.word : obj.id;
    const rk = `${active.kind}_${itemId}`;
    const revealed = !!state.revealedSrsIds[rk];
    const nextDays = SRS_INTERVALS[Math.min(SRS_INTERVALS.length - 1, (obj.srsLevel || 0) + 1)];

    return `
      <div class="flash-stage" id="flashStageCard" data-flash-rk="${escapeHtml(rk)}">
        <div class="flash-head">
          <div style="display:flex; gap:6px; align-items:center;">
            <span class="flash-pill">${isVocab ? "İngilizce Kelime" : escapeHtml(obj.category || "Kavram")}</span>
            <span class="flash-pill">Kalan: ${totalDue} · Seviye ${(obj.srsLevel || 0) + 1}</span>
          </div>
          ${isVocab ? `<button class="reel-rail-btn" style="width:36px; height:36px;" data-speak-word="${escapeHtml(obj.word)}" aria-label="Telaffuzu dinle">${SVG_SPEAKER}</button>` : ""}
        </div>

        <div class="flash-center">
          <div class="flash-front-word" style="${isVocab ? "text-transform:capitalize;" : ""}">${escapeHtml(isVocab ? obj.word : obj.title)}</div>
          ${!revealed ? `<div class="flash-tap-hint">${isVocab ? "Türkçe anlamını aklından geçir, görmek için karta dokun" : "Tanımını kendi cümlenle özetle, kontrol için dokun"}</div>` : ""}
        </div>

        ${revealed
        ? `
          <div class="flash-reveal-area">
            ${isVocab
            ? `<div class="flash-meaning">${escapeHtml(obj.tr)}</div>
                 <div class="flash-context">"${escapeHtml(obj.newsSentence || obj.example || "")}"</div>`
            : `<div class="flash-context">${escapeHtml(obj.summary || "")}</div>`
          }
          </div>
          <div class="flash-actions-row">
            <button class="flash-btn-fail" data-srs-fail="${active.kind}" data-srs-id="${escapeHtml(itemId)}">Zorlandım (Yarın)</button>
            <button class="flash-btn-ok" data-srs-ok="${active.kind}" data-srs-id="${escapeHtml(itemId)}">Hatırladım (+${nextDays}g)</button>
          </div>
        `
        : `<button class="flash-btn-ok" style="width:100%;" data-srs-reveal="${escapeHtml(rk)}">Cevabı Göster</button>`
      }
      </div>
    `;
  }

  function renderVocabNotebookView() {
    const q = state.vocabSearch.trim().toLowerCase();
    const list = (state.user.vocabNotebook || []).filter(
      (v) =>
        !q ||
        v.word.toLowerCase().includes(q) ||
        v.tr.toLowerCase().includes(q) ||
        (v.newsSentence || "").toLowerCase().includes(q)
    );
    const concepts = (state.user.conceptNotebook || []).filter(
      (c) => !q || c.title.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q)
    );
    const { totalDue } = getDueSrsSummary();
    const tab = state.vocabSubTab || "due";
    const enData = computeTodayEnglishData();

    return `
      <section class="section-block">
        <div class="subview-top-row">
          <h2 class="section-title">Tekrar &amp; Defter</h2>
          <button class="btn btn-accent" id="openAddConceptBtn">+ Kavram Ekle</button>
        </div>

        <div class="filter-pills">
          <button class="filter-pill ${tab === "due" ? "active" : ""}" data-vocab-tab="due">Tekrar Destesi (${totalDue})</button>
          <button class="filter-pill ${tab === "vocab" ? "active" : ""}" data-vocab-tab="vocab">Kelimeler (${state.user.vocabNotebook.length})</button>
          <button class="filter-pill ${tab === "concepts" ? "active" : ""}" data-vocab-tab="concepts">Kavramlar (${state.user.conceptNotebook.length})</button>
        </div>

        ${tab === "due" ? `
          ${renderDueReviewsBlock(false)}
          ${enData && enData.words && enData.words.length ? `
            <div style="margin-bottom:24px;">
              <div class="section-head" style="flex-wrap:wrap; gap:10px;">
                <div>
                  <h3 class="section-title">Bugünün Haber Kelimeleri (${enData.words.length})</h3>
                  <div class="section-sub">Tarih: ${todayKey()} · ${escapeHtml(enData.article ? enData.article.source : "BBC / Guardian")} (Dünkü kelimeler tekrar etmez)</div>
                </div>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                  <button class="btn btn-accent" style="min-height:34px; padding:5px 12px; font-size:0.76rem;" id="newEnSetBtn">Yeni Kelime Seti Getir</button>
                </div>
              </div>
              <div class="feed-group">
                ${enData.words.map((w, idx) => `
                  <div class="story-row" data-open-vocab="${idx}">
                    <div class="story-row-main">
                      <div class="story-row-text">
                        <div class="eyebrow">
                          <span class="eyebrow-dot dot-english" aria-hidden="true"></span>
                          <span class="eyebrow-cat">Kelime ${idx + 1}/${enData.words.length}${w.pos ? ` · ${escapeHtml(w.pos)}` : ""}</span>
                          ${w.phonetic ? `<span>· ${escapeHtml(w.phonetic)}</span>` : ""}
                        </div>
                        <h4 class="story-title" style="text-transform:capitalize;">${escapeHtml(w.word)} — <span style="color:var(--accent); font-family:var(--sans); font-size:0.95rem;">${escapeHtml(w.tr || "Anlam yükleniyor...")}</span></h4>
                      </div>
                      <button class="micro-action-btn" data-speak-word="${escapeHtml(w.word)}" data-speak-audio="${escapeHtml(w.audioUrl || "")}" aria-label="Dinle">${SVG_SPEAKER}</button>
                    </div>
                  </div>`).join("")}
              </div>
            </div>` : ""}
        ` : ""}

        ${tab === "concepts" ? `
          <div style="margin-bottom:14px;">
            <input type="search" id="vocabSearchInput" class="search-input" placeholder="Kavram veya tanım ara..." value="${escapeHtml(state.vocabSearch)}" />
          </div>
          ${concepts.length
          ? `<div class="feed-group">
                  ${concepts.map((c) => `
                    <div class="story-row" style="cursor:default;">
                      <div class="eyebrow">
                        <span class="eyebrow-dot dot-science" aria-hidden="true"></span>
                        <span class="eyebrow-cat">${escapeHtml(c.category || "Genel")}</span>
                        <span>· Seviye ${(c.srsLevel || 0) + 1}/${SRS_INTERVALS.length} · ${escapeHtml(c.nextReviewDate || "")}</span>
                      </div>
                      <h4 class="story-title">${escapeHtml(c.title)}</h4>
                      <p class="card-summary">${escapeHtml(c.summary)}</p>
                      <div class="story-actions">
                        <span></span>
                        <button class="micro-action-btn" data-del-concept="${escapeHtml(c.id)}" title="Sil" aria-label="Sil">✕</button>
                      </div>
                    </div>`).join("")}
                 </div>`
          : `<div class="empty-box">Henüz Kavram Defterinizde terim yok. Sağ üstten <strong>+ Kavram Ekle</strong> veya haber detaylarından ekleyebilirsiniz.</div>`
        }
        ` : ""}

        ${tab === "vocab" ? `
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
            <input type="search" id="vocabSearchInput" class="search-input" style="flex:1; min-width:190px;" placeholder="Kelime veya Türkçe anlam ara..." value="${escapeHtml(state.vocabSearch)}" />
            <button class="btn btn-accent" id="exportCsvBtn" ${!state.user.vocabNotebook.length ? "disabled" : ""}>CSV</button>
            <button class="btn" id="exportJsonBtn" ${!state.user.vocabNotebook.length ? "disabled" : ""}>JSON</button>
          </div>
          ${list.length
          ? `<div class="feed-group">
                  ${list.map((v) => `
                    <div class="story-row" style="cursor:default;">
                      <div class="eyebrow">
                        <span class="eyebrow-dot dot-english" aria-hidden="true"></span>
                        <span class="eyebrow-cat">Seviye ${(v.srsLevel || 0) + 1}</span>
                        <span>· Sonraki: ${escapeHtml(v.nextReviewDate || v.addedDate || "")}</span>
                      </div>
                      <h4 class="story-title" style="text-transform:capitalize;">${escapeHtml(v.word)} — <span style="color:var(--accent); font-family:var(--sans); font-size:0.95rem;">${escapeHtml(v.tr)}</span></h4>
                      <p class="card-summary" style="font-size:0.86rem;">"${escapeHtml(v.newsSentence || v.example || "")}"</p>
                      <div class="story-actions">
                        ${v.articleUrl ? `<a class="source-link-inline" href="${escapeHtml(v.articleUrl)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(v.source || "Haber")}</span> ${SVG_ARROW_NE}</a>` : `<span></span>`}
                        <div class="row-icon-group">
                          <button class="micro-action-btn" data-speak-word="${escapeHtml(v.word)}" aria-label="Dinle">${SVG_SPEAKER}</button>
                          <button class="micro-action-btn" data-del-vocab="${escapeHtml(v.word)}" title="Çıkar" aria-label="Çıkar">✕</button>
                        </div>
                      </div>
                    </div>`).join("")}
                 </div>`
          : `<div class="empty-box">Kelime defterinizde eşleşen kayıt bulunamadı.</div>`
        }
        ` : ""}
      </section>
    `;
  }

  function renderMobileGuideView() {
    const urls = state.lanUrls || [];
    return `
      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">iPhone'da Kullanım &amp; Ana Ekran</h2>
          <button class="btn" data-goto-cat="all">← Akışa Dön</button>
        </div>

        <div class="compare-grid">
          <div class="card">
            <div class="sheet-section-lbl">Yöntem 1 · Aynı Wi-Fi (Anında)</div>
            <h3 class="card-title">iPhone Safari'den Doğrudan Bağlan</h3>
            <p class="card-summary">Bilgisayar ve iPhone aynı ağdayken aşağıdaki adresi Safari'ye yazın:</p>
            ${urls.length
        ? urls
          .map(
            (u, idx) => `
                  <div class="sheet-section" style="margin-top:10px; display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                    <strong style="font-size:0.9rem; word-break:break-all;">${escapeHtml(u)}</strong>
                    <button class="btn btn-accent" data-copy-url="${escapeHtml(u)}" id="copyLanBtn_${idx}">Kopyala</button>
                  </div>`
          )
          .join("")
        : `<div class="sheet-section" style="margin-top:10px;">Şu an tarayıcıda açtığınız adres üzerinden erişebilirsiniz.</div>`
      }
            <ol style="margin:12px 0 0; padding-left:18px; font-size:0.86rem; color:var(--muted);">
              <li>iPhone'da <strong>Safari</strong> ile yukarıdaki adresi açın.</li>
              <li>Alt ortadaki <strong>Paylaş</strong> simgesine dokunun → <strong>"Ana Ekrana Ekle"</strong> seçin.</li>
            </ol>
          </div>

          <div class="card">
            <div class="sheet-section-lbl">Yöntem 2 · 7/24 Dışarıda (GitHub Pages)</div>
            <h3 class="card-title">Bilgisayar Kapalıyken Bile Erişim</h3>
            <p class="card-summary">Her sabah 07:30'da GitHub Actions ile güncel veriler yayınlanır. Kalıcı HTTPS adresini iPhone Safari'den <strong>Ana Ekrana Ekle</strong> ile tam uygulama gibi kullanabilirsiniz.</p>
          </div>
        </div>
      </section>
    `;
  }

  function renderSystemStatusView() {
    const b = state.briefing;
    const rows = getSourceStatusRows();
    const okCount = rows.filter((r) => r.ok).length;

    return `
      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">Sistem ve Kaynak Durumu</h2>
          <button class="btn btn-accent" id="statusRefreshBtn">↻ Önbelleği Şimdi Yenile</button>
        </div>

        <div class="market-grid">
          <div class="card">
            <span class="tag">Önbellek Durumu</span>
            <div style="font-size:1.08rem; font-weight:700; font-family:var(--serif);">${b.servedFromCache ? "Yerel JSON Önbellek" : "Canlı Çekim"}</div>
            <div class="card-summary">Dosya: data/daily-briefing.json</div>
          </div>
          <div class="card">
            <span class="tag tag-accent">Son Güncellenme</span>
            <div style="font-size:1.08rem; font-weight:700; font-family:var(--serif);">${escapeHtml(b.updatedAt || "--")}</div>
            <div class="card-summary">Gün Anahtarı: ${escapeHtml(b.dateKey || "--")}</div>
          </div>
          <div class="card">
            <span class="tag ${okCount === rows.length ? "tag-accent" : "tag-danger"}">Aktif Kaynaklar</span>
            <div style="font-size:1.08rem; font-weight:700; font-family:var(--serif);">${okCount} / ${rows.length} Kaynak</div>
            <div class="card-summary">Tümü ücretsiz &amp; anahtarsız açık kaynak</div>
          </div>
          <div class="card">
            <span class="tag tag-warn">Yerel Depolama</span>
            <div style="font-size:1.05rem; font-weight:700; font-family:var(--serif);">${state.user.savedItems.length} Kayıt • ${state.user.vocabNotebook.length} Kelime</div>
            <div class="card-summary">localStorage + data/user-data.json</div>
          </div>
        </div>

        <div class="status-table-wrap">
          <table class="status-table">
            <thead>
              <tr>
                <th>Kategori</th>
                <th>Kaynak</th>
                <th>Durum</th>
                <th>Kayıt</th>
                <th>Son Güncellenme</th>
                <th>Hata / Detay</th>
              </tr>
            </thead>
            <tbody>
              ${rows
        .map(
          (r) => `
                <tr>
                  <td>${escapeHtml(r.category)}</td>
                  <td><a href="${escapeHtml(r.siteUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--text); font-weight:700;">${escapeHtml(r.name)} ↗</a></td>
                  <td>${r.ok ? `<span class="tag tag-accent">Aktif</span>` : `<span class="tag tag-danger">Hata</span>`}</td>
                  <td>${r.count}</td>
                  <td>${escapeHtml(r.fetchedAt || "--")}</td>
                  <td style="color:${r.ok ? "var(--muted)" : "var(--danger)"};">${escapeHtml(r.ok ? "Sorunsuz" : r.error)}</td>
                </tr>`
        )
        .join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function buildBottomMiniQuiz() {
    return buildTodayQuizQuestions().slice(0, 3);
  }

  function renderBottomMiniQuiz() {
    return "";
  }

  function renderCategoryBar() {
    const bar = document.getElementById("categoryBar");
    if (!bar) return;
    if (state.activeNav !== "feed" && state.activeNav !== "gundem") {
      bar.classList.add("hidden");
      return;
    }
    bar.classList.remove("hidden");

    if (state.activeNav === "gundem") {
      const g = (state.briefing && state.briefing.gundem) || null;
      const trSources = (g && g.turkiyeSources) || [];
      const worldSources = (g && g.dunyaSources) || [];
      const activeSources = state.gundemRegionFilter === "turkiye"
        ? trSources
        : state.gundemRegionFilter === "dunya"
          ? worldSources
          : [...trSources, ...worldSources];
      const failedSources = activeSources.filter((s) => !s.ok);

      bar.innerHTML = `
        <button class="cat-tab ${state.gundemRegionFilter === "all" ? "active" : ""}" data-gundem-reg="all">Tümü</button>
        <button class="cat-tab ${state.gundemRegionFilter === "turkiye" ? "active" : ""}" data-gundem-reg="turkiye">Türkiye</button>
        <button class="cat-tab ${state.gundemRegionFilter === "dunya" ? "active" : ""}" data-gundem-reg="dunya">Dünya</button>
        ${failedSources.length ? `<button class="gundem-warn-chip" id="gundemWarnChip">${failedSources.length} Kaynak Uyarısı</button>` : ""}
      `;
      bar.querySelectorAll("[data-gundem-reg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.gundemRegionFilter = btn.dataset.gundemReg;
          state.currentReelIndex = 0;
          render();
        });
      });
      const warnChip = bar.querySelector("#gundemWarnChip");
      if (warnChip) {
        warnChip.addEventListener("click", () => {
          openBottomSheet({
            badgesHtml: `<span class="pill pill-warn">Gündem Kaynak Durumu</span>`,
            title: "Güncellenemeyen Kaynaklar",
            bodyHtml: failedSources.map((fs) => `<div class="sheet-section"><div class="sheet-section-lbl">${escapeHtml(fs.name)}</div><div>${escapeHtml(fs.message || "Bu kaynak şu an güncellenemedi")}</div></div>`).join(""),
            footerHtml: `<button class="btn btn-accent" id="closeWarnSheetBtn" style="margin-left:auto;">Tamam</button>`,
            onBind: (sh) => sh.querySelector("#closeWarnSheetBtn").addEventListener("click", closeBottomSheet)
          });
        });
      }
      return;
    }

    const feedIds = ["all", "bilim", "tr_siyaset", "dunya_siyaset", "finans", "tarih_kultur", "futbol", "ingilizce"];
    const feedCats = (STATIC.categories || []).filter((c) => feedIds.includes(c.id));

    bar.innerHTML = feedCats
      .map((c) => {
        const label = c.id === "all" ? "Tümü" : c.label;
        const isAct = state.activeCat === c.id;
        return `<button class="cat-tab ${isAct ? "active" : ""}" data-cat="${c.id}">${escapeHtml(label)}</button>`;
      })
      .join("") + (state.activeCat === "tarih_kultur" && state.historySubMode === "otd"
      ? `<button class="cat-tab" style="border-color:rgba(94,234,212,0.5); color:#81E6D9;" data-hist-sub="figures">★ Tarihi Şahsiyetler</button>`
      : "");
    bar.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeNav = "feed";
        state.activeCat = btn.dataset.cat;
        state.lastFeedCat = btn.dataset.cat;
        state.currentReelIndex = 0;
        render();
      });
    });
    bar.querySelectorAll("[data-hist-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.historySubMode = btn.dataset.histSub;
        state.currentReelIndex = 0;
        render();
      });
    });
    requestAnimationFrame(() => {
      const activeTab = bar.querySelector(".cat-tab.active");
      if (activeTab && typeof activeTab.scrollIntoView === "function") {
        activeTab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }

  function buildFallbackWeeklyFromSnapshot(b) {
    const picked = [];
    const seen = new Set();
    const order = ["dunya_siyaset", "finans", "tr_siyaset", "bilim"];
    for (const ck of order) {
      const cl = (b.clusters && b.clusters[ck]) || [];
      if (cl.length && cl[0].angles && cl[0].angles.length >= 2) {
        const a1 = cl[0].angles[0];
        const a2 = cl[0].angles[1];
        if (!seen.has(a1.url)) {
          seen.add(a1.url);
          picked.push({
            dateKey: b.dateKey || todayKey(),
            catKey: ck,
            category: a1.category,
            title: a1.title,
            summary: a1.summary,
            source: `${a1.source} + ${a2.source}`,
            url: a1.url,
            secondUrl: a2.url,
            pubDisplay: a1.pubDisplay,
            isMultiSource: true
          });
        }
      }
    }
    for (const ck of order) {
      if (picked.length >= 5) break;
      const blocks = (b.sections && b.sections[ck]) || [];
      for (const blk of blocks) {
        if (!blk.ok || !blk.items) continue;
        for (const it of blk.items) {
          if (picked.length >= 5) break;
          if (it.url && !seen.has(it.url)) {
            seen.add(it.url);
            picked.push({
              dateKey: b.dateKey || todayKey(),
              catKey: ck,
              category: it.category,
              title: it.title,
              summary: it.summary,
              source: it.source,
              url: it.url,
              secondUrl: "",
              pubDisplay: it.pubDisplay,
              isMultiSource: false
            });
            break;
          }
        }
      }
    }
    return {
      dayCount: 1,
      rangeLabel: b.dateKey || todayKey(),
      generatedAt: b.updatedAt || "",
      items: picked.slice(0, 5)
    };
  }

  function renderWeeklyBigPictureSection() {
    const b = state.briefing;
    const isSunday = new Date().getDay() === 0 || window.location.search.includes("weekly=1");
    const rawWeekly = b.weeklyBigPicture && b.weeklyBigPicture.items && b.weeklyBigPicture.items.length
      ? b.weeklyBigPicture
      : buildFallbackWeeklyFromSnapshot(b);
    const items = (rawWeekly.items || []).slice(0, 5);
    if (!items.length) return "";

    if (!isSunday && !state.showWeeklyPreview) {
      return `
        <div class="weekly-banner">
          <div>
            <strong>Haftalık Büyük Resim Özeti</strong>
            <div style="color:var(--muted); font-size:0.84rem; margin-top:2px;">
              Her Pazar otomatik açılır · ${escapeHtml(String(rawWeekly.dayCount || 1))}/7 günlük gerçek arşivden en kritik 5 gelişme.
            </div>
          </div>
          <button class="btn btn-accent" data-toggle-weekly="1">Pazar Özetini Aç</button>
        </div>
      `;
    }

    const worldItem = items.find((i) => i.catKey === "dunya_siyaset");
    const finItem = items.find((i) => i.catKey === "finans");
    const trItem = items.find((i) => i.catKey === "tr_siyaset");
    const liveHistList = getCombinedLiveHistoryItems();
    const spotHist = liveHistList.length ? liveHistList[0] : null;
    const m = b.markets || {};
    const usdTry = (m.currencies || []).find((c) => c.code === "USD/TRY");
    const bist = m.bist;

    const synthParts = [];
    if (worldItem) synthParts.push(`Dünya Siyaseti odağında "${worldItem.title}"`);
    if (trItem) synthParts.push(`Türkiye gündeminde "${trItem.title}"`);
    if (finItem) synthParts.push(`Finans cephesinde "${finItem.title}"`);
    const marketNote = usdTry
      ? `Piyasa göstergeleri USD/TRY ${usdTry.price.toFixed(2)} ₺${bist ? ` ve BIST 100 ${bist.price.toLocaleString("tr-TR")}` : ""} seviyesinde.`
      : "";
    const histNote = spotHist
      ? `Tarih penceresinde "${spotHist.title}" kaydı, uzun vadeli dönüşümlerin tarihsel perspektifini hatırlatıyor.`
      : "";

    return `
      <section class="weekly-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
            <span class="tag tag-accent">${isSunday ? "Pazar Özel: Haftalık Büyük Resim" : "Haftalık Özet"}</span>
            <span class="tag">${escapeHtml(rawWeekly.rangeLabel || "")} (${escapeHtml(String(rawWeekly.dayCount || 1))} gün)</span>
          </div>
          ${!isSunday ? `<button class="btn" data-toggle-weekly="1">Gizle</button>` : ""}
        </div>

        <h2 style="margin:0 0 6px; font-family:var(--serif); font-size:1.3rem;">Haftanın En Kritik 5 Gelişmesi</h2>
        <p style="margin:0 0 12px; font-size:0.88rem; color:var(--muted);">
          Son 7 günün gerçek arşivinden çoklu kaynak teyitli ve yüksek öncelikli gelişmeler tek ekranda sentezlendi.
        </p>

        <div class="weekly-synthesis">
          <div class="sheet-section-lbl" style="margin-bottom:4px;">Konular Arası Sentez · Dünya · Finans · Tarih</div>
          <div>
            ${escapeHtml(synthParts.join("; "))}${synthParts.length ? " öne çıktı. " : ""}${escapeHtml(marketNote)} ${escapeHtml(histNote)}
          </div>
        </div>

        <div class="feed-group" style="margin-bottom:0;">
          ${items
        .map((it, idx) => {
          const briefW = formatBriefSummary(it.summary || "", 115);
          const hasImg = hasValidImage(it.imageUrl);
          return `
                <article class="story-row" data-open-weekly="${idx}">
                  <div class="story-row-main">
                    <div class="story-row-text">
                      <div class="eyebrow">
                        <span class="weekly-rank">0${idx + 1}</span>
                        <span class="eyebrow-dot ${getCategoryDotClass(it.category)}" aria-hidden="true"></span>
                        <span class="eyebrow-cat">${escapeHtml(it.category || it.catKey || "")}</span>
                        <span>· ${escapeHtml(it.dateKey || "")}</span>
                      </div>
                      <h3 class="story-title">${escapeHtml(it.title)}</h3>
                      ${briefW ? `<p class="story-excerpt">${escapeHtml(briefW)}</p>` : ""}
                    </div>
                    ${hasImg ? renderThumbMediaHtml(it.imageUrl, it.title) : ""}
                  </div>
                  <div class="story-actions">
                    <a class="source-link-inline" href="${escapeHtml(it.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(it.source || "")}</span> ${SVG_ARROW_NE}</a>
                    <span class="section-sub">Detay için dokun</span>
                  </div>
                </article>
              `;
        })
        .join("")}
        </div>
      </section>
    `;
  }

  function formatReelsSummary(text, maxChars = 225) {
    const clean = (text || "").replace(/\s+/g, " ").trim();
    if (!clean) return "";
    const sentences = clean.match(/[^.!?]+[.!?]+(?:\s|$)/g) || [clean];
    let picked = "";
    for (let i = 0; i < Math.min(3, sentences.length); i++) {
      const candidate = (picked ? picked + " " : "") + sentences[i].trim();
      if (candidate.length <= maxChars || i === 0) {
        picked = candidate;
      } else {
        break;
      }
    }
    if (picked.length > maxChars) {
      return picked.slice(0, maxChars - 3).replace(/\s+\S*$/, "") + "...";
    }
    return picked;
  }

  function firstSentence(text, maxChars = 140) {
    const clean = (text || "").replace(/\s+/g, " ").trim();
    if (!clean) return "";
    const m = clean.match(/[^.!?]+[.!?]+/);
    let s = m ? m[0].trim() : clean;
    if (s.length > maxChars) {
      s = s.slice(0, maxChars - 3).replace(/\s+\S*$/, "") + "...";
    }
    return s;
  }

  function getGradClass(catName) {
    const c = (catName || "").toLowerCase();
    if (c.includes("bilim")) return "grad-science";
    if (c.includes("finans") || c.includes("piyasa") || c.includes("borsa")) return "grad-finance";
    if (c.includes("tarih") || c.includes("kültür") || c.includes("wikipedia")) return "grad-history";
    if (c.includes("siyaset") || c.includes("gündem") || c.includes("türkiye") || c.includes("dünya")) return "grad-politics";
    if (c.includes("futbol")) return "grad-football";
    if (c.includes("ingilizce")) return "grad-english";
    return "grad-quiz";
  }

  function getSectionItemsPrioritized(sectionList, clusterList, seenUrls) {
    const collected = [];
    (clusterList || []).forEach((cl) => {
      const angles = cl.angles || [];
      if (!angles.length) return;
      const lead = Object.assign({}, angles[0], {
        comparisons: angles,
        isMerged: angles.length > 1
      });
      if (lead.url && !seenUrls.has(lead.url)) {
        seenUrls.add(lead.url);
        collected.push(lead);
      }
    });
    (sectionList || []).forEach((src) => {
      if (!src.ok || !src.items) return;
      src.items.forEach((it) => {
        if (it.url && !seenUrls.has(it.url)) {
          seenUrls.add(it.url);
          collected.push(it);
        }
      });
    });
    // Lead with visual stories cleanly within freshness without dropping text items
    const withPhoto = collected.filter((x) => hasValidImage(x.imageUrl));
    const withoutPhoto = collected.filter((x) => !hasValidImage(x.imageUrl));
    const mixed = [...withPhoto, ...withoutPhoto];
    return state.unreadOnly ? mixed.filter((it) => !isCardReadToday(cardKey(it))) : mixed;
  }

  function makeArticleReelSlide(it, opts = {}) {
    const isGundem = !!opts.isGundem;
    const key = registerCardItem(it);
    const ctx = getArticleContext(it);
    const ctxKey = ctx ? "ctx_" + key : "";
    if (ctx) state.renderedContextsMap[ctxKey] = { title: ctx.conceptTitle, summary: ctx.background, category: it.category };
    state.renderedSheetPayload[key] = { item: it, ctx, ctxKey };

    let gKey = "";
    if (isGundem) {
      gKey = "rg_" + Object.keys(state.renderedGundemMap).length;
      state.renderedGundemMap[gKey] = it;
    }

    const label = opts.labelOverride || (isGundem ? (it.regionLabel || (it.region === "turkiye" ? "Türkiye" : "Dünya")) : (it.category || "Gündem"));
    const whyText = ctx ? firstSentence(ctx.whyImportant, 138) : "";

    return {
      slideType: "article",
      key,
      ck: cardKey(it),
      openAttr: isGundem ? "data-open-gundem" : "data-open-sheet",
      openVal: isGundem ? gKey : key,
      item: it,
      label,
      timeMeta: formatRelativeTime(it.pubIso, it.pubDisplay),
      readMin: estimateReadMinutes(it),
      title: it.title || "",
      summary: formatReelsSummary(it.summary || "", 220),
      whyImportant: whyText,
      imageUrl: it.imageUrl || "",
      gradCls: getGradClass(isGundem ? "Gündem" : label),
      source: it.source || "",
      url: it.url || "#",
      epistemic: it.epistemic || null,
      mergedCount: it.isMerged && it.comparisons ? it.comparisons.length : 0
    };
  }

  function makeDossierReelSlide(d) {
    const dImg = (state.briefing && state.briefing.dossierImages && state.briefing.dossierImages[d.id]) || null;
    const detailLine = (d.fascinatingDetails && d.fascinatingDetails[0]) || d.turningPoint || "";
    return {
      slideType: "dossier",
      dossier: d,
      ck: d.id,
      openAttr: "data-open-dossier",
      openVal: d.id,
      label: "Tarih Dosyası",
      timeMeta: d.era || "",
      readMin: 3,
      title: d.title,
      summary: formatReelsSummary(d.howItStarted, 220),
      whyImportant: firstSentence(detailLine, 140),
      imageUrl: (dImg && (dImg.largeImageUrl || dImg.imageUrl)) || "",
      gradCls: "grad-history",
      source: d.geography || "Tarih Arşivi",
      url: (d.links && d.links[0] && d.links[0].url) || "#"
    };
  }

  function makeEnglishWordReelSlide(w, idx, enArticle, totalWords = 6) {
    const bgImg = (enArticle && enArticle.imageUrl) || "";
    return {
      slideType: "english",
      wordObj: w,
      wordIdx: idx,
      ck: `en_${w.word}_${todayKey()}`,
      openAttr: "data-open-vocab",
      openVal: String(idx),
      label: "İngilizce Pratiği",
      timeMeta: `Kelime ${idx + 1}/${totalWords}`,
      readMin: 1,
      title: w.word,
      trMeaning: w.tr,
      newsSentence: w.newsSentence || w.example || "",
      whyImportant: firstSentence(w.example || "", 135),
      imageUrl: bgImg,
      gradCls: "grad-english",
      source: w.source || "BBC / Guardian",
      url: w.articleUrl || (enArticle && enArticle.url) || "#"
    };
  }

  function buildDynamicMarketInsight(m) {
    if (!m || !m.ok) return "";
    const parts = [];
    if (m.bist) {
      const ch = Number(m.bist.change || 0);
      if (ch >= 1.0) parts.push(`BIST 100 bugün +%${ch} artışla alıcılı seyrediyor.`);
      else if (ch <= -1.0) parts.push(`BIST 100 bugün %${ch} gerileyerek temkinli fiyatlanıyor.`);
      else parts.push(`BIST 100 endeksi %${ch >= 0 ? "+" : ""}${ch} ile yatay bantta dengeleniyor.`);
    }
    if (m.gold) {
      const gch = Number(m.gold.change || 0);
      if (gch >= 0.8) parts.push("Küresel ons altındaki yükseliş güvenli liman talebini yansıtıyor.");
      else if (gch <= -0.8) parts.push("Ons altındaki geri çekilme kâr realizasyonu veya risk iştahı artışına işaret ediyor.");
    }
    const usd = (m.currencies || []).find((c) => c.code === "USD/TRY");
    if (usd && m.gold) {
      parts.push(`USD/TRY ${usd.price.toFixed(2)} ₺ ve gram altın ${m.gold.gramTry.toLocaleString("tr-TR")} ₺ seviyesinde.`);
    }
    return parts.join(" ");
  }

  function makeMarketsReelSlide(b) {
    const m = b.markets || { ok: false };
    const tips = STATIC.stockTips || [];
    const dayIdx = new Date().getDate() + new Date().getMonth() * 31;
    const tip = tips.length ? tips[dayIdx % tips.length] : null;
    const cleanTipTitle = tip ? String(tip.title || "").replace(/^\d+\.\s*/, "").trim() : "Borsa Temel İlkesi";
    const cleanTipBody = tip ? formatReelsSummary(tip.summary, 150) : "Piyasa göstergeleri ve günlük borsa prensipleri.";
    const signals = STATIC.marketSignals || [];
    const sig = signals.length ? signals[dayIdx % signals.length] : null;
    const liveInsight = buildDynamicMarketInsight(m);
    const fallbackWhy = sig ? `${sig.label}: ${firstSentence(sig.effect, 110)}` : "";
    return {
      slideType: "markets",
      markets: m,
      ck: `markets_${todayKey()}`,
      openAttr: "data-open-fin-guide",
      openVal: "tips",
      label: "Piyasa Özeti",
      timeMeta: "Canlı Göstergeler",
      readMin: 1,
      title: "Piyasa Özeti & Günün Borsa Notu",
      tipTitle: cleanTipTitle,
      summary: cleanTipBody,
      whyImportant: liveInsight || fallbackWhy,
      imageUrl: "",
      gradCls: "grad-finance",
      source: "ECB / Yahoo Finance",
      url: "https://www.frankfurter.app"
    };
  }

  function buildSurprisePool(b, onlyHistory = false) {
    const pool = [];
    const dailyQs = buildTodayQuizQuestions();
    const seenQIds = new Set();
    const quizzes = [];
    dailyQs.forEach((q) => {
      if (onlyHistory && !/tarih/i.test(`${q.tag || ""} ${q.category || ""}`)) return;
      if (q && q.id && !seenQIds.has(q.id)) {
        seenQIds.add(q.id);
        quizzes.push({
          slideType: "quiz",
          quiz: {
            id: q.id,
            tag: q.tag || q.category || "Genel Kültür",
            q: q.q,
            options: q.options || [],
            answer: Number(q.answer),
            exp: q.exp || "",
            source: q.source || "Günlük Brifing",
            sourceUrl: q.sourceUrl || "#"
          }
        });
      }
    });

    const facts = [];
    const liveHist = getCombinedLiveHistoryItems().filter((h) => h.isSelected || hasValidImage(h.imageUrl));
    const chosenFacts = seededShuffle(liveHist, `${todayKey()}#facts`).slice(0, 4);
    chosenFacts.forEach((h) => {
      facts.push(makeArticleReelSlide(h, { labelOverride: h.historyKind || "Tarihte Bugün · Kültür" }));
    });

    if (onlyHistory) return quizzes;
    const maxLen = Math.max(quizzes.length, facts.length);
    for (let i = 0; i < maxLen; i++) {
      if (quizzes[i]) pool.push(quizzes[i]);
      if (facts[i]) pool.push(facts[i]);
    }
    return pool;
  }

  function injectSurpriseSlides(baseSlides, surprisePool, everyN = 6) {
    if (!surprisePool.length || !baseSlides.length) return baseSlides;
    const out = [];
    let sIdx = 0;
    baseSlides.forEach((slide, i) => {
      out.push(slide);
      if ((i + 1) % everyN === 0 && sIdx < surprisePool.length) {
        out.push(surprisePool[sIdx++]);
      }
    });
    return out;
  }

  function buildInterleavedReelsDeck(mode, catFilter) {
    const b = state.briefing;
    if (!b || !b.sections) return [];
    const seenUrls = new Set();
    const surprisePool = buildSurprisePool(b);

    if (mode === "gundem") {
      const g = b.gundem || { items: [] };
      let gItems = (g.items || []).filter((it) => {
        if (state.gundemRegionFilter === "turkiye") return it.region === "turkiye";
        if (state.gundemRegionFilter === "dunya") return it.region === "dunya";
        return true;
      });
      if (state.unreadOnly) {
        gItems = gItems.filter((it) => !isCardReadToday(cardKey(it)));
      }
      const slides = gItems.map((it) => makeArticleReelSlide(it, { isGundem: true }));
      const onlyQuizzes = surprisePool.filter((s) => s.slideType === "quiz");
      return injectSurpriseSlides(slides, onlyQuizzes, 6);
    }

    if (catFilter !== "all") {
      let slides = [];
      if (catFilter === "bilim") {
        slides = getSectionItemsPrioritized(b.sections.bilim, b.clusters && b.clusters.bilim, seenUrls).map((it) => makeArticleReelSlide(it));
      } else if (catFilter === "tr_siyaset") {
        slides = getSectionItemsPrioritized(b.sections.tr_siyaset, b.clusters && b.clusters.tr_siyaset, seenUrls).map((it) => makeArticleReelSlide(it));
      } else if (catFilter === "dunya_siyaset") {
        slides = getSectionItemsPrioritized(b.sections.dunya_siyaset, b.clusters && b.clusters.dunya_siyaset, seenUrls).map((it) => makeArticleReelSlide(it));
      } else if (catFilter === "futbol") {
        slides = getSectionItemsPrioritized(b.sections.futbol, b.clusters && b.clusters.futbol, seenUrls).map((it) => makeArticleReelSlide(it));
      } else if (catFilter === "finans") {
        slides.push(makeMarketsReelSlide(b));
        const finNews = getSectionItemsPrioritized(b.sections.finans, b.clusters && b.clusters.finans, seenUrls).map((it) => makeArticleReelSlide(it));
        slides.push(...finNews);
      } else if (catFilter === "tarih_kultur") {
        const allHist = getCombinedLiveHistoryItems()
          .filter((it) => !state.unreadOnly || !isCardReadToday(cardKey(it)));
        slides = allHist.map((it) => makeArticleReelSlide(it, { labelOverride: it.historyKind || "Tarih & Kültür" }));
        const historyQuizzes = buildSurprisePool(b, true);
        const withSurprise = injectSurpriseSlides(slides, historyQuizzes, 6);
        withSurprise.push({
          slideType: "load_more_history",
          ck: "",
          label: "Tarih & Kültür Keşfet",
          gradCls: "grad-history",
          imageUrl: "",
          title: "Tarih & Kültür Keşfine Devam Et",
          count: allHist.length
        });
        return withSurprise;
      } else if (catFilter === "ingilizce") {
        const enData = computeTodayEnglishData();
        if (enData) {
          const totalW = (enData.words || []).length;
          (enData.words || []).forEach((w, idx) => {
            slides.push(makeEnglishWordReelSlide(w, idx, enData.article, totalW));
          });
          slides.push(makeArticleReelSlide(enData.article, { labelOverride: "İngilizce Haber" }));
        }
      }
      return injectSurpriseSlides(slides, surprisePool, 6);
    }

    // Interleaved "Akış" ("Bir Tane Daha" discovery loop)
    const gundemRaw = (b.gundem && b.gundem.items) ? b.gundem.items : [];
    const gundemBucket = [];
    gundemRaw.forEach((it) => {
      if (it.url && !seenUrls.has(it.url) && (!state.unreadOnly || !isCardReadToday(cardKey(it)))) {
        seenUrls.add(it.url);
        gundemBucket.push(makeArticleReelSlide(it, { isGundem: true }));
      }
    });
    const extraPolitics = [
      ...getSectionItemsPrioritized(b.sections.tr_siyaset, b.clusters && b.clusters.tr_siyaset, seenUrls),
      ...getSectionItemsPrioritized(b.sections.dunya_siyaset, b.clusters && b.clusters.dunya_siyaset, seenUrls)
    ];
    extraPolitics.slice(0, 6).forEach((it) => gundemBucket.push(makeArticleReelSlide(it)));

    const bilimBucket = getSectionItemsPrioritized(b.sections.bilim, b.clusters && b.clusters.bilim, seenUrls).map((it) => makeArticleReelSlide(it));

    const tarihBucket = [];
    if (state.activeFigure) {
      const fig = state.activeFigure;
      const figId = `fig_${fig.id}`;
      if (!state.unreadOnly || !isCardReadToday(figId)) {
        tarihBucket.push({
          slideType: "figure",
          figure: fig,
          ck: figId,
          openAttr: "data-open-dossier",
          openVal: figId,
          label: `Günün Figürü · ${fig.era}`,
          timeMeta: fig.years,
          readMin: 2,
          title: fig.name,
          summary: formatReelsSummary(fig.liveBio || `${fig.role}. ${fig.realm}`, 215),
          whyImportant: fig.milestones && fig.milestones[0] ? fig.milestones[0] : fig.legacy,
          imageUrl: fig.imageUrl || "",
          gradCls: "grad-history",
          source: fig.wikiDesc || fig.role,
          url: fig.wikiUrl || "#"
        });
      }
    }
    getCombinedLiveHistoryItems().forEach((it) => {
      if (!state.unreadOnly || !isCardReadToday(cardKey(it))) {
        tarihBucket.push(makeArticleReelSlide(it, { labelOverride: it.category || "Tarihte Bugün" }));
      }
    });

    const enBucket = [];
    const enData = computeTodayEnglishData();
    if (enData && enData.words) {
      const totalW = enData.words.length;
      enData.words.forEach((w, idx) => enBucket.push(makeEnglishWordReelSlide(w, idx, enData.article, totalW)));
    }

    const finansBucket = [
      makeMarketsReelSlide(b),
      ...getSectionItemsPrioritized(b.sections.finans, b.clusters && b.clusters.finans, seenUrls).map((it) => makeArticleReelSlide(it))
    ];

    const futbolBucket = getSectionItemsPrioritized(b.sections.futbol, b.clusters && b.clusters.futbol, seenUrls).map((it) => makeArticleReelSlide(it));

    const order = [gundemBucket, bilimBucket, tarihBucket, enBucket, finansBucket, futbolBucket];
    const interleaved = [];
    let added = true;
    while (added && interleaved.length < 32) {
      added = false;
      for (const bucket of order) {
        if (bucket.length > 0 && interleaved.length < 32) {
          interleaved.push(bucket.shift());
          added = true;
        }
      }
    }

    return injectSurpriseSlides(interleaved, surprisePool, 6);
  }

  function renderReelRailHtml({ saveKey = "", isSaved = false, readKey = "", isRead = false, openAttr = "", openVal = "", url = "" }) {
    return `
      <div class="reel-rail" aria-label="Hızlı işlemler">
        ${saveKey ? `
          <div class="reel-rail-item">
            <button class="reel-rail-btn ${isSaved ? "active" : ""}" data-save-key="${escapeHtml(saveKey)}" title="Kaydet" aria-label="Kaydet">
              ${isSaved ? SVG_BOOKMARK_FILLED : SVG_BOOKMARK}
            </button>
            <span class="reel-rail-lbl">Kaydet</span>
          </div>` : ""}
        ${readKey ? `
          <div class="reel-rail-item">
            <button class="reel-rail-btn ${isRead ? "active" : ""}" data-read-key="${escapeHtml(readKey)}" title="Okundu" aria-label="Okundu">
              ${SVG_CHECK}
            </button>
            <span class="reel-rail-lbl">Okundu</span>
          </div>` : ""}
        ${openAttr && openVal ? `
          <div class="reel-rail-item">
            <button class="reel-rail-btn" ${openAttr}="${escapeHtml(openVal)}" title="Detay ve Bağlam" aria-label="Detay">
              ${SVG_INFO}
            </button>
            <span class="reel-rail-lbl">Detay</span>
          </div>` : ""}
        ${url && url !== "#" ? `
          <div class="reel-rail-item">
            <a class="reel-rail-btn" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" title="Kaynağa Git" aria-label="Kaynağa Git">
              ${SVG_ARROW_NE}
            </a>
            <span class="reel-rail-lbl">Kaynak</span>
          </div>` : ""}
      </div>
    `;
  }

  function highlightEnglishWordHtml(sentence, word, surface) {
    const raw = String(sentence || "");
    if (!raw) return "";
    const terms = [surface, word].filter(Boolean).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!terms.length) return escapeHtml(raw);
    const re = new RegExp(`(\\b(?:${terms.join("|")})[a-z]*\\b)`, "gi");
    const parts = raw.split(re);
    let highlightedOnce = false;
    return parts.map((p, idx) => {
      if (idx % 2 === 1 && !highlightedOnce) {
        highlightedOnce = true;
        return `<mark class="en-word-mark">${escapeHtml(p)}</mark>`;
      }
      return escapeHtml(p);
    }).join("");
  }

  function detectEnglishSlideMeta(slide) {
    if (!slide || !slide.item) return { isEn: false, words: [] };
    const src = (slide.source || "").toLowerCase();
    const isEnOutlet = /\b(bbc news|bbc world|reuters|associated press|guardian)\b/.test(src);
    const titleStr = slide.title || "";
    const hasTrChars = /[çğıöşüÇĞİÖŞÜ]/.test(titleStr);
    if (!isEnOutlet && hasTrChars) return { isEn: false, words: [] };
    if (!isEnOutlet && titleStr.length < 15) return { isEn: false, words: [] };
    const words = extractEnglishWordsFromArticle(slide.item).slice(0, 3);
    return { isEn: true, words };
  }

  function buildQuizConceptMeta(q) {
    const ansText = (q.options && q.options[q.answer]) || "";
    const title = ansText && ansText.length <= 42
      ? `${q.tag || "Kültür"}: ${ansText}`
      : (q.tag || "Genel Kültür Kavramı");
    const summary = `${ansText ? `Doğru Bilgi: ${ansText}. ` : ""}${q.exp || ""}`.trim();
    return { title, summary, category: q.tag || "Genel Kültür" };
  }

  function renderReelCardHtml(slide, idx) {
    const hasImg = hasValidImage(slide.imageUrl);
    const bgHtml = `
      <div class="reel-fallback-bg ${slide.gradCls || "grad-quiz"}"></div>
      ${hasImg ? `<img class="reel-bg-img" src="${escapeHtml(slide.imageUrl.trim())}" alt="${escapeHtml(slide.title || slide.label || "")}" loading="${idx < 2 ? "eager" : "lazy"}" decoding="async" referrerpolicy="no-referrer" onload="if(this.naturalWidth<520||this.naturalHeight<300||(this.naturalWidth/Math.max(1,this.naturalHeight))>3.2||(this.naturalWidth/Math.max(1,this.naturalHeight))<0.4){const rc=this.closest('.reel-card');this.remove();if(rc)rc.classList.add('is-no-photo');return;}this.classList.add('loaded');" onerror="const rc=this.closest('.reel-card');this.remove();if(rc)rc.classList.add('is-no-photo');" />` : ""}
      <div class="reel-scrim"></div>
    `;

    if (slide.slideType === "load_more_history") {
      return `
        <article class="reel-card is-centered is-no-photo" data-reel-idx="${idx}">
          ${bgHtml}
          <div class="reel-body" style="text-align:center;">
            <div class="reel-meta-row" style="justify-content:center;">
              <span class="reel-pill">Tarih: ${todayKey()}</span>
              <span class="reel-meta-txt">${slide.count} Kayıt Yüklü</span>
            </div>
            <div class="reel-glass-card">
              <h2 class="reel-title" style="font-size:1.35rem;">Tarih &amp; Genel Kültür Keşfine Devam Et</h2>
              <p class="reel-summary">Bugünün Tarihte Bugün olayları ile seçilmiş Wikipedia tarih ve bilim tarihi maddelerini canlı yükleyebilirsin.</p>
              <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:14px;">
                <button class="reel-btn-glass" id="loadMoreHistoryBtn" ${state.historyLoadingMore ? "disabled" : ""}>${state.historyLoadingMore ? "Yükleniyor..." : "Daha Fazla Tarih Yükle (+6)"}</button>
                <button class="reel-btn-glass" id="refreshOtdBtn">${SVG_REFRESH} Bugünü Yenile</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }

    if (slide.slideType === "quiz") {
      const q = slide.quiz;
      const qKey = `rq_${idx}_${q.id}`;
      state.reelsQuizMap[qKey] = q;
      const tk = todayKey();
      const roundKey = `${tk}#${state.quizSeedOffset || 0}`;
      const picked = state.user.dailyQuiz[roundKey] ? state.user.dailyQuiz[roundKey][q.id] : undefined;
      const isAnswered = picked !== undefined;
      const cptMeta = buildQuizConceptMeta(q);
      const alreadyInCpt = (state.user.conceptNotebook || []).some((c) => c.title.toLowerCase() === cptMeta.title.toLowerCase());
      return `
        <article class="reel-card is-has-quiz is-centered" data-reel-idx="${idx}">
          ${bgHtml}
          <div class="reel-body">
            <div class="reel-meta-row">
              <span class="reel-pill reel-pill-teal">Canlı Mini Quiz · ${escapeHtml(q.tag)}</span>
              <span class="reel-meta-txt">${tk} · Set #${(state.quizSeedOffset || 0) + 1}</span>
            </div>
            <div class="reel-glass-card">
              <h2 class="reel-title" style="-webkit-line-clamp:4; font-size:1.25rem;">${escapeHtml(q.q)}</h2>
              <div class="reel-quiz-opts">
                ${q.options.map((opt, oIdx) => {
                  let cls = "reel-quiz-opt";
                  if (isAnswered) {
                    if (oIdx === q.answer) cls += " correct";
                    else if (oIdx === picked) cls += " wrong";
                  }
                  return `<button class="${cls}" data-rquiz-key="${escapeHtml(qKey)}" data-rquiz-opt="${oIdx}" ${isAnswered ? "disabled" : ""}>${String.fromCharCode(65 + oIdx)}) ${escapeHtml(opt)}</button>`;
                }).join("")}
              </div>
              <div class="reel-quiz-exp ${isAnswered ? "" : "hidden"}" data-rquiz-exp="${escapeHtml(qKey)}">
                ${isAnswered ? `
                  <div><strong>${picked === q.answer ? "Doğru." : `Doğru cevap: ${String.fromCharCode(65 + q.answer)})`}</strong> ${escapeHtml(q.exp)}</div>
                  <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
                    <button class="reel-btn-glass" style="min-height:34px; padding:5px 12px; font-size:0.75rem;" data-rquiz-save="${escapeHtml(qKey)}" ${alreadyInCpt ? "disabled" : ""}>${alreadyInCpt ? "Kavram Defterinde" : "+ Kavram Defterine Ekle"}</button>
                    <button class="reel-btn-glass" style="min-height:34px; padding:5px 12px; font-size:0.75rem;" data-new-quiz-set="1">Yeni Test Oluştur</button>
                  </div>` : ""}
              </div>
            </div>
            <div class="reel-source-hint" style="justify-content:space-between;">
              <span>Kaynak: ${escapeHtml(q.source)}</span>
              <button class="en-vocab-chip" style="padding:3px 10px;" data-new-quiz-set="1">Yeni Test Oluştur</button>
            </div>
          </div>
        </article>
      `;
    }

    if (slide.slideType === "fact") {
      const d = slide.dossier;
      return `
        <article class="reel-card is-centered ${hasImg ? "" : "is-no-photo"}" data-reel-idx="${idx}" data-open-dossier="${escapeHtml(d.id)}">
          ${bgHtml}
          <div class="reel-body" style="padding-right:76px;">
            <div class="reel-meta-row">
              <span class="reel-pill reel-pill-teal">Biliyor Muydun?</span>
              <span class="reel-meta-txt">${escapeHtml(d.era || "")}</span>
            </div>
            <div class="reel-glass-card">
              <div class="sheet-section-lbl" style="color:#5EEAD4; margin-bottom:6px;">${escapeHtml(slide.title)}</div>
              <p class="reel-summary" style="-webkit-line-clamp:6; font-size:1.05rem;">${escapeHtml(slide.summary)}</p>
              ${slide.whyImportant ? `<div class="reel-why" style="margin-top:10px;"><strong>Tarihsel Etki:</strong> ${escapeHtml(slide.whyImportant)}</div>` : ""}
            </div>
            <div class="reel-source-hint">Kaynak: ${escapeHtml(d.geography || "Tarih Dosyası")} · Tam dosya için Detay'a dokun</div>
          </div>
          ${renderReelRailHtml({
            readKey: d.id,
            isRead: isCardReadToday(d.id),
            openAttr: "data-open-dossier",
            openVal: d.id,
            url: slide.url
          })}
        </article>
      `;
    }

    if (slide.slideType === "english") {
      const w = slide.wordObj;
      return `
        <article class="reel-card is-centered ${hasImg ? "" : "is-no-photo"}" data-reel-idx="${idx}" data-open-vocab="${slide.wordIdx}">
          ${bgHtml}
          <div class="reel-body" style="padding-right:76px;">
            <div class="reel-meta-row">
              <span class="reel-pill">${escapeHtml(slide.label)}</span>
              <span class="reel-meta-txt">${todayKey()} · ${escapeHtml(slide.timeMeta)}</span>
              ${w.pos ? `<span class="reel-pill reel-pill-teal">${escapeHtml(w.pos)}</span>` : ""}
            </div>
            <div class="reel-glass-card">
              <div class="reel-word-head">
                <div>
                  <div class="reel-word-big">${escapeHtml(w.word)}</div>
                  ${w.phonetic ? `<div style="font-size:0.82rem; opacity:0.82; margin-top:2px;">${escapeHtml(w.phonetic)}</div>` : ""}
                  <div class="reel-word-tr">${escapeHtml(w.tr || "Anlam yükleniyor...")}</div>
                </div>
                <button class="reel-btn-glass" data-speak-word="${escapeHtml(w.word)}" data-speak-audio="${escapeHtml(w.audioUrl || "")}" aria-label="Telaffuzu dinle">${SVG_SPEAKER} Dinle</button>
              </div>
              <p class="reel-summary" style="margin-top:10px; -webkit-line-clamp:3;">"${highlightEnglishWordHtml(slide.newsSentence, w.word, w.surface)}"</p>
              ${w.enDef ? `<div class="reel-why" style="margin-top:8px;"><strong>İngilizce Tanım:</strong> ${escapeHtml(w.enDef)}</div>` : ""}
              ${slide.whyImportant && slide.whyImportant !== slide.newsSentence ? `<div class="reel-why" style="margin-top:8px;"><strong>Örnek:</strong> ${highlightEnglishWordHtml(slide.whyImportant, w.word, w.surface)}</div>` : ""}
            </div>
            <div class="reel-source-hint" style="justify-content:space-between;">
              <span>${escapeHtml(slide.source)} · Tekrara eklendi</span>
              <button class="en-vocab-chip" style="padding:3px 10px;" id="newEnSetBtn">Yeni Kelime Seti Getir</button>
            </div>
          </div>
          ${renderReelRailHtml({
            readKey: slide.ck,
            isRead: isCardReadToday(slide.ck),
            openAttr: "data-open-vocab",
            openVal: String(slide.wordIdx),
            url: slide.url
          })}
        </article>
      `;
    }

    if (slide.slideType === "markets") {
      const m = slide.markets || {};
      const boxes = [];
      (m.currencies || []).forEach((c) => {
        boxes.push({ lbl: c.code, val: `${c.price.toFixed(2)} ₺`, sub: c.source, cls: "", url: c.url });
      });
      if (m.gold) {
        const gc = Number(m.gold.change || 0);
        boxes.push({ lbl: "GRAM ALTIN", val: `${m.gold.gramTry.toLocaleString("tr-TR")} ₺`, sub: `${gc >= 0 ? "▲ +" : "▼ "}${gc}%`, cls: gc >= 0 ? "is-up" : "is-down", url: m.gold.url });
      }
      if (m.bist) {
        const bc = Number(m.bist.change || 0);
        boxes.push({ lbl: "BIST 100", val: `${m.bist.price.toLocaleString("tr-TR")}`, sub: `${bc >= 0 ? "▲ +" : "▼ "}${bc}%`, cls: bc >= 0 ? "is-up" : "is-down", url: m.bist.url });
      }
      return `
        <article class="reel-card is-centered is-no-photo" data-reel-idx="${idx}" data-open-fin-guide="tips">
          ${bgHtml}
          <div class="reel-body" style="padding-right:76px;">
            <div class="reel-meta-row">
              <span class="reel-pill reel-pill-teal">${escapeHtml(slide.label)}</span>
              <span class="reel-meta-txt">${escapeHtml(slide.timeMeta)}</span>
            </div>
            <h2 class="reel-title" style="font-size:1.32rem;">${escapeHtml(slide.title)}</h2>
            ${boxes.length ? `
              <div class="reel-market-grid">
                ${boxes.slice(0, 4).map((bx) => `
                  <a class="reel-market-box" href="${escapeHtml(bx.url)}" target="_blank" rel="noopener noreferrer">
                    <div class="reel-market-lbl">${escapeHtml(bx.lbl)}</div>
                    <div class="reel-market-val">${escapeHtml(bx.val)}</div>
                    <div class="reel-market-sub ${bx.cls}">${escapeHtml(bx.sub)}</div>
                  </a>`).join("")}
              </div>` : `<div class="reel-why">Piyasa verileri şu an güncellenemedi.</div>`}
            ${slide.tipTitle ? `<div class="reel-why" style="border-left-color:#818CF8;"><strong style="color:#A5B4FC;">${escapeHtml(slide.tipTitle)}:</strong> ${escapeHtml(slide.summary)}</div>` : ""}
            ${slide.whyImportant ? `<div class="reel-why"><strong>Piyasa Notu:</strong> ${escapeHtml(slide.whyImportant)}</div>` : ""}
          </div>
          ${renderReelRailHtml({
            readKey: slide.ck,
            isRead: isCardReadToday(slide.ck),
            openAttr: "data-open-fin-guide",
            openVal: "tips",
            url: slide.url
          })}
        </article>
      `;
    }

    // Standard Article / Gündem / Tarih Dossier Slide
    const saved = slide.item ? isItemSaved(slide.item.url) : isDossierSaved(slide.ck);
    const isRead = isCardReadToday(slide.ck);
    const isClaim = slide.epistemic && slide.epistemic.type === "iddia";
    const enMeta = detectEnglishSlideMeta(slide);

    return `
      <article class="reel-card ${hasImg ? "" : "is-no-photo"} ${isRead ? "is-read" : ""}" data-reel-idx="${idx}" ${slide.openAttr}="${escapeHtml(slide.openVal)}">
        ${bgHtml}
        <div class="reel-body">
          <div class="reel-meta-row">
            <span class="reel-pill">${escapeHtml(slide.label)}</span>
            <span class="reel-meta-txt">${escapeHtml(slide.timeMeta)} · ${slide.readMin} dk</span>
            ${enMeta.isEn ? `<span class="reel-pill reel-pill-teal">EN · İngilizce</span>` : ""}
            ${slide.mergedCount > 1 ? `<span class="reel-pill reel-pill-teal">${slide.mergedCount} Kaynak</span>` : ""}
            ${isClaim ? `<span class="reel-pill reel-pill-danger">İddia</span>` : ""}
          </div>
          <h2 class="reel-title">${escapeHtml(slide.title)}</h2>
          ${slide.summary ? `<p class="reel-summary">${escapeHtml(slide.summary)}</p>` : ""}
          ${enMeta.isEn && enMeta.words.length ? `
            <div class="en-vocab-chips">
              ${enMeta.words.map((ew) => `<button class="en-vocab-chip" data-speak-word="${escapeHtml(ew.word)}" title="Telaffuzu dinle"><strong>${escapeHtml(ew.word)}</strong>: ${escapeHtml(ew.tr)}</button>`).join("")}
            </div>` : ""}
          ${slide.whyImportant ? `<div class="reel-why"><strong>Neden Önemli?</strong> ${escapeHtml(slide.whyImportant)}</div>` : ""}
          <div class="reel-source-hint">
            <span>${escapeHtml(slide.source)}</span>
            ${enMeta.isEn ? `<button class="en-vocab-chip" style="padding:2px 8px; display:inline-flex; align-items:center; gap:4px;" data-speak-word="${escapeHtml(slide.title)}">${SVG_SPEAKER} Dinle</button>` : ""}
            ${idx === 0 ? `<span class="reel-swipe-hint">· ${SVG_CHEVRON_UP} Yukarı kaydır</span>` : ""}
          </div>
        </div>
        ${renderReelRailHtml({
          saveKey: slide.key || "",
          isSaved: saved,
          readKey: slide.ck,
          isRead,
          openAttr: slide.openAttr,
          openVal: slide.openVal,
          url: slide.url
        })}
      </article>
    `;
  }

  function updateReelsProgressUI(activeIdx) {
    state.currentReelIndex = activeIdx;
    const total = state.reelsDeck.length;
    const posEl = document.getElementById("reelsPositionLabel");
    const segBar = document.getElementById("reelsSegmentBar");

    if (!isReelsModeActive() || total === 0) {
      if (posEl) posEl.textContent = "";
      if (segBar) segBar.classList.add("hidden");
      return;
    }

    if (posEl) posEl.textContent = `${activeIdx + 1} / ${total}`;
    if (segBar) {
      segBar.classList.remove("hidden");
      const segCount = Math.min(18, total);
      const activeSeg = total <= segCount ? activeIdx : Math.min(segCount - 1, Math.floor((activeIdx / total) * segCount));
      segBar.innerHTML = Array.from({ length: segCount }, (_, s) => {
        const cls = s === activeSeg ? "reels-seg active" : s < activeSeg ? "reels-seg past" : "reels-seg";
        return `<span class="${cls}"></span>`;
      }).join("");
    }
  }

  function renderReelsDeckView(container) {
    const mode = state.activeNav === "gundem" ? "gundem" : "feed";
    const deck = buildInterleavedReelsDeck(mode, state.activeCat);
    state.reelsDeck = deck;

    if (!deck.length) {
      container.innerHTML = `
        <article class="reel-card is-centered is-no-photo" data-reel-idx="0">
          <div class="reel-fallback-bg grad-quiz"></div>
          <div class="reel-scrim"></div>
          <div class="reel-body" style="text-align:center;">
            <h2 class="reel-title">Gösterilecek Yeni Kart Kalmadı</h2>
            <p class="reel-summary">Seçili filtredeki içeriklerin tamamını okudunuz veya şu an yeni kayıt yok.</p>
            <div style="display:flex; gap:10px; justify-content:center; margin-top:8px;">
              ${state.unreadOnly ? `<button class="reel-btn-glass" id="reelShowAllBtn">Tüm Kartları Göster</button>` : ""}
              <button class="reel-btn-glass" id="reelReloadBtn">Yenile</button>
            </div>
          </div>
        </article>
      `;
      updateReelsProgressUI(0);
      const sa = container.querySelector("#reelShowAllBtn");
      if (sa) sa.addEventListener("click", () => { state.unreadOnly = false; render(); });
      const rl = container.querySelector("#reelReloadBtn");
      if (rl) rl.addEventListener("click", () => loadBriefing(true));
      return;
    }

    container.innerHTML = deck.map((slide, idx) => renderReelCardHtml(slide, idx)).join("");

    if (state.currentReelIndex >= deck.length) state.currentReelIndex = 0;
    const targetCard = container.querySelector(`[data-reel-idx="${state.currentReelIndex}"]`);
    if (targetCard && state.currentReelIndex > 0) {
      targetCard.scrollIntoView({ behavior: "auto" });
    }
    updateReelsProgressUI(state.currentReelIndex);

    if (state.reelsObserver) {
      state.reelsObserver.disconnect();
    }
    if (state.autoReadTimer) {
      clearTimeout(state.autoReadTimer);
      state.autoReadTimer = null;
    }

    const markCardReadSilent = (key) => {
      if (!key) return;
      const tk = todayKey();
      if (!Array.isArray(state.user.readCards[tk])) state.user.readCards[tk] = [];
      if (!state.user.readCards[tk].includes(key)) {
        state.user.readCards[tk].push(key);
        if (!state.user.streak.activeDays.includes(tk)) {
          state.user.streak.activeDays.push(tk);
        }
        saveUserProgress();
      }
      container.querySelectorAll("[data-read-key]").forEach((b) => {
        if (b.dataset.readKey === key && !b.classList.contains("active")) {
          b.classList.add("active");
          pulseButton(b);
        }
      });
    };

    const scheduleAutoRead = (idx) => {
      if (state.autoReadTimer) {
        clearTimeout(state.autoReadTimer);
        state.autoReadTimer = null;
      }
      const slide = state.reelsDeck[idx];
      if (!slide || !slide.ck) return;
      state.autoReadTimer = setTimeout(() => {
        if (isReelsModeActive() && state.currentReelIndex === idx) {
          markCardReadSilent(slide.ck);
        }
      }, 2500);
    };

    scheduleAutoRead(state.currentReelIndex);

    if ("IntersectionObserver" in window) {
      state.reelsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
              const idx = Number(entry.target.dataset.reelIdx);
              if (!Number.isNaN(idx) && idx !== state.currentReelIndex) {
                updateReelsProgressUI(idx);
                scheduleAutoRead(idx);
                if (state.activeCat === "tarih_kultur" && idx >= deck.length - 3 && !state.historyLoadingMore) {
                  loadMoreHistoryItems();
                }
              }
            }
          });
        },
        { root: container, threshold: 0.6 }
      );
      container.querySelectorAll(".reel-card[data-reel-idx]").forEach((el) => state.reelsObserver.observe(el));
    }

    container.querySelectorAll(".reel-bg-img").forEach((img) => {
      if (img.complete) {
        if (img.naturalWidth === 0) img.remove();
        else img.classList.add("loaded");
      }
    });

    // Zero scroll-jump interactive mini-quiz handler inside Reels
    container.querySelectorAll("[data-rquiz-key]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const qKey = btn.dataset.rquizKey;
        const optIdx = Number(btn.dataset.rquizOpt);
        const q = state.reelsQuizMap[qKey];
        if (!q) return;
        const tk = todayKey();
        const roundKey = `${tk}#${state.quizSeedOffset || 0}`;
        if (!state.user.dailyQuiz[roundKey]) state.user.dailyQuiz[roundKey] = {};
        if (state.user.dailyQuiz[roundKey][q.id] !== undefined) return;
        state.user.dailyQuiz[roundKey][q.id] = optIdx;
        if (!state.user.streak.activeDays.includes(tk)) state.user.streak.activeDays.push(tk);
        saveUserProgress();

        const siblings = container.querySelectorAll(`[data-rquiz-key="${qKey}"]`);
        siblings.forEach((sb) => {
          sb.disabled = true;
          const idx = Number(sb.dataset.rquizOpt);
          if (idx === q.answer) sb.classList.add("correct");
          else if (idx === optIdx) sb.classList.add("wrong");
        });
        pulseButton(btn);
        const expBox = container.querySelector(`[data-rquiz-exp="${qKey}"]`);
        if (expBox) {
          const cptMeta = buildQuizConceptMeta(q);
          const alreadyInCpt = (state.user.conceptNotebook || []).some((c) => c.title.toLowerCase() === cptMeta.title.toLowerCase());
          expBox.classList.remove("hidden");
          expBox.innerHTML = `
            <div><strong>${optIdx === q.answer ? "Doğru." : `Doğru cevap: ${String.fromCharCode(65 + q.answer)})`}</strong> ${escapeHtml(q.exp)}</div>
            <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
              <button class="reel-btn-glass" style="min-height:34px; padding:5px 12px; font-size:0.75rem;" data-rquiz-save="${escapeHtml(qKey)}" ${alreadyInCpt ? "disabled" : ""}>${alreadyInCpt ? "Kavram Defterinde" : "+ Kavram Defterine Ekle"}</button>
              <button class="reel-btn-glass" style="min-height:34px; padding:5px 12px; font-size:0.75rem;" data-new-quiz-set="1">Yeni Test Oluştur</button>
            </div>
          `;
          const saveCptBtn = expBox.querySelector("[data-rquiz-save]");
          if (saveCptBtn) {
            saveCptBtn.addEventListener("click", (ev) => {
              ev.stopPropagation();
              const added = saveToConceptNotebook(cptMeta.title, cptMeta.summary, cptMeta.category, true);
              if (added) {
                saveCptBtn.textContent = "Kavram Defterinde";
                saveCptBtn.disabled = true;
                pulseButton(saveCptBtn);
                updateBottomNav();
              }
            });
          }
          const regenBtn = expBox.querySelector("[data-new-quiz-set]");
          if (regenBtn) {
            regenBtn.addEventListener("click", (ev) => {
              ev.stopPropagation();
              state.quizSeedOffset = (state.quizSeedOffset || 0) + 1;
              try { localStorage.setItem(LS_QUIZ_OFFSET_PREFIX + todayKey(), String(state.quizSeedOffset)); } catch { }
              preserveScrollRender();
              showToast(`Yeni canlı test seti (#${state.quizSeedOffset + 1}) oluşturuldu.`);
            });
          }
        }
      });
    });

    container.querySelectorAll("[data-rquiz-save]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const q = state.reelsQuizMap[btn.dataset.rquizSave];
        if (!q) return;
        const cptMeta = buildQuizConceptMeta(q);
        const added = saveToConceptNotebook(cptMeta.title, cptMeta.summary, cptMeta.category, true);
        if (added) {
          btn.textContent = "Kavram Defterinde";
          btn.disabled = true;
          pulseButton(btn);
          updateBottomNav();
        }
      });
    });
  }

  function render() {
    state.renderedItemsMap = {};
    state.renderedContextsMap = {};
    state.renderedSheetPayload = {};
    state.renderedGundemMap = {};
    state.reelsQuizMap = {};

    const reelsActive = isReelsModeActive();
    document.body.classList.toggle("is-reels-mode", reelsActive);
    const metaTheme = document.getElementById("metaThemeColor");
    if (metaTheme) {
      const curTheme = document.documentElement.getAttribute("data-theme") || "light";
      metaTheme.setAttribute("content", reelsActive ? "#090B10" : (curTheme === "dark" ? "#101216" : "#F7F6F2"));
    }

    renderCategoryBar();
    updateProgressHeader();
    updateBottomNav();

    const container = document.getElementById("mainContainer");
    if (!state.briefing || !state.briefing.sections) return;

    if (reelsActive) {
      renderReelsDeckView(container);
      // Bind card tap & rail actions below synchronously
    } else {
      updateReelsProgressUI(0);
      const segBar = document.getElementById("reelsSegmentBar");
      if (segBar) segBar.classList.add("hidden");
      let html = "";
      if (state.activeNav === "saved" || state.activeCat === "saved") {
        html = renderSavedView();
      } else if (state.activeNav === "feed" && state.activeCat === "tarih_kultur" && state.historySubMode === "figures") {
        html = renderTarihFiguresView();
      } else if (state.activeNav === "vocab" || state.activeCat === "vocab") {
        html = renderVocabNotebookView();
      } else if (state.activeCat === "sistem") {
        html = renderSystemStatusView();
      } else if (state.activeCat === "mobile") {
        html = renderMobileGuideView();
      } else if (state.activeNav === "summary" || state.activeCat === "quiz") {
        state.showWeeklyPreview = true;
        html = `
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px;">
            <button class="btn" data-goto-cat="sistem">Sistem Durumu</button>
            <button class="btn" data-goto-cat="mobile">iPhone'da Aç</button>
          </div>
        `;
        html += renderWeeklyBigPictureSection();
        html += renderDailyQuizSection(false);
        html += renderBottomMiniQuiz();
      }
      container.innerHTML = html;
    }

    const shouldOpenTrigger = (el, target) => {
      const closestBtn = target.closest("a, button");
      return !closestBtn || closestBtn === el;
    };

    container.querySelectorAll("[data-open-gundem]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (!shouldOpenTrigger(card, e.target)) return;
        e.stopPropagation();
        openGundemDetailSheet(card.dataset.openGundem);
      });
    });

    container.querySelectorAll("[data-gundem-reg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.gundemRegionFilter = btn.dataset.gundemReg;
        state.currentReelIndex = 0;
        render();
      });
    });

    const gRefresh = document.getElementById("gundemRefreshBtn");
    if (gRefresh) {
      gRefresh.addEventListener("click", () => loadBriefing(true));
    }

    container.querySelectorAll(".hero-media img, .story-thumb img").forEach((img) => {
      if (img.complete) {
        if (img.naturalWidth === 0) {
          if (img.parentElement) img.parentElement.remove();
        } else {
          img.classList.add("loaded");
          if (img.previousElementSibling) img.previousElementSibling.remove();
        }
      }
    });

    container.querySelectorAll("[data-open-sheet]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (!shouldOpenTrigger(card, e.target)) return;
        e.stopPropagation();
        openArticleDetailSheet(card.dataset.openSheet);
      });
    });

    container.querySelectorAll("[data-open-dossier]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (!shouldOpenTrigger(card, e.target)) return;
        e.stopPropagation();
        openDossierSheet(card.dataset.openDossier);
      });
    });

    container.querySelectorAll("[data-open-fin-guide]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (!shouldOpenTrigger(card, e.target)) return;
        e.stopPropagation();
        openFinanceGuideSheet(card.dataset.openFinGuide);
      });
    });

    container.querySelectorAll("[data-open-vocab]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (!shouldOpenTrigger(card, e.target)) return;
        e.stopPropagation();
        openVocabDetailSheet(card.dataset.openVocab);
      });
    });

    container.querySelectorAll("[data-open-weekly]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (!shouldOpenTrigger(card, e.target)) return;
        e.stopPropagation();
        openWeeklyItemSheet(card.dataset.openWeekly);
      });
    });

    container.querySelectorAll("[data-epf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.epistemicFilter = btn.dataset.epf;
        render();
      });
    });

    container.querySelectorAll("[data-read-key]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleCardRead(btn.dataset.readKey, btn);
      });
    });

    container.querySelectorAll("[data-save-key]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleSaveItem(state.renderedItemsMap[btn.dataset.saveKey], btn);
      });
    });

    container.querySelectorAll("[data-speak-word]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        speakEnglish(btn.dataset.speakWord, btn.dataset.speakAudio || "");
      });
    });

    const refreshOtdBtn = document.getElementById("refreshOtdBtn");
    if (refreshOtdBtn) {
      refreshOtdBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        fetchLiveOnThisDay(true);
      });
    }

    container.querySelectorAll("#loadMoreHistoryBtn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        loadMoreHistoryItems();
      });
    });

    container.querySelectorAll("#newEnSetBtn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        initDailyEnglishSet(true);
      });
    });

    container.querySelectorAll("[data-new-quiz-set]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.quizSeedOffset = (state.quizSeedOffset || 0) + 1;
        try { localStorage.setItem(LS_QUIZ_OFFSET_PREFIX + todayKey(), String(state.quizSeedOffset)); } catch { }
        preserveScrollRender();
        showToast(`Yeni canlı test seti (#${state.quizSeedOffset + 1}) oluşturuldu.`);
      });
    });

    container.querySelectorAll("[data-hist-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.historySubMode = btn.dataset.histSub;
        state.currentReelIndex = 0;
        const cont = document.getElementById("mainContainer");
        if (cont) cont.scrollTo({ top: 0, behavior: "auto" });
        window.scrollTo({ top: 0, behavior: "auto" });
        render();
      });
    });

    container.querySelectorAll("[data-fig-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.figureFilter = btn.dataset.figFilter;
        state.figureOffset = 0;
        selectActiveFigure(false).then(() => render());
        render();
      });
    });

    const nextFigBtn = document.getElementById("nextFigureBtn");
    if (nextFigBtn) {
      nextFigBtn.addEventListener("click", () => {
        selectActiveFigure(true).then(() => render());
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    container.querySelectorAll("[data-fav-figure]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (state.activeFigure && state.activeFigure.id === btn.dataset.favFigure) {
          const dObj = toFigureDossierObj(state.activeFigure);
          if (dObj) toggleSaveDossier(dObj);
        }
      });
    });

    container.querySelectorAll("[data-figquiz-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fid = btn.dataset.figquizId;
        const optIdx = Number(btn.dataset.figquizOpt);
        if (!fid || Number.isNaN(optIdx)) return;
        state.figureQuizAnswers[fid] = optIdx;
        const tk = todayKey();
        if (!state.user.streak.activeDays.includes(tk)) {
          state.user.streak.activeDays.push(tk);
        }
        saveUserProgress();
        preserveScrollRender();
      });
    });

    container.querySelectorAll("[data-goto-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.gotoCat;
        if (target === "vocab") {
          state.activeNav = "vocab";
          state.activeCat = "vocab";
        } else if (target === "saved") {
          state.activeNav = "saved";
          state.activeCat = "saved";
        } else if (target === "sistem" || target === "mobile" || target === "quiz") {
          state.activeNav = "summary";
          state.activeCat = target;
        } else {
          state.activeNav = "feed";
          state.activeCat = target;
          state.lastFeedCat = target;
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
        render();
      });
    });

    container.querySelectorAll("[data-toggle-weekly]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.showWeeklyPreview = !state.showWeeklyPreview;
        render();
      });
    });

    container.querySelectorAll("[data-hcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.historyCatFilter = btn.dataset.hcat;
        render();
      });
    });

    container.querySelectorAll("[data-del-vocab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const w = btn.dataset.delVocab;
        state.user.vocabNotebook = state.user.vocabNotebook.filter((v) => v.word !== w);
        saveUserProgress();
        render();
      });
    });

    container.querySelectorAll("[data-add-ctx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = state.renderedContextsMap[btn.dataset.addCtx];
        if (c) saveToConceptNotebook(c.title, c.summary, c.category);
      });
    });

    container.querySelectorAll("[data-del-concept]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.dataset.delConcept;
        state.user.conceptNotebook = state.user.conceptNotebook.filter((c) => c.id !== cid);
        saveUserProgress();
        render();
      });
    });

    const addConceptBtn = document.getElementById("addConceptBtn");
    if (addConceptBtn) {
      addConceptBtn.addEventListener("click", () => {
        const t = document.getElementById("newConceptTitle").value;
        const cat = document.getElementById("newConceptCat").value;
        const s = document.getElementById("newConceptSummary").value;
        saveToConceptNotebook(t, s, cat);
      });
    }

    container.querySelectorAll("[data-saved-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.savedSubTab = btn.dataset.savedTab;
        render();
      });
    });

    container.querySelectorAll("[data-vocab-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.vocabSubTab = btn.dataset.vocabTab;
        render();
      });
    });

    const openAddNoteBtn = document.getElementById("openAddNoteBtn");
    if (openAddNoteBtn) openAddNoteBtn.addEventListener("click", openAddNoteSheet);

    const openAddConceptBtn = document.getElementById("openAddConceptBtn");
    if (openAddConceptBtn) openAddConceptBtn.addEventListener("click", openAddConceptSheet);

    const exportBackupBtn = document.getElementById("exportBackupBtn");
    if (exportBackupBtn) exportBackupBtn.addEventListener("click", exportFullProfileBackup);

    const importBackupBtn = document.getElementById("importBackupBtn");
    const importBackupFile = document.getElementById("importBackupFile");
    if (importBackupBtn && importBackupFile) {
      importBackupBtn.addEventListener("click", () => importBackupFile.click());
      importBackupFile.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) importFullProfileBackup(e.target.files[0]);
      });
    }

    const flashCardEl = document.getElementById("flashStageCard");
    if (flashCardEl) {
      flashCardEl.addEventListener("click", (e) => {
        if (e.target.closest("button, a")) return;
        const rk = flashCardEl.dataset.flashRk;
        if (rk && !state.revealedSrsIds[rk]) {
          state.revealedSrsIds[rk] = true;
          render();
        }
      });
    }

    container.querySelectorAll("[data-srs-reveal]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.revealedSrsIds[btn.dataset.srsReveal] = true;
        render();
      });
    });

    container.querySelectorAll("[data-srs-ok]").forEach((btn) => {
      btn.addEventListener("click", () => reviewSrsItem(btn.dataset.srsOk, btn.dataset.srsId, true));
    });

    container.querySelectorAll("[data-srs-fail]").forEach((btn) => {
      btn.addEventListener("click", () => reviewSrsItem(btn.dataset.srsFail, btn.dataset.srsId, false));
    });

    container.querySelectorAll("[data-mq-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.mqQid;
        const opt = Number(btn.dataset.mqOpt);
        const tk = todayKey();
        if (!state.user.bottomMiniQuiz[tk]) state.user.bottomMiniQuiz[tk] = {};
        if (state.user.bottomMiniQuiz[tk][qid] === undefined) {
          state.user.bottomMiniQuiz[tk][qid] = opt;
          if (!state.user.streak.activeDays.includes(tk)) {
            state.user.streak.activeDays.push(tk);
          }
          saveUserProgress();
          render();
        }
      });
    });

    container.querySelectorAll("[data-fav-dossier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.favDossier;
        const d = (state.user.savedDossiers || []).find((x) => x.id === id);
        if (d) toggleSaveDossier(d);
      });
    });

    container.querySelectorAll("[data-toggle-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleNote;
        state.openNoteDossierId = state.openNoteDossierId === id ? null : id;
        render();
      });
    });

    container.querySelectorAll("[data-save-dossier-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.saveDossierNote;
        const d = (state.user.savedDossiers || []).find((x) => x.id === id);
        const inp = document.getElementById(`dossierNoteInput_${id}`);
        if (inp) {
          addPersonalNote(d ? d.title : "Tarih Notu", "Tarih", inp.value, id);
          state.openNoteDossierId = null;
          render();
        }
      });
    });

    container.querySelectorAll("[data-del-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nid = btn.dataset.delNote;
        state.user.notes = state.user.notes.filter((n) => n.id !== nid);
        saveUserProgress();
        render();
      });
    });

    container.querySelectorAll("[data-quiz-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.quizQid;
        const opt = Number(btn.dataset.quizOpt);
        const tk = todayKey();
        const roundKey = `${tk}#${state.quizSeedOffset || 0}`;
        if (!state.user.dailyQuiz[roundKey]) state.user.dailyQuiz[roundKey] = {};
        if (state.user.dailyQuiz[roundKey][qid] === undefined) {
          state.user.dailyQuiz[roundKey][qid] = opt;
          if (!state.user.streak.activeDays.includes(tk)) {
            state.user.streak.activeDays.push(tk);
          }
          saveUserProgress();
          preserveScrollRender();
        }
      });
    });

    const addNoteBtn = document.getElementById("addStandaloneNoteBtn");
    if (addNoteBtn) {
      addNoteBtn.addEventListener("click", () => {
        const title = document.getElementById("newNoteTitle").value;
        const topic = document.getElementById("newNoteTopic").value;
        const content = document.getElementById("newNoteContent").value;
        addPersonalNote(title, topic, content);
        render();
      });
    }

    const wikiBtn = document.getElementById("wikiHistoryBtn");
    if (wikiBtn) {
      wikiBtn.addEventListener("click", async () => {
        const q = document.getElementById("wikiHistoryInput").value.trim();
        state.wikiQuery = q;
        if (!q) return;
        showToast("Wikipedia TR aranıyor...");
        try {
          const r = await fetch(`api/wiki?q=${encodeURIComponent(q)}`);
          const j = await r.json();
          state.wikiResults = j.results || [];
          if (!state.wikiResults.length) showToast("Sonuç bulunamadı.");
        } catch {
          showToast("Wikipedia araması başarısız.");
        }
        render();
      });
    }

    const clearSavedBtn = document.getElementById("clearSavedBtn");
    if (clearSavedBtn) {
      clearSavedBtn.addEventListener("click", () => {
        state.user.savedItems = [];
        saveUserProgress();
        render();
      });
    }

    const vocabSearchInput = document.getElementById("vocabSearchInput");
    if (vocabSearchInput) {
      vocabSearchInput.addEventListener("input", (e) => {
        state.vocabSearch = e.target.value;
        render();
        const el = document.getElementById("vocabSearchInput");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }

    const csvBtn = document.getElementById("exportCsvBtn");
    if (csvBtn) csvBtn.addEventListener("click", exportVocabCsv);

    const jsonBtn = document.getElementById("exportJsonBtn");
    if (jsonBtn) jsonBtn.addEventListener("click", exportVocabJson);

    const statusRefreshBtn = document.getElementById("statusRefreshBtn");
    if (statusRefreshBtn) statusRefreshBtn.addEventListener("click", () => loadBriefing(true));

    const speakArt = document.getElementById("speakEnArticleBtn");
    if (speakArt) {
      speakArt.addEventListener("click", () => {
        if (speakArt.dataset.text) speakEnglish(speakArt.dataset.text);
      });
    }

    container.querySelectorAll("[data-copy-url]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const u = btn.dataset.copyUrl;
        try {
          await navigator.clipboard.writeText(u);
          showToast("Adres kopyalandı: " + u);
        } catch {
          showToast(u);
        }
      });
    });
  }

  function applyFontScale(scale) {
    state.fontScale = Math.min(1.3, Math.max(0.85, Math.round(scale * 20) / 20));
    document.documentElement.style.setProperty("--font-scale", String(state.fontScale));
    localStorage.setItem(LS_FONT_KEY, String(state.fontScale));
    const lbl = document.getElementById("fontScaleLabel");
    if (lbl) lbl.textContent = `%${Math.round(state.fontScale * 100)}`;
  }

  function init() {
    const dateLine = document.getElementById("todayMetaLine");
    if (dateLine) {
      const formatted = new Date().toLocaleDateString("tr-TR", { weekday: "long", month: "long", day: "numeric" });
      dateLine.textContent = formatted;
    }

    const applyThemeMeta = (themeName) => {
      const metaTheme = document.getElementById("metaThemeColor");
      if (metaTheme) metaTheme.setAttribute("content", themeName === "dark" ? "#101216" : "#F7F6F2");
    };
    const savedTheme = localStorage.getItem("briefing_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    applyThemeMeta(savedTheme);
    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
      themeBtn.innerHTML = savedTheme === "light" ? SVG_MOON : SVG_SUN;
      themeBtn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme");
        const next = cur === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("briefing_theme", next);
        applyThemeMeta(next);
        themeBtn.innerHTML = next === "light" ? SVG_MOON : SVG_SUN;
      });
    }

    const savedFont = parseFloat(localStorage.getItem(LS_FONT_KEY) || "1") || 1;
    applyFontScale(savedFont);

    const readerToolsBtn = document.getElementById("readerToolsBtn");
    if (readerToolsBtn) readerToolsBtn.addEventListener("click", openReaderToolsSheet);

    const refreshBtn = document.getElementById("refreshNowBtn");
    if (refreshBtn) refreshBtn.addEventListener("click", () => loadBriefing(true));

    const bottomNav = document.getElementById("bottomNav");
    if (bottomNav) {
      bottomNav.querySelectorAll("[data-bnav]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.bnav;
          state.activeNav = target;
          if (target === "feed") {
            state.activeCat = state.lastFeedCat && state.lastFeedCat !== "gundem" ? state.lastFeedCat : "all";
            state.currentReelIndex = 0;
          } else if (target === "gundem") {
            state.activeCat = "gundem";
            state.currentReelIndex = 0;
          } else if (target === "vocab") {
            state.activeCat = "vocab";
          } else if (target === "saved") {
            state.activeCat = "saved";
          }
          const cont = document.getElementById("mainContainer");
          if (cont) cont.scrollTo({ top: 0, behavior: "auto" });
          window.scrollTo({ top: 0, behavior: "auto" });
          render();
        });
      });
    }

    // Mobile pull-to-refresh gesture (only active in non-Reels scrollable views to avoid iOS elastic scroll conflict)
    let ptrStartY = 0;
    let ptrPulling = false;
    const ptrInd = document.getElementById("ptrIndicator");
    document.addEventListener("touchstart", (e) => {
      if (isReelsModeActive()) { ptrPulling = false; return; }
      if (window.scrollY <= 2 && e.touches.length === 1 && !state.isRefreshing) {
        ptrStartY = e.touches[0].clientY;
        ptrPulling = true;
      } else {
        ptrPulling = false;
      }
    }, { passive: true });
    document.addEventListener("touchmove", (e) => {
      if (!ptrPulling || !ptrInd || isReelsModeActive()) return;
      const dy = e.touches[0].clientY - ptrStartY;
      if (dy > 55 && window.scrollY <= 2) {
        ptrInd.classList.remove("hidden");
        ptrInd.textContent = dy > 95 ? "Yenilemek için bırakın" : "Yenilemek için aşağı çekin";
      } else {
        ptrInd.classList.add("hidden");
      }
    }, { passive: true });
    document.addEventListener("touchend", (e) => {
      if (!ptrPulling || isReelsModeActive()) { ptrPulling = false; return; }
      ptrPulling = false;
      if (ptrInd) ptrInd.classList.add("hidden");
      const endY = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientY : ptrStartY;
      if ((endY - ptrStartY) > 95 && window.scrollY <= 2 && !state.isRefreshing) {
        loadBriefing(true);
      }
    }, { passive: true });

    const sheetBd = document.getElementById("bottomSheetBackdrop");
    const sheetClose = document.getElementById("sheetCloseBtn");
    const sheetHandle = document.getElementById("sheetHandle");
    if (sheetBd) sheetBd.addEventListener("click", closeBottomSheet);
    if (sheetClose) sheetClose.addEventListener("click", closeBottomSheet);
    if (sheetHandle) sheetHandle.addEventListener("click", closeBottomSheet);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeBottomSheet(); return; }
      if (isReelsModeActive() && !document.querySelector(".bottom-sheet.open")) {
        const cont = document.getElementById("mainContainer");
        if (!cont) return;
        if (e.key === "ArrowDown" || e.key === "PageDown") {
          e.preventDefault();
          cont.scrollBy({ top: cont.clientHeight, behavior: "smooth" });
        } else if (e.key === "ArrowUp" || e.key === "PageUp") {
          e.preventDefault();
          cont.scrollBy({ top: -cont.clientHeight, behavior: "smooth" });
        }
      }
    });

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => { });
    }

    loadUserProgress().then(() => loadBriefing(false));
  }

  init();
})();

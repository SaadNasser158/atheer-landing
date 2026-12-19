// The browser previews the same links that DeepLinkRouter opens on iOS.
(() => {
  const strings = {
    en: {
      brand: "Atheer", podcast: "Podcast", playlist: "Playlist", episode: "Episode",
      listen: "Listen on Atheer", download: "Get Atheer on the App Store",
      compatibility: "Free download · iOS or iPadOS 26 or later",
      descriptions: {
        episode: "Listen to this episode and follow along with the transcript in Atheer.",
        podcast: "Follow this podcast in Atheer to keep up with new episodes.",
        playlist: "Open this playlist in Atheer to queue the episodes.",
        fallback: "Discover podcasts with Atheer on iPhone and iPad."
      },
      episodes: n => n === 1 ? "1 episode" : n + " episodes",
      loading: "Loading your link…", missing: "This link is unavailable",
      offline: "We couldn’t load this link. Try refreshing the page."
    },
    ar: {
      brand: "أثير", podcast: "بودكاست", playlist: "قائمة تشغيل", episode: "حلقة",
      listen: "استمع في أثير", download: "حمّل أثير من آب ستور",
      compatibility: "تنزيل مجاني · يتطلب iOS أو iPadOS 26 أو أحدث",
      descriptions: {
        episode: "استمع إلى هذه الحلقة وتابع نصّها في أثير.",
        podcast: "تابع هذا البودكاست في أثير لتصلك الحلقات الجديدة.",
        playlist: "افتح قائمة التشغيل في أثير لإضافة الحلقات إلى قائمة الانتظار.",
        fallback: "اكتشف البودكاست مع أثير على الآيفون والآيباد."
      },
      episodes: n => n === 1 ? "حلقة واحدة" : n === 2 ? "حلقتان" : n.toLocaleString("ar") + " حلقات",
      loading: "جارٍ تحميل الرابط…", missing: "هذا الرابط غير متاح",
      offline: "تعذّر تحميل الرابط. جرّب تحديث الصفحة."
    }
  };

  const root = document.documentElement;
  const language = document.querySelector("#language");
  const params = new URLSearchParams(location.search.replaceAll("+", "%2B"));
  let lang = /^ar\b/i.test(navigator.language) ? "ar" : "en";
  let item = {status: "loading"};

  // iOS uses short keys and does not form-encode plus signs. Keep support
  // for older long-form URLs and their form-encoded values as well.
  function readLongLink(type) {
    const legacy = new URLSearchParams(location.search);
    const episodes = [];
    const oldEpisodes = legacy.getAll("ep").values();
    for (const [key, value] of params) {
      if (key !== "e" && key !== "ep") continue;
      const parts = (key === "e" ? value : oldEpisodes.next().value).split("|");
      if (parts.length >= 3) episodes.push({title: parts[2], artworkUrl: parts[3]});
      if (episodes.length === 5) break;
    }
    return {
      type, episodes,
      title: params.get("n") || legacy.get(type === "podcast" ? "name" : "title"),
      podcastTitle: type === "podcast"
        ? params.get("a") || legacy.get("author")
        : params.get("p") || legacy.get("podcast"),
      artworkUrl: params.get("i") || legacy.get("art"),
      startTime: Number(params.get("s") || params.get("t"))
    };
  }

  function timeString(seconds) {
    const time = Math.floor(seconds);
    const mm = Math.floor(time / 60) % 60;
    const pad = digit => String(digit).padStart(2, "0");
    return (time < 3600 ? mm : Math.floor(time / 3600) + ":" + pad(mm)) + ":" + pad(time % 60);
  }

  function artworkURL(value) {
    if (!value || typeof value !== "string") return null;
    try {
      const url = new URL(value);
      if (url.protocol === "http:") url.protocol = "https:";
      if (url.protocol === "https:" && !url.username && !url.password) return url.href;
    } catch { /* Keep the local waveform for invalid artwork. */ }
    return null;
  }

  function picture(src) {
    const img = new Image();
    img.alt = "";
    img.referrerPolicy = "no-referrer";
    img.onerror = () => img.remove();
    img.src = src;
    return img;
  }

  function setItem(next) {
    item = next;
    item.episodes = Array.isArray(item.episodes) ? item.episodes.filter(Boolean).slice(0, 5) : [];
    const urls = [item.artworkUrl, ...item.episodes.map(ep => ep.artworkUrl)].map(artworkURL).filter(Boolean);
    const covers = [...new Set(urls)].slice(0, 4);
    if (covers.length) {
      const grid = document.createElement("div");
      grid.className = "cover";
      grid.append(...covers.map(picture));
      document.getElementById("art").append(grid);
      const glow = picture(covers[0]);
      glow.className = "ambient";
      document.body.prepend(glow);
      document.querySelector('meta[property="og:image"]').content = covers[0];
    }
    for (const ep of item.episodes) {
      const row = document.createElement("li");
      const src = artworkURL(ep.artworkUrl);
      if (src) row.append(picture(src));
      const title = document.createElement("bdi");
      title.textContent = ep.title || "";
      row.append(title);
      document.getElementById("episodes").append(row);
    }
    render();
  }

  function render() {
    const text = strings[lang];
    const arabic = lang === "ar";
    root.lang = lang;
    root.dir = arabic ? "rtl" : "ltr";
    language.hidden = false;
    language.lang = arabic ? "en" : "ar";
    language.textContent = arabic ? "English" : "العربية";
    const brand = document.getElementById("brand");
    brand.href = arabic ? "/ar/" : "/";
    brand.querySelector("span").textContent = text.brand;

    const title = item.title || text[item.status] || text[item.type] || text.listen;
    document.title = title + " · " + text.listen;
    document.querySelector("h1").textContent = title;
    const kind = document.getElementById("kind");
    kind.hidden = !item.title;
    kind.textContent = text[item.type] || "";
    if (item.type === "episode" && Number.isFinite(item.startTime) && item.startTime > 0) {
      const time = document.createElement("bdi");
      time.dir = "ltr";
      time.textContent = timeString(item.startTime);
      kind.append(" · ", time);
    }

    const subtitle = document.getElementById("subtitle");
    const list = document.getElementById("episodes");
    const count = list.children.length;
    list.hidden = count === 0;
    for (const [i, row] of Array.from(list.children).entries()) {
      row.querySelector("bdi").textContent = item.episodes[i].title || text.episode;
    }
    subtitle.textContent = count ? text.episodes(count) : item.podcastTitle || "";
    subtitle.hidden = !subtitle.textContent;
    const description = text.descriptions[item.type] || text.descriptions.fallback;
    document.getElementById("description").textContent = description;
    document.getElementById("store-btn").textContent = text.download;
    document.getElementById("requirements").textContent = text.compatibility;
    document.querySelector('meta[property="og:title"]').content = title;
    document.querySelector('meta[property="og:description"]').content = item.podcastTitle || description;
  }

  async function readShortLink() {
    const slug = location.pathname.match(/^\/l\/([a-zA-Z0-9]{6})\/?$/)?.[1];
    if (!slug) return setItem({status: "missing"});
    render();
    try {
      const response = await fetch("/api/links/" + slug, {signal: AbortSignal.timeout(12000)});
      if (!response.ok) return setItem({status: response.status === 404 ? "missing" : "offline"});
      const data = await response.json();
      if (!["episode", "podcast", "playlist"].includes(data?.type)) return setItem({status: "missing"});
      setItem(data);
    } catch {
      setItem({status: "offline"});
    }
  }

  language.addEventListener("click", () => {
    lang = lang === "en" ? "ar" : "en";
    render();
  });

  const type = document.body.dataset.kind;
  if (type === "l") readShortLink();
  else setItem(readLongLink(type));
})();

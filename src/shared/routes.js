export const HKJC_THEMES = {
  football: {
    id: "football",
    primary: "#009944",
    primaryDark: "#007d37",
    accent: "#00a651",
    accentSoft: "#eef8f0",
    gold: "#fecf13",
    labelZh: "足球",
    labelEn: "Football",
    titleZh: "足智彩",
    titleEn: "Football",
  },
  racing: {
    id: "racing",
    primary: "#122c68",
    primaryDark: "#0c1e4a",
    accent: "#173e96",
    accentSoft: "#e8eefb",
    gold: "#fecf13",
    labelZh: "賽馬",
    labelEn: "Racing",
    titleZh: "HKJC 賽馬",
    titleEn: "HKJC Racing",
  },
  marksix: {
    id: "marksix",
    primary: "#d62d2d",
    primaryDark: "#a81f1f",
    accent: "#d62d2d",
    accentSoft: "#fdecec",
    gold: "#fecf13",
    labelZh: "六合彩",
    labelEn: "Mark Six",
    titleZh: "HKJC 六合彩",
    titleEn: "HKJC Mark Six",
  },
  other: {
    id: "other",
    primary: "#003c84",
    primaryDark: "#00295c",
    accent: "#fecf13",
    accentSoft: "#eef4fc",
    gold: "#fecf13",
    labelZh: "投注",
    labelEn: "HKJC",
    titleZh: "HKJC 投注",
    titleEn: "HKJC Betting",
  },
};

export function parseHkjcRoute(pathname) {
  const raw = String(pathname || "/").split("?")[0].split("#")[0];
  const segments = raw.split("/").filter(Boolean);
  const first = (segments[0] || "").toLowerCase();

  let lang = "ch";
  let offset = 0;
  if (first === "ch" || first === "en") {
    lang = first;
    offset = 1;
  }

  const verticalRaw = (segments[offset] || "").toLowerCase();
  const section = (segments[offset + 1] || "home").toLowerCase();
  const detailSegment = segments[offset + 2] || "";

  let vertical = "other";
  if (verticalRaw === "football") {
    vertical = "football";
  } else if (verticalRaw === "racing") {
    vertical = "racing";
  } else if (verticalRaw === "marksix") {
    vertical = "marksix";
  }

  const isMatchDetail =
    vertical === "football" && section === "allodds" && Boolean(detailSegment);
  const isMixAllUp = vertical === "football" && section === "mixallup";
  const isInPlay = vertical === "football" && section === "inplay";
  const isCashOut = vertical === "football" && section === "cashout";

  return {
    vertical,
    lang,
    section,
    matchId: isMatchDetail ? detailSegment : null,
    isMatchDetail,
    isMixAllUp,
    isInPlay,
    isCashOut,
    pathname: raw,
  };
}

export function getVerticalHomePath(vertical, lang = "ch") {
  const safeLang = lang === "en" ? "en" : "ch";
  if (vertical === "racing") return `/${safeLang}/racing/home`;
  if (vertical === "marksix") return `/${safeLang}/marksix`;
  return `/${safeLang}/football/home`;
}

export function getThemeForVertical(vertical) {
  return HKJC_THEMES[vertical] || HKJC_THEMES.other;
}

export function shouldEnableAppMode({
  mode = "auto",
  viewportWidth = 1024,
  isCoarsePointer = false,
  userAgent = "",
} = {}) {
  if (mode === "always") return true;
  if (mode === "off") return false;
  if (viewportWidth <= 900) return true;
  if (isCoarsePointer) return true;
  return /iPhone|iPad|iPod|Android|Mobile/i.test(String(userAgent || ""));
}

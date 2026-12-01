const PLANET_GLYPHS = {
  sol: "☉",
  luna: "☽",
  mercurio: "☿",
  venus: "♀",
  marte: "♂",
  júpiter: "♃",
  jupiter: "♃",
  saturno: "♄",
  urano: "♅",
  neptuno: "♆",
  plutón: "♇",
  pluton: "♇",
};

const SIGN_GLYPHS = {
  aries: "♈",
  tauro: "♉",
  géminis: "♊",
  geminis: "♊",
  cáncer: "♋",
  cancer: "♋",
  leo: "♌",
  virgo: "♍",
  libra: "♎",
  escorpio: "♏",
  sagitario: "♐",
  capricornio: "♑",
  acuario: "♒",
  piscis: "♓",
};

const ELEMENT_GLYPHS = {
  fuego: "🔥",
  agua: "💧",
  aire: "🌬️",
  tierra: "🌿",
};

const HEBREW_LETTER_MAP = [
  { match: /álef|aleph/i, glyph: "א" },
  { match: /\bbet\b|beith|beit|beth/i, glyph: "ב" },
  { match: /guímel|gimel/i, glyph: "ג" },
  { match: /dálet|daleth|dalet/i, glyph: "ד" },
  { match: /\bhei\b|\bhé\b|\bheh\b|\bhe\b/i, glyph: "ה" },
  { match: /vav|vau|waw/i, glyph: "ו" },
  { match: /zain|záyin|zayin/i, glyph: "ז" },
  { match: /jet|heith|cheth|chet/i, glyph: "ח" },
  { match: /\btet\b|teith/i, glyph: "ט" },
  { match: /\biud\b|yod|yud/i, glyph: "י" },
  { match: /\bcaf\b|kaph|khaph/i, glyph: "כ" },
  { match: /lámed|lamed/i, glyph: "ל" },
  { match: /\bmem\b/i, glyph: "מ" },
  { match: /\bnun\b/i, glyph: "נ" },
  { match: /sámej|samekh/i, glyph: "ס" },
  { match: /\bain\b|\bayin\b/i, glyph: "ע" },
  { match: /\bpei\b|\bpe\b|phe/i, glyph: "פ" },
  { match: /tzádeh|tsade|tzadi/i, glyph: "צ" },
  { match: /\bkuf\b|qof|cuf/i, glyph: "ק" },
  { match: /reish|resh/i, glyph: "ר" },
  { match: /\bshin\b/i, glyph: "ש" },
  { match: /tav|tau/i, glyph: "ת" },
];

export function getHebrewGlyph(hebrewText = "") {
  const safeText = typeof hebrewText === "string" ? hebrewText : String(hebrewText || "");
  const found = HEBREW_LETTER_MAP.find((item) => item.match.test(safeText));
  return found ? found.glyph : "✦";
}

export function getAstrologyGlyphs(input = "") {
  const glyphs = [];
  const pushUnique = (glyph) => {
    if (glyph && !glyphs.includes(glyph)) {
      glyphs.push(glyph);
    }
  };

  let textToScan = "";

  if (typeof input === "string") {
    textToScan = input;
  } else if (input && typeof input === "object") {
    const planetaKey = String(input.planeta || "").trim().toLowerCase();
    const signoKey = String(input.signo || "").trim().toLowerCase();
    const elementoKey = String(input.elemento || "").trim().toLowerCase();

    pushUnique(PLANET_GLYPHS[planetaKey]);
    pushUnique(SIGN_GLYPHS[signoKey]);
    pushUnique(ELEMENT_GLYPHS[elementoKey]);

    textToScan = [
      input.correspondencia,
      input.planeta,
      input.signo,
      input.elemento,
    ]
      .filter(Boolean)
      .join(" ");
  }

  const lower = String(textToScan || "").toLowerCase();

  for (const [key, glyph] of Object.entries(PLANET_GLYPHS)) {
    if (new RegExp(`\\b${key}\\b`, "i").test(lower)) {
      pushUnique(glyph);
    }
  }

  for (const [key, glyph] of Object.entries(SIGN_GLYPHS)) {
    if (new RegExp(`\\b${key}\\b`, "i").test(lower)) {
      pushUnique(glyph);
    }
  }

  for (const [key, glyph] of Object.entries(ELEMENT_GLYPHS)) {
    if (new RegExp(`\\b${key}\\b`, "i").test(lower)) {
      pushUnique(glyph);
    }
  }

  return glyphs;
}

export function formatItemsWithBullet(items = [], bullet = "•") {
  if (!Array.isArray(items)) return "";
  return items.map((item) => `${bullet} ${item}`).join("  ");
}
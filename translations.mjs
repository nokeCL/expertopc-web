import { release061Copy } from './gridmate-beta-061.mjs';
import { playerRelease071 } from './gridmate-beta-071.mjs';
import { release080Copy } from './gridmate-beta-080.mjs';
import {gridmateStory} from './gridmate-story.mjs';
import {donationCopy} from './donation-copy.mjs';
import {release010Copy} from './gridmate-release-010.mjs';
import {release011Copy} from './gridmate-release-011.mjs';
import { studioCopy } from './studio-copy.mjs';
import { labels } from './labels.mjs';

export const languages = [
  { code: "en", dir: "ltr" }, { code: "es", dir: "ltr" },
  { code: "pt", dir: "ltr" }, { code: "fr", dir: "ltr" },
  { code: "de", dir: "ltr" }, { code: "it", dir: "ltr" },
  { code: "hr", dir: "ltr" }, { code: "pl", dir: "ltr" },
  { code: "cs", dir: "ltr" }, { code: "nl", dir: "ltr" },
  { code: "tr", dir: "ltr" }, { code: "ru", dir: "ltr" },
  { code: "uk", dir: "ltr" }, { code: "ar", dir: "rtl" },
  { code: "hi", dir: "ltr" }, { code: "zh", dir: "ltr" },
  { code: "ja", dir: "ltr" }, { code: "ko", dir: "ltr" },
];

const supportedCodes = new Set(languages.map(({ code }) => code));
const storageKey = "nokegames.language";
const projectLinks = {
  en: "Discover GridMate Chess", es: "Conocer GridMate Chess", pt: "Conhecer GridMate Chess",
  fr: "Découvrir GridMate Chess", de: "GridMate Chess entdecken", it: "Scopri GridMate Chess",
  hr: "Upoznaj GridMate Chess", pl: "Poznaj GridMate Chess", cs: "Poznat GridMate Chess",
  nl: "Ontdek GridMate Chess", tr: "GridMate Chess’i keşfet", ru: "Открыть GridMate Chess",
  uk: "Відкрити GridMate Chess", ar: "اكتشف GridMate Chess", hi: "GridMate Chess देखें",
  zh: "了解 GridMate Chess", ja: "GridMate Chessを見る", ko: "GridMate Chess 알아보기",
};
const archiveDescriptions = {
  en: "Past GridMate Chess announcements. Some promotions and giveaways may have ended.",
  es: "Anuncios anteriores de GridMate Chess. Algunas promociones y regalos pueden haber terminado.",
  pt: "Anúncios anteriores do GridMate Chess. Algumas promoções e brindes podem ter expirado.",
  fr: "Anciens communiqués de GridMate Chess. Certaines promotions et certains cadeaux peuvent avoir expiré.",
  de: "Frühere Meldungen zu GridMate Chess. Einige Aktionen und Geschenke sind möglicherweise nicht mehr verfügbar.",
  it: "Annunci passati di GridMate Chess. Alcune promozioni e alcuni regali potrebbero non essere più disponibili.",
  hr: "Ranije objave o igri GridMate Chess. Neke ponude i darovi možda više nisu dostupni.",
  pl: "Wcześniejsze ogłoszenia GridMate Chess. Niektóre promocje i prezenty mogą już być niedostępne.",
  cs: "Dřívější oznámení GridMate Chess. Některé akce a dárky už nemusí být dostupné.",
  nl: "Eerdere berichten over GridMate Chess. Sommige acties en cadeaus zijn mogelijk niet meer beschikbaar.",
  tr: "GridMate Chess’in önceki duyuruları. Bazı kampanya ve hediyelerin süresi dolmuş olabilir.",
  ru: "Прошлые объявления GridMate Chess. Некоторые акции могли завершиться, а подарки стать недоступными.",
  uk: "Попередні оголошення GridMate Chess. Деякі акції та подарунки можуть бути вже недоступні.",
  ar: "إعلانات GridMate Chess السابقة. قد تكون بعض العروض والهدايا قد انتهت.",
  hi: "GridMate Chess की पिछली घोषणाएँ। कुछ ऑफ़र और उपहार अब उपलब्ध नहीं हो सकते हैं।",
  zh: "GridMate Chess 往期公告。部分优惠和礼品活动可能已结束。",
  ja: "GridMate Chessの過去のお知らせです。キャンペーンやプレゼントの配布は終了している場合があります。",
  ko: "GridMate Chess의 지난 소식입니다. 일부 행사와 선물 지급은 종료되었을 수 있습니다.",
};

function section(prefix, copy) {
  return Object.fromEntries(Object.entries(copy).map(([key, value]) =>
    [prefix + key[0].toUpperCase() + key.slice(1), value]
  ));
}

export const translations = Object.fromEntries(languages.map(({ code }) => {
  const { archive, games, updates, contactHeading } = studioCopy[code];
  const { brandHomeAria, navAria, languageAria } = labels[code];
  return [code, {
    archive, games, updates, navContact: contactHeading, brandHomeAria, navAria, languageAria,
    projectLink: projectLinks[code],
    metaTitle: `${archive} | GridMate Chess · Noke Games`,
    metaDescription: archiveDescriptions[code],
    ...section('release', release061Copy[code]),
    ...section('release071', playerRelease071[code]),
    ...section('release080', release080Copy[code]),
    ...section('release010', release010Copy[code]),
    ...section('release011', release011Copy[code]),
    ...section('story', gridmateStory[code]),
    ...section('donation', donationCopy[code]),
  }];
}));

export function applyLanguage(code, { persist = true } = {}) {
  const language = supportedCodes.has(code) ? code : "en";
  const copy = translations[language];
  const direction = languages.find(({ code: itemCode }) => itemCode === language)?.dir ?? "ltr";

  document.documentElement.lang = language;
  document.documentElement.dir = direction;
  document.title = copy.metaTitle;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (copy[key]) element.textContent = copy[key];
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    if (copy[key]) element.setAttribute("aria-label", copy[key]);
  });

  document.querySelectorAll('[data-i18n-alt]').forEach(element => {
    const value = copy[element.dataset.i18nAlt];
    if (value) element.setAttribute('alt', value);
  });

  const dateFormatter = new Intl.DateTimeFormat(language, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  document.querySelectorAll("time[data-i18n-date]").forEach((element) => {
    const value = element.getAttribute("datetime");
    if (value) element.textContent = dateFormatter.format(new Date(`${value}T00:00:00Z`));
  });

  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = copy.metaDescription;

  // Keep the selected language on the way back even when storage is blocked.
  for (const link of document.querySelectorAll('[data-home]')) {
    const target = new URL(link.getAttribute('href'), 'https://nokegames.vercel.app');
    target.searchParams.set('lang', language);
    link.setAttribute('href', target.pathname + target.search + target.hash);
  }

  const selector = document.querySelector("#language-select");
  if (selector) selector.value = language;
  if (persist) {
    try { window.localStorage.setItem(storageKey, language); }
    catch { /* The current page still uses the selected language. */ }
  }
}

if (typeof document !== "undefined") {
  let saved;
  try { saved = window.localStorage.getItem(storageKey); }
  catch { /* Use the URL or browser language instead. */ }
  const browserLanguage = window.navigator.language?.split("-")[0];
  const requested = new URLSearchParams(window.location.search).get('lang')?.split('-')[0];
  const initialLanguage = supportedCodes.has(requested) ? requested : supportedCodes.has(saved)
    ? saved
    : supportedCodes.has(browserLanguage)
      ? browserLanguage
      : "en";

  applyLanguage(initialLanguage, { persist: false });
  document.querySelector("#language-select")?.addEventListener("change", (event) => {
    applyLanguage(event.target.value);
  });
}

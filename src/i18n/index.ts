import { ref } from 'vue';

export type Locale = 'zh' | 'en';

const zh = {
  'app.title': '節慶輕遊 Pocket Fest',
  'app.description': '節慶小遊戲合輯，滑一滑挑一款，打開瀏覽器就能玩',
  'home.titleLabel': '節慶輕遊',
  'home.subtitle': 'Pocket Fest',
  'home.tagline': '左右滑動，挑一款節慶小遊戲',
  'home.play': '開始玩',
  'home.soon': '敬請期待',
  'home.prev': '上一款',
  'home.next': '下一款',
  'home.goto': '第 {n} 款',
  'home.list': '遊戲列表',
  'home.switchLang': 'EN',
  'notFound.message': '找不到這一頁，遊戲跑去過節了…',
  'notFound.home': '回首頁',
};

export type MessageKey = keyof typeof zh;

const en: Record<MessageKey, string> = {
  'app.title': 'Pocket Fest',
  'app.description': 'Bite-sized holiday games. Swipe, pick one, and play right in your browser.',
  'home.titleLabel': 'Pocket Fest',
  'home.subtitle': 'Holiday Mini Games',
  'home.tagline': 'Swipe to pick a holiday game',
  'home.play': 'PLAY',
  'home.soon': 'Coming Soon',
  'home.prev': 'Previous game',
  'home.next': 'Next game',
  'home.goto': 'Game {n}',
  'home.list': 'Games',
  'home.switchLang': '中文',
  'notFound.message': 'Page not found. The games are off celebrating…',
  'notFound.home': 'Home',
};

const MESSAGES: Record<Locale, Record<MessageKey, string>> = { zh, en };

export const locale = ref<Locale>('zh');

export function localeFromPath(path: string): Locale {
  return /^\/en(\/|$)/.test(path) ? 'en' : 'zh';
}

export function setLocale(next: Locale) {
  locale.value = next;
  document.documentElement.lang = next === 'en' ? 'en' : 'zh-Hant-TW';
  document.title = MESSAGES[next]['app.title'];
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', MESSAGES[next]['app.description']);
}

export function t(key: MessageKey, vars: Record<string, string | number> = {}) {
  return MESSAGES[locale.value][key].replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''));
}

export function homePath() {
  return locale.value === 'en' ? '/en/' : '/';
}

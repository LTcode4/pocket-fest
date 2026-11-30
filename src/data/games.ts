import type { Locale } from 'src/i18n';

export type DotTone = 'white' | 'green' | 'red' | 'gold' | 'orange' | 'hole';

export interface DotPart {
  d: string;
  tone: DotTone;
  rule?: 'nonzero' | 'evenodd';
}

type Text = Record<Locale, string>;

export interface GameEntry {
  id: string;
  festival: Text;
  date: string;
  title: Text;
  desc: Text;
  tags: Record<Locale, string[]>;
  url?: string;
  accent: string;
  art: DotPart[];
}

function ellipse(cx: number, cy: number, rx: number, ry: number) {
  return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
}

function star(cx: number, cy: number, outer: number, inner: number) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    return `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  });
  return `M${pts.join('L')}Z`;
}

const GIFT: DotPart[] = [
  { d: 'M20 46H80V88H20Z', tone: 'red' },
  { d: 'M14 32H86V48H14Z', tone: 'red' },
  { d: 'M44 32H56V88H44Z', tone: 'green' },
  { d: 'M50 31C40 8 14 12 24 26C29 33 43 33 50 31Z', tone: 'white' },
  { d: 'M50 31C60 8 86 12 76 26C71 33 57 33 50 31Z', tone: 'white' },
  { d: ellipse(50, 30, 6, 5), tone: 'gold' },
];

const PUMPKIN: DotPart[] = [
  { d: ellipse(33, 60, 22, 27), tone: 'orange' },
  { d: ellipse(67, 60, 22, 27), tone: 'orange' },
  { d: ellipse(50, 60, 20, 30), tone: 'orange' },
  { d: 'M46 18C48 22 48 28 46 32H55C55 26 56 20 60 16Z', tone: 'green' },
  { d: 'M30 56H44L37 44Z', tone: 'gold' },
  { d: 'M56 56H70L63 44Z', tone: 'gold' },
  { d: 'M28 66H72L66 78L58 73L50 80L42 73L34 78Z', tone: 'gold' },
];

const SOON: DotPart[] = [
  { d: star(50, 52, 40, 17), tone: 'gold' },
  { d: ellipse(50, 52, 8, 8), tone: 'white' },
];

export const GAMES: GameEntry[] = [
  {
    id: 'sleigh-rush',
    festival: { zh: '聖誕節', en: 'Christmas' },
    date: '12 / 25',
    title: { zh: '雪橇快遞', en: 'Sleigh Rush' },
    desc: {
      zh: '平安夜駕著雪橇出發，一戶一戶送禮去',
      en: 'Ride the sleigh on Christmas Eve and deliver gifts house by house',
    },
    tags: { zh: ['3D', '手機直式', '免安裝'], en: ['3D', 'Portrait', 'No install'] },
    url: 'https://sleigh-rush.web-interactive.org/',
    accent: 'var(--c-red)',
    art: GIFT,
  },
  {
    id: 'step-by-scream',
    festival: { zh: '萬聖節', en: 'Halloween' },
    date: '10 / 31',
    title: { zh: '步步驚魂', en: 'Step by Scream' },
    desc: {
      zh: '提著燈爬上萬聖節的螺旋無限樓梯',
      en: 'Carry your lantern up the endless Halloween spiral staircase',
    },
    tags: { zh: ['3D', '手機直式', '免安裝'], en: ['3D', 'Portrait', 'No install'] },
    url: 'https://step-by-scream.web-interactive.org/',
    accent: 'var(--c-orange)',
    art: PUMPKIN,
  },
  {
    id: 'coming-soon',
    festival: { zh: '下一個節日', en: 'Next Holiday' },
    date: '? / ?',
    title: { zh: '製作中…', en: 'In the Works…' },
    desc: {
      zh: '新的節慶小遊戲正在準備中，下次過節見',
      en: 'A new holiday game is on its way. See you next holiday!',
    },
    tags: { zh: [], en: [] },
    accent: 'var(--c-green)',
    art: SOON,
  },
];

export function gameUrl(game: GameEntry, lang: Locale) {
  if (!game.url) return undefined;
  return lang === 'en' ? `${game.url}en/` : game.url;
}

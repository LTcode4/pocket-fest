import type { Locale } from 'src/i18n';

export type DotTone = 'white' | 'green' | 'red' | 'gold' | 'orange' | 'hole';

export interface DotPart {
  d: string;
  tone: DotTone;
  rule?: 'nonzero' | 'evenodd';
}

type Text = Record<Locale, string>;

export type Theme = 'xmas' | 'halloween';

export interface GameEntry {
  id: string;
  theme: Theme;
  festival: Text;
  title: Text;
  desc: Text;
  url: string;
  accent: string;
  art: DotPart[];
}

export function ellipse(cx: number, cy: number, rx: number, ry: number) {
  return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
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

export const GAMES: GameEntry[] = [
  {
    id: 'sleigh-rush',
    theme: 'xmas',
    festival: { zh: '聖誕節', en: 'Christmas' },
    title: { zh: '雪橇快遞', en: 'Sleigh Rush' },
    desc: {
      zh: '平安夜駕著雪橇出發，一戶一戶送禮去',
      en: 'Ride the sleigh on Christmas Eve and deliver gifts house by house',
    },
    url: 'https://sleigh-rush.web-interactive.org/',
    accent: 'var(--c-red)',
    art: GIFT,
  },
  {
    id: 'step-by-scream',
    theme: 'halloween',
    festival: { zh: '萬聖節', en: 'Halloween' },
    title: { zh: '步步驚魂', en: 'Step by Scream' },
    desc: {
      zh: '提著燈爬上萬聖節的螺旋無限樓梯',
      en: 'Carry your lantern up the endless Halloween spiral staircase',
    },
    url: 'https://step-by-scream.web-interactive.org/',
    accent: 'var(--c-orange)',
    art: PUMPKIN,
  },
];

export function gameUrl(game: GameEntry, lang: Locale) {
  return lang === 'en' ? `${game.url}en/` : game.url;
}

function arm(cx: number, cy: number, len: number, w: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const px = -uy * w;
  const py = ux * w;
  const pts = [
    [cx + px, cy + py],
    [cx + ux * len + px, cy + uy * len + py],
    [cx + ux * len - px, cy + uy * len - py],
    [cx - px, cy - py],
  ];
  return `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
}

export const SNOWFLAKE: DotPart[] = [0, 60, 120, 180, 240, 300].flatMap((deg) => [
  { d: arm(50, 50, 46, 4, deg), tone: 'white' as const },
  {
    d: arm(
      50 + Math.cos((deg * Math.PI) / 180) * 28,
      50 + Math.sin((deg * Math.PI) / 180) * 28,
      14,
      3.5,
      deg + 45,
    ),
    tone: 'white' as const,
  },
  {
    d: arm(
      50 + Math.cos((deg * Math.PI) / 180) * 28,
      50 + Math.sin((deg * Math.PI) / 180) * 28,
      14,
      3.5,
      deg - 45,
    ),
    tone: 'white' as const,
  },
]);

export const BAT: DotPart[] = [
  {
    d: 'M50 42C46 36 42 36 40 42C32 30 16 30 2 40C12 44 16 50 18 60C24 52 30 52 34 58C38 52 44 52 50 62C56 52 62 52 66 58C70 52 76 52 82 60C84 50 88 44 98 40C84 30 68 30 60 42C58 36 54 36 50 42Z',
    tone: 'white',
  },
  { d: 'M41 42L43 30L47 38ZM59 42L57 30L53 38Z', tone: 'white' },
  { d: `${ellipse(45, 46, 2.5, 2.5)}${ellipse(55, 46, 2.5, 2.5)}`, tone: 'orange' },
];

export const SPIDER: DotPart[] = [
  ...[-1, 1].flatMap((side) =>
    [-40, -10, 20, 50].map((deg) => ({
      d: arm(50, 52, 40, 3, side > 0 ? deg : 180 - deg),
      tone: 'white' as const,
    })),
  ),
  { d: ellipse(50, 56, 18, 20), tone: 'white' },
  { d: ellipse(50, 36, 11, 10), tone: 'white' },
  { d: `${ellipse(45, 36, 3, 3)}${ellipse(55, 36, 3, 3)}`, tone: 'red' },
];

export const STAR: DotPart[] = [
  {
    d: 'M50 4L61 38L97 38L68 59L79 94L50 72L21 94L32 59L3 38L39 38Z',
    tone: 'gold',
  },
];

export const TREE: DotPart[] = [
  { d: 'M44 82H56V98H44Z', tone: 'red' },
  { d: 'M50 44L88 86H12Z', tone: 'green' },
  { d: 'M50 28L80 64H20Z', tone: 'green' },
  { d: 'M50 14L72 44H28Z', tone: 'green' },
  { d: 'M30 60Q50 70 74 56L76 60Q50 76 28 64Z', tone: 'gold' },
  { d: 'M24 80Q52 90 82 74L84 78Q52 96 22 84Z', tone: 'gold' },
  {
    d: [
      [40, 38],
      [60, 50],
      [36, 70],
      [62, 74],
      [50, 60],
    ]
      .map(([x, y]) => ellipse(x, y, 4, 4))
      .join(''),
    tone: 'red',
  },
  {
    d: `${ellipse(56, 36, 3.5, 3.5)}${ellipse(44, 54, 3.5, 3.5)}${ellipse(72, 80, 3.5, 3.5)}`,
    tone: 'white',
  },
  { d: 'M50 0L54 9L63 9L56 15L59 24L50 18L41 24L44 15L37 9L46 9Z', tone: 'gold' },
];

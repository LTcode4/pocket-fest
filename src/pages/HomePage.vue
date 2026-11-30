<template>
  <q-page class="relative h-full overflow-hidden bg-black text-white">
    <FestBackdrop :theme="theme" />

    <div class="relative flex h-full flex-col items-center pb-[4%] pt-[7%]">
      <header class="flex flex-col items-center px-6">
        <div class="title-box flex items-center justify-center">
          <transition name="title-swap" mode="out-in">
            <component
              :is="theme === 'xmas' ? XmasTitle : HalloweenTitle"
              :key="`${theme}-${locale}`"
              :text="TITLES[locale]"
              :latin="locale === 'en'" />
          </transition>
        </div>
        <p class="subtitle font-xmas anim-jelly mt-2" :style="{ color: GAMES[active].accent }">
          {{ t('home.subtitle') }}
        </p>
      </header>

      <section
        class="deck relative mt-[1%] min-h-0 w-full flex-1"
        aria-roledescription="carousel"
        :aria-label="t('home.list')">
        <div
          ref="trackRef"
          class="track"
          @scroll.passive="queueUpdate"
          @wheel.passive="onWheel"
          @pointerdown="onPointerDown"
          @click.capture="onClickCapture">
          <div class="spacer" aria-hidden="true" />
          <article
            v-for="(game, i) in GAMES"
            :key="game.id"
            class="card-slot"
            :aria-label="`${i + 1} / ${GAMES.length}`"
            aria-roledescription="slide">
            <div
              class="card relative flex w-full flex-col items-center"
              :style="{ '--accent': game.accent }">
              <div class="card-dots dither-dots pointer-events-none absolute inset-0" />
              <CardDeco :theme="game.theme" />
              <div class="emblem anim-float relative" :style="{ animationDelay: `${-i * 0.7}s` }">
                <DotShape v-if="seen.has(i)" :parts="game.art" :step="3.4" />
              </div>
              <span class="chip font-xmas relative">{{ game.festival[locale] }}</span>
              <h2 class="card-title relative font-black">{{ game.title[locale] }}</h2>
              <p class="card-desc relative mt-1 text-body text-white/60">{{ game.desc[locale] }}</p>
              <div class="flex-1" />
              <a
                :href="gameUrl(game, locale)"
                class="play-btn chubby-btn relative w-full py-2 text-title font-black text-white"
                :class="locale === 'en' ? 'tracking-[0.2em]' : 'tracking-[0.3em]'"
                :tabindex="i === active ? 0 : -1">
                {{ t('home.play') }}
              </a>
            </div>
          </article>
          <div class="spacer" aria-hidden="true" />
        </div>

        <button
          class="arrow arrow-left"
          :disabled="active === 0"
          :aria-label="t('home.prev')"
          @click="goTo(active - 1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5L8 12L15 19" /></svg>
        </button>
        <button
          class="arrow arrow-right"
          :disabled="active === GAMES.length - 1"
          :aria-label="t('home.next')"
          @click="goTo(active + 1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5L16 12L9 19" /></svg>
        </button>
      </section>

      <div class="mt-4 flex items-center gap-2">
        <button
          v-for="(game, i) in GAMES"
          :key="game.id"
          class="pager"
          :class="{ 'is-active': i === active }"
          :style="{ '--accent': game.accent }"
          :aria-label="t('home.goto', { n: i + 1 })"
          :aria-current="i === active"
          @click="goTo(i)" />
      </div>

      <router-link
        :to="switchTo"
        replace
        class="mt-3 text-body font-bold text-white/60 underline underline-offset-4">
        {{ t('home.switchLang') }}
      </router-link>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import DotShape from 'components/DotShape.vue';
import CardDeco from 'components/CardDeco.vue';
import FestBackdrop from 'components/FestBackdrop.vue';
import HalloweenTitle from 'components/titles/HalloweenTitle.vue';
import XmasTitle from 'components/titles/XmasTitle.vue';
import { GAMES, gameUrl } from 'src/data/games';
import { locale, t } from 'src/i18n';
import type { Locale } from 'src/i18n';

const TITLES: Record<Locale, string> = { zh: '節慶輕遊', en: 'POCKET FEST' };

const router = useRouter();
const switchTo = computed(() => ({
  name: 'HomePage',
  params: { lang: locale.value === 'en' ? '' : 'en' },
  query: router.currentRoute.value.query,
}));

const trackRef = ref<HTMLElement>();
const active = ref(0);
const seen = reactive(new Set<number>([0]));
const theme = computed(() => GAMES[active.value].theme);

function slots() {
  return Array.from(trackRef.value?.querySelectorAll<HTMLElement>('.card-slot') ?? []);
}

let raf = 0;
function update() {
  raf = 0;
  const track = trackRef.value;
  if (!track) return;
  const center = track.scrollLeft + track.clientWidth / 2;
  let best = 0;
  let bestDist = Infinity;
  slots().forEach((slot, i) => {
    const mid = slot.offsetLeft + slot.offsetWidth / 2;
    const d = (mid - center) / slot.offsetWidth;
    const a = Math.min(1, Math.abs(d));
    const card = slot.firstElementChild as HTMLElement;
    card.style.transform = `translateY(${(a * 6).toFixed(2)}%) scale(${(1 - a * 0.12).toFixed(3)}) rotate(${(d * 4).toFixed(2)}deg)`;
    card.style.opacity = (1 - a * 0.45).toFixed(2);
    if (a < 0.9) seen.add(i);
    if (Math.abs(d) < bestDist) {
      bestDist = Math.abs(d);
      best = i;
    }
  });
  active.value = best;
}
function queueUpdate() {
  if (!raf) raf = requestAnimationFrame(update);
}

function goTo(i: number, smooth = true) {
  const track = trackRef.value;
  const slot = slots()[Math.max(0, Math.min(GAMES.length - 1, i))];
  if (!track || !slot) return;
  track.scrollTo({
    left: slot.offsetLeft - (track.clientWidth - slot.offsetWidth) / 2,
    behavior: smooth ? 'smooth' : 'auto',
  });
}

let wheelAcc = 0;
let wheelLock = 0;
function onWheel(e: WheelEvent) {
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  const now = performance.now();
  if (now < wheelLock) return;
  wheelAcc += e.deltaY;
  if (Math.abs(wheelAcc) > 40) {
    goTo(active.value + Math.sign(wheelAcc));
    wheelAcc = 0;
    wheelLock = now + 450;
  }
}

let drag: { x: number; left: number; id: number; from: number } | null = null;
let dragged = false;
function onPointerMove(e: PointerEvent) {
  const track = trackRef.value;
  if (!drag || !track || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 5) dragged = true;
  track.scrollLeft = drag.left - dx;
}
function onPointerUp(e: PointerEvent) {
  const track = trackRef.value;
  if (!drag || !track || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x;
  const { from } = drag;
  drag = null;
  window.removeEventListener('pointermove', onPointerMove);
  window.removeEventListener('pointerup', onPointerUp);
  window.removeEventListener('pointercancel', onPointerUp);
  const flick = Math.abs(dx) > track.clientWidth * 0.12 && active.value === from;
  track.classList.remove('is-dragging');
  goTo(flick ? from - Math.sign(dx) : active.value);
}
function onPointerDown(e: PointerEvent) {
  const track = trackRef.value;
  if (e.pointerType !== 'mouse' || e.button !== 0 || !track) return;
  e.preventDefault();
  drag = { x: e.clientX, left: track.scrollLeft, id: e.pointerId, from: active.value };
  dragged = false;
  track.classList.add('is-dragging');
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
}
function onClickCapture(e: MouseEvent) {
  if (!dragged) return;
  dragged = false;
  e.preventDefault();
  e.stopPropagation();
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft') goTo(active.value - 1);
  if (e.key === 'ArrowRight') goTo(active.value + 1);
}

let resizeObserver: ResizeObserver | null = null;
onMounted(() => {
  update();
  window.addEventListener('keydown', onKey);
  if (trackRef.value) {
    resizeObserver = new ResizeObserver(() => {
      goTo(active.value, false);
      queueUpdate();
    });
    resizeObserver.observe(trackRef.value);
  }
});
onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  resizeObserver?.disconnect();
  window.removeEventListener('keydown', onKey);
  window.removeEventListener('pointermove', onPointerMove);
  window.removeEventListener('pointerup', onPointerUp);
  window.removeEventListener('pointercancel', onPointerUp);
});
</script>

<style scoped>
.title-box {
  height: 4.5rem;
}
.title-swap-enter-active,
.title-swap-leave-active {
  transition:
    opacity 0.25s,
    transform 0.25s;
}
.title-swap-enter-from,
.title-swap-leave-to {
  opacity: 0;
  transform: scale(0.85);
}
.subtitle {
  font-size: var(--fs-title);
  letter-spacing: 0.04em;
  text-shadow:
    0 3px 0 var(--c-black),
    0 0 14px rgba(255, 211, 107, 0.5);
}

.deck {
  --slot: 64%;
  --gap: 4%;
}
@supports (container-type: size) {
  .deck {
    container-type: size;
    --slot: min(64cqw, calc((100cqh - 6rem) * 2 / 3));
    --gap: 4cqw;
  }
}
.track {
  position: relative;
  display: flex;
  height: 100%;
  gap: var(--gap);
  padding: 3.4rem 0 2.6rem;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  touch-action: pan-x;
  cursor: grab;
  -webkit-overflow-scrolling: touch;
}
.track::-webkit-scrollbar {
  display: none;
}
.track.is-dragging {
  scroll-snap-type: none;
  cursor: grabbing;
}
.spacer {
  flex: 0 0 calc((100% - var(--slot)) / 2 - var(--gap));
}
.card-slot {
  display: flex;
  align-items: center;
  flex: 0 0 var(--slot);
  scroll-snap-align: center;
  scroll-snap-stop: always;
}
.card {
  aspect-ratio: 2 / 3;
  padding: 0 1rem 1.1rem;
  border: 3px dotted var(--accent);
  border-radius: 1.6rem;
  background:
    radial-gradient(ellipse at 50% 30%, rgba(255, 255, 255, 0.07), transparent 70%), var(--c-black);
  box-shadow:
    0 0 0 3px var(--c-black),
    0 0 26px -6px var(--accent);
  transform-origin: 50% 100%;
  will-change: transform, opacity;
  animation: anim-rise 0.6s 0.4s cubic-bezier(0.3, 1.6, 0.5, 1) both;
}
.card-dots {
  border-radius: inherit;
  opacity: 0.25;
  mask-image: radial-gradient(ellipse at 50% 100%, black 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 50% 100%, black 0%, transparent 70%);
}
.chip {
  padding: 0.1rem 0.7rem;
  border-radius: 999px;
  background: var(--accent);
  color: var(--c-white);
  font-size: var(--fs-body);
  box-shadow: 0 2px 0 var(--c-black-60);
}
.emblem {
  width: 68%;
  aspect-ratio: 1;
  margin: -34% 0 0.4rem;
  filter: drop-shadow(0 0 14px var(--accent));
}
.card-title {
  font-size: 1.5rem;
  line-height: 1.2;
  color: var(--c-white);
  text-shadow:
    0 3px 0 var(--c-black),
    0 0 12px var(--accent);
}
.card-desc {
  min-height: 3em;
  line-height: 1.5;
}
.play-btn {
  display: block;
  background: var(--accent);
  text-decoration: none;
}

.arrow {
  position: absolute;
  top: calc(50% + 0.4rem);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  width: 2.2rem;
  height: 2.2rem;
  margin-top: -1.1rem;
  border: 2px dotted var(--c-white-60);
  border-radius: 50%;
  background: var(--c-black-60);
  color: var(--c-white);
  cursor: pointer;
  transition: opacity 0.2s;
}
.arrow svg {
  width: 55%;
  height: 55%;
  fill: none;
  stroke: currentColor;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.arrow:disabled {
  opacity: 0;
  pointer-events: none;
}
.arrow-left {
  left: 0.35rem;
}
.arrow-right {
  right: 0.35rem;
}
@media (hover: none) and (pointer: coarse) {
  .arrow {
    display: none;
  }
}

.pager {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 999px;
  background: var(--c-white-20);
  cursor: pointer;
  transition:
    width 0.3s cubic-bezier(0.3, 1.6, 0.5, 1),
    background 0.3s;
}
.pager.is-active {
  width: 1.6rem;
  background: var(--accent);
}
</style>

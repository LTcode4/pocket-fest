<template>
  <div class="deco pointer-events-none absolute inset-0" aria-hidden="true">
    <template v-if="theme === 'xmas'">
      <div class="snow-cap absolute" />
      <svg class="lights absolute" viewBox="0 0 120 30" preserveAspectRatio="none">
        <path class="wire" d="M0 4Q30 30 60 12T120 6" />
        <circle
          v-for="(b, i) in BULBS"
          :key="i"
          class="bulb"
          :cx="b.x"
          :cy="b.y"
          r="2.6"
          :fill="b.c"
          :style="{ animationDelay: `${i * 0.23}s` }" />
      </svg>
      <div class="flake absolute">
        <DotShape :parts="SNOWFLAKE" :step="5" />
      </div>
      <div class="star absolute">
        <DotShape :parts="STAR" :step="6" />
      </div>
    </template>

    <template v-else>
      <svg class="web absolute" viewBox="0 0 100 100">
        <path v-for="(d, i) in WEB" :key="i" class="web-line" :d="d" />
      </svg>
      <div class="spider-wrap absolute flex flex-col items-center">
        <span class="thread" />
        <div class="spider">
          <DotShape :parts="SPIDER" :step="6" />
        </div>
      </div>
      <div class="card-bat absolute">
        <div class="card-flap">
          <DotShape :parts="BAT" :step="5" />
        </div>
      </div>
      <div
        v-for="(d, i) in DRIPS"
        :key="i"
        class="slime absolute"
        :style="{ left: d.x, '--h': d.h, '--delay': `${d.delay}s` }" />
    </template>
  </div>
</template>

<script setup lang="ts">
import DotShape from 'components/DotShape.vue';
import { BAT, SNOWFLAKE, SPIDER, STAR } from 'src/data/games';
import type { Theme } from 'src/data/games';

defineProps<{ theme: Theme }>();

const COLORS = ['var(--c-red)', 'var(--c-gold)', 'var(--c-green)', 'var(--c-white)'];
const BULBS = Array.from({ length: 9 }, (_, i) => {
  const x = 6 + i * 13.5;
  const y = x < 60 ? 4 + 26 * (x / 60) * (1 - x / 60) * 1.5 : 12 - 6 * ((x - 60) / 60) ** 0.7;
  return { x, y: y + 3, c: COLORS[i % COLORS.length] };
});

const WEB = [
  'M0 0L100 100',
  'M0 0L100 48',
  'M0 0L48 100',
  'M0 0L100 10',
  'M0 0L10 100',
  ...[24, 46, 68, 90].map((r) => `M${r} 0Q${r * 0.62} ${r * 0.62} 0 ${r}`),
];

const DRIPS = [
  { x: '18%', h: '1.6rem', delay: 0 },
  { x: '42%', h: '2.4rem', delay: 1.2 },
  { x: '71%', h: '1.2rem', delay: 0.6 },
  { x: '86%', h: '2rem', delay: 1.9 },
];
</script>

<style scoped>
.snow-cap {
  top: -1.1rem;
  left: -6%;
  width: 112%;
  height: 1.9rem;
  background: radial-gradient(circle, var(--c-white) 1.3px, transparent 1.7px) 0 0 / 4px 4px;
  filter: drop-shadow(0 0 6px var(--c-white-60));
  -webkit-mask-image:
    radial-gradient(ellipse 10% 60% at 10% 100%, #000 96%, transparent 100%),
    radial-gradient(ellipse 10% 90% at 23% 100%, #000 96%, transparent 100%),
    radial-gradient(ellipse 10% 78% at 36% 100%, #000 96%, transparent 100%),
    radial-gradient(ellipse 10% 100% at 50% 100%, #000 96%, transparent 100%),
    radial-gradient(ellipse 10% 82% at 64% 100%, #000 96%, transparent 100%),
    radial-gradient(ellipse 10% 92% at 77% 100%, #000 96%, transparent 100%),
    radial-gradient(ellipse 10% 62% at 90% 100%, #000 96%, transparent 100%);
  mask-image:
    radial-gradient(ellipse 10% 60% at 10% 100%, #000 96%, transparent 100%),
    radial-gradient(ellipse 10% 90% at 23% 100%, #000 96%, transparent 100%),
    radial-gradient(ellipse 10% 78% at 36% 100%, #000 96%, transparent 100%),
    radial-gradient(ellipse 10% 100% at 50% 100%, #000 96%, transparent 100%),
    radial-gradient(ellipse 10% 82% at 64% 100%, #000 96%, transparent 100%),
    radial-gradient(ellipse 10% 92% at 77% 100%, #000 96%, transparent 100%),
    radial-gradient(ellipse 10% 62% at 90% 100%, #000 96%, transparent 100%);
}
.lights {
  top: 4%;
  left: -10%;
  width: 120%;
  height: 9%;
  overflow: visible;
}
.wire {
  fill: none;
  stroke: var(--c-white-60);
  stroke-width: 0.8;
  stroke-dasharray: 0.1 2.2;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
.bulb {
  animation: twinkle 1.6s ease-in-out infinite alternate;
  filter: drop-shadow(0 0 2px currentColor);
}
@keyframes twinkle {
  from {
    opacity: 0.35;
  }
}
.flake {
  right: -16%;
  bottom: 22%;
  width: 34%;
  aspect-ratio: 1;
  opacity: 0.85;
  animation: spin 14s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.star {
  left: -12%;
  top: 40%;
  width: 20%;
  aspect-ratio: 1;
  filter: drop-shadow(0 0 8px var(--c-gold));
  animation: anim-wiggle 2.8s ease-in-out infinite;
}

.web {
  top: -5%;
  left: -8%;
  width: 52%;
  aspect-ratio: 1;
  overflow: visible;
  opacity: 0.7;
}
.web-line {
  fill: none;
  stroke: var(--c-white);
  stroke-width: 1.4;
  stroke-dasharray: 0.1 3.4;
  stroke-linecap: round;
}
.spider-wrap {
  top: -14%;
  right: 10%;
  width: 16%;
  transform-origin: top center;
  animation: spider-bob 3.4s ease-in-out infinite;
}
.thread {
  width: 0;
  height: 3.2rem;
  border-left: 2px dotted var(--c-white-60);
}
.spider {
  width: 100%;
  aspect-ratio: 1;
  margin-top: -12%;
}
@keyframes spider-bob {
  0%,
  100% {
    transform: translateY(0) rotate(-4deg);
  }
  50% {
    transform: translateY(1.2rem) rotate(4deg);
  }
}
.card-bat {
  right: -18%;
  top: 46%;
  width: 30%;
  aspect-ratio: 1;
  animation: hover 2.6s ease-in-out infinite;
}
.card-flap {
  width: 100%;
  height: 100%;
  animation: card-flap 0.3s ease-in-out infinite alternate;
}
@keyframes card-flap {
  to {
    transform: scaleY(0.5);
  }
}
@keyframes hover {
  50% {
    transform: translate(-12%, -18%) rotate(-8deg);
  }
}
.slime {
  bottom: 0;
  width: 0.55rem;
  height: var(--h);
  margin-bottom: calc(var(--h) * -1 + 0.3rem);
  border-radius: 0 0 999px 999px;
  background: radial-gradient(circle, var(--c-orange) 0.9px, transparent 1.3px) 0 0 / 3px 3px;
  transform-origin: top center;
  animation: ooze 3.2s var(--delay) ease-in-out infinite;
}
.slime::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -0.25rem;
  width: 0.7rem;
  height: 0.7rem;
  margin-left: -0.35rem;
  border-radius: 50%;
  background: radial-gradient(circle, var(--c-orange) 1px, transparent 1.4px) 0 0 / 3px 3px;
}
@keyframes ooze {
  0%,
  100% {
    transform: scaleY(0.55);
  }
  60% {
    transform: scaleY(1);
  }
}
</style>

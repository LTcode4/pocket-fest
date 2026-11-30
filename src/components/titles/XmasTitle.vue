<template>
  <h1 class="xmas-title flex items-center leading-none" :class="{ latin }" :aria-label="text">
    <svg class="absolute h-0 w-0" aria-hidden="true">
      <filter
        v-for="g in chars"
        :id="`xmas-snow-${g.i}`"
        :key="g.i"
        x="-15%"
        y="-30%"
        width="130%"
        height="160%">
        <feOffset in="SourceAlpha" dy="7" result="d1" />
        <feOffset in="SourceAlpha" dy="20" result="d2" />
        <feOffset in="SourceAlpha" dy="36" result="d3" />
        <feComposite in="SourceAlpha" in2="d1" operator="out" result="e1" />
        <feComposite in="e1" in2="d2" operator="out" result="e2" />
        <feComposite in="e2" in2="d3" operator="out" result="edge" />
        <feOffset in="edge" dy="-3" result="up" />
        <feMorphology in="up" operator="erode" radius="1" result="thin" />
        <feMorphology in="thin" operator="dilate" radius="2.4" result="fat" />
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.16"
          numOctaves="2"
          :seed="3 + g.i * 7"
          result="bumps" />
        <feDisplacementMap
          in="fat"
          in2="bumps"
          scale="8"
          xChannelSelector="R"
          yChannelSelector="G"
          result="lumpy" />
        <feGaussianBlur in="lumpy" stdDeviation="1.5" result="blur" />
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.05"
          numOctaves="1"
          :seed="43 + g.i * 7"
          result="patch" />
        <feColorMatrix
          in="patch"
          type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.4 0 0 0 -0.8"
          result="patchA" />
        <feComposite in="blur" in2="patchA" operator="arithmetic" k1="1" result="masked" />
        <feColorMatrix
          in="masked"
          type="matrix"
          values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 18 -5.5"
          result="snow" />
        <feOffset in="snow" dy="2.5" result="snowDown" />
        <feFlood flood-color="#000" flood-opacity="0.6" />
        <feComposite in2="snowDown" operator="in" result="snowShadow" />
        <feMerge>
          <feMergeNode in="snowShadow" />
          <feMergeNode in="snow" />
        </feMerge>
      </filter>
    </svg>
    <span
      v-for="g in chars"
      :key="g.i"
      class="char"
      :style="{
        width: `${g.w}em`,
        '--stroke': g.i % 2 ? 'var(--c-green)' : 'var(--c-red)',
        '--pop': `${0.1 + g.i * 0.08}s`,
        '--hop': `${0.9 + g.i * 0.22}s`,
      }">
      <svg class="body" :viewBox="`0 -16 ${g.w * 100} 128`" aria-hidden="true">
        <text class="t-shadow" :x="g.w * 50" y="95">{{ g.ch }}</text>
        <text class="t-main" :x="g.w * 50" y="88">{{ g.ch }}</text>
        <g :filter="`url(#xmas-snow-${g.i})`">
          <text class="t-main" :x="g.w * 50" y="88">{{ g.ch }}</text>
        </g>
      </svg>
    </span>
  </h1>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ text: string; latin: boolean }>();
const LATIN_WIDTH: Record<string, number> = { ' ': 0.3, T: 0.66, S: 0.68, E: 0.66, F: 0.62 };

const chars = computed(() =>
  Array.from(props.text).map((ch, i) => ({
    ch,
    i,
    w: props.latin ? (LATIN_WIDTH[ch] ?? 0.76) : 1.06,
  })),
);
</script>

<style scoped>
.xmas-title {
  font-size: 3.4rem;
  gap: 0.04em;
}
.latin {
  font-size: 2.6rem;
  gap: 0;
}
.char {
  display: block;
  height: 1.28em;
  animation: anim-pop 0.6s var(--pop) cubic-bezier(0.3, 1.8, 0.5, 1) both;
}
.body {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  transform-origin: 50% 100%;
  animation: xmas-hop 3.2s var(--hop) ease-in-out infinite;
}
@keyframes xmas-hop {
  0%,
  22%,
  100% {
    transform: translateY(0) scale(1, 1);
  }
  7% {
    transform: translateY(-14%) scale(0.94, 1.08);
  }
  14% {
    transform: translateY(0) scale(1.08, 0.9);
  }
}
text {
  font-family: 'Noto Sans TC', sans-serif;
  font-size: 100px;
  font-weight: 900;
  text-anchor: middle;
  stroke-linejoin: round;
  paint-order: stroke;
}
.latin text {
  font-family: 'Fredoka', 'Noto Sans TC', sans-serif;
  font-weight: 700;
}
.t-main {
  fill: var(--c-white);
  stroke: var(--stroke);
  stroke-width: 11px;
}
.t-shadow {
  fill: var(--c-black);
  stroke: var(--c-black);
  stroke-width: 11px;
}
</style>

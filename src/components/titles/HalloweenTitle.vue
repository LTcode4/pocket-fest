<template>
  <h1
    class="halloween-title flex items-center leading-none"
    :class="latin ? 'latin font-creep' : 'font-black'"
    :aria-label="text">
    <span
      v-for="g in chars"
      :key="g.i"
      class="char relative"
      :style="{ '--pop': `${0.1 + g.i * 0.08}s`, '--shiver': `${g.i * 0.37}s` }">
      <span class="glyph">{{ g.ch === ' ' ? NBSP : g.ch }}</span>
      <span
        v-if="g.drip"
        class="drip"
        :style="{ left: `${g.drip.x}em`, '--delay': `${g.drip.delay}s` }">
        <i class="drop" />
      </span>
    </span>
  </h1>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const NBSP = String.fromCharCode(160);
const props = defineProps<{ text: string; latin: boolean }>();

const chars = computed(() =>
  Array.from(props.text).map((ch, i) => ({
    ch,
    i,
    drip:
      ch !== ' ' && i % 2 === 0
        ? { x: props.latin ? 0.3 : 0.35 + ((i * 0.23) % 0.4), delay: (i * 0.9) % 3.6 }
        : null,
  })),
);
</script>

<style scoped>
.halloween-title {
  font-size: 3.4rem;
  letter-spacing: 0.04em;
}
.latin {
  font-size: 2.9rem;
  font-weight: 400;
  letter-spacing: 0.02em;
}
.char {
  display: inline-block;
  animation: anim-pop 0.6s var(--pop) cubic-bezier(0.3, 1.8, 0.5, 1) both;
}
.glyph {
  display: inline-block;
  color: var(--c-white);
  text-shadow:
    3px 3px 0 var(--c-orange),
    0 0 18px var(--c-white-20);
  animation: halloween-shiver 3.2s var(--shiver) steps(1) infinite;
}
@keyframes halloween-shiver {
  0%,
  100% {
    transform: none;
    color: var(--c-white);
  }
  4% {
    transform: translate(-2px, 1px) rotate(-3deg);
  }
  6% {
    transform: translate(2px, -1px) rotate(2deg);
    color: var(--c-orange);
  }
  8% {
    transform: none;
    color: var(--c-white);
  }
  51% {
    transform: translateY(-3px);
  }
  53% {
    transform: none;
  }
}
.drip {
  position: absolute;
  top: 0.92em;
  width: 0.09em;
  height: 0;
  margin-left: -0.045em;
  border-radius: 0 0 0.05em 0.05em;
  background: var(--c-white);
  filter: drop-shadow(3px 3px 0 var(--c-orange));
  animation: halloween-drip-stem 3.6s var(--delay, 0s) ease-in-out infinite;
}
.latin .drip {
  top: 0.82em;
}
.drop {
  position: absolute;
  top: 100%;
  left: 50%;
  width: 0.15em;
  height: 0.15em;
  margin: -0.06em 0 0 -0.075em;
  border-radius: 0 50% 50% 50%;
  background: var(--c-white);
  transform: rotate(45deg) scale(0);
  animation: halloween-drip-drop 3.6s var(--delay, 0s) ease-in infinite;
}
@keyframes halloween-drip-stem {
  0% {
    height: 0;
  }
  45%,
  55% {
    height: 0.22em;
  }
  75% {
    height: 0.12em;
  }
  100% {
    height: 0;
  }
}
@keyframes halloween-drip-drop {
  0% {
    transform: translateY(0) rotate(45deg) scale(0.3);
    opacity: 1;
  }
  50% {
    transform: translateY(0) rotate(45deg) scale(1);
  }
  55% {
    transform: translateY(0) rotate(45deg) scale(1.15);
    opacity: 1;
  }
  80% {
    transform: translateY(0.45em) rotate(45deg) scale(0.95);
    opacity: 1;
  }
  92%,
  100% {
    transform: translateY(0.7em) rotate(45deg) scale(0.6);
    opacity: 0;
  }
}
</style>

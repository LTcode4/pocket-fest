<template>
  <div class="backdrop pointer-events-none absolute inset-0" aria-hidden="true">
    <div class="scene" :class="{ on: theme === 'xmas' }">
      <div class="dither-dots stars-xmas absolute inset-0" />
      <div class="xmas-moon absolute">
        <DottedMoon color="#f4f4f4" />
      </div>
      <SnowFall :count="30" />
      <div class="hill hill-back absolute" />
      <div class="hill hill-front absolute" />
    </div>

    <div class="scene" :class="{ on: theme === 'halloween' }">
      <div class="dither-dots stars-halloween absolute inset-0" />
      <div class="halloween-moon absolute" />
      <div
        v-for="b in BATS"
        :key="b.top"
        class="bat absolute"
        :style="{ top: b.top, width: b.size, animationDuration: b.dur, animationDelay: b.delay }">
        <div class="flap">
          <DotShape :parts="BAT" :step="6" />
        </div>
      </div>
      <div class="fog fog-a absolute" />
      <div class="fog fog-b absolute" />
      <SnowFall :count="22" rise :colors="['var(--c-orange)', 'var(--c-gold)']" />
      <div class="stairs absolute inset-x-0 bottom-0 flex items-end">
        <div v-for="(h, i) in STEPS" :key="i" class="step flex-1" :style="{ height: `${h}%` }" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import DotShape from 'components/DotShape.vue';
import DottedMoon from 'components/DottedMoon.vue';
import SnowFall from 'components/SnowFall.vue';
import { BAT } from 'src/data/games';
import type { Theme } from 'src/data/games';

defineProps<{ theme: Theme }>();

const BATS = [
  { top: '8%', size: '9%', dur: '11s', delay: '-2s' },
  { top: '30%', size: '6%', dur: '15s', delay: '-9s' },
  { top: '52%', size: '7%', dur: '13s', delay: '-5s' },
];
const STEPS = [14, 24, 34, 44, 56, 68, 82, 96];
</script>

<style scoped>
.scene {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.9s ease;
}
.scene.on {
  opacity: 1;
}

.stars-xmas {
  opacity: 0.3;
  mask-image: radial-gradient(ellipse at 50% 0%, black 0%, transparent 65%);
  -webkit-mask-image: radial-gradient(ellipse at 50% 0%, black 0%, transparent 65%);
}
.xmas-moon {
  top: 2%;
  right: -8%;
  width: 34%;
  aspect-ratio: 1;
  opacity: 0.55;
  border-radius: 50%;
  box-shadow: 0 0 60px var(--c-white-20);
}
.hill {
  border-radius: 50% 50% 0 0 / 100% 100% 0 0;
  background:
    radial-gradient(circle, var(--c-white) 0.9px, transparent 1.3px) 0 0 / 5px 5px,
    rgba(255, 255, 255, 0.06);
}
.hill-back {
  left: -20%;
  right: 30%;
  bottom: -6%;
  height: 20%;
  opacity: 0.35;
}
.hill-front {
  left: 25%;
  right: -25%;
  bottom: -8%;
  height: 18%;
  opacity: 0.55;
}

.stars-halloween {
  opacity: 0.2;
  mask-image: radial-gradient(ellipse at 15% 10%, black 0%, transparent 65%);
  -webkit-mask-image: radial-gradient(ellipse at 15% 10%, black 0%, transparent 65%);
}
.halloween-moon {
  top: 19%;
  left: 5%;
  width: 11%;
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(circle at 30% 35%, #000 0 9%, transparent 10%),
    radial-gradient(circle at 64% 62%, #000 0 6%, transparent 7%),
    radial-gradient(circle at 70% 28%, #000 0 4%, transparent 5%),
    radial-gradient(circle, transparent 0.7px, #fff 1px) 0 0 / 3px 3px,
    #fff;
  box-shadow: 0 0 40px var(--c-white-20);
  animation: moon-glow 4s ease-in-out infinite;
}
@keyframes moon-glow {
  50% {
    box-shadow: 0 0 70px var(--c-white-60);
  }
}
.bat {
  left: 110%;
  aspect-ratio: 1;
  opacity: 0.8;
  animation-name: bat-fly;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
.flap {
  width: 100%;
  height: 100%;
  animation: flap 0.35s ease-in-out infinite alternate;
}
@keyframes flap {
  to {
    transform: scaleY(0.55);
  }
}
@keyframes bat-fly {
  0% {
    left: 110%;
    margin-top: 0;
  }
  50% {
    margin-top: 8%;
  }
  100% {
    left: -20%;
    margin-top: -2%;
  }
}
.fog {
  height: 30%;
  background: radial-gradient(ellipse at center, var(--c-white-20), transparent 70%);
  animation: fog-move 14s ease-in-out infinite alternate;
}
.fog-a {
  bottom: 18%;
  left: -30%;
  right: -30%;
}
.fog-b {
  bottom: 2%;
  left: -40%;
  right: -20%;
  animation-duration: 19s;
  animation-direction: alternate-reverse;
}
@keyframes fog-move {
  to {
    transform: translateX(18%);
  }
}
.stairs {
  height: 14%;
  opacity: 0.7;
}
.step {
  border-top: 3px solid #fff;
  border-left: 2px solid #000;
  background:
    linear-gradient(to bottom, transparent 40%, #000 100%),
    radial-gradient(circle, var(--c-white-60) 0.7px, transparent 1px) 0 0 / 3px 3px,
    #000;
}
</style>

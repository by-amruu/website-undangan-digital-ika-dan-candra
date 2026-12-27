<script setup lang="ts">
import { useId } from 'vue'

withDefaults(
  defineProps<{
    className?: string
  }>(),
  {
    className: 'w-8 h-8',
  },
)

const uid = useId()
</script>

<template>
  <svg
    :class="className"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="`bfWingLeft-${uid}`" cx="65%" cy="35%" r="75%">
        <stop offset="0%" stop-color="#FFF5DE" />
        <stop offset="45%" stop-color="#EBD1A4" />
        <stop offset="82%" stop-color="#E8A69E" />
        <stop offset="100%" stop-color="#B85D60" />
      </radialGradient>
      <radialGradient :id="`bfWingRight-${uid}`" cx="35%" cy="35%" r="75%">
        <stop offset="0%" stop-color="#FFF5DE" />
        <stop offset="45%" stop-color="#F3CFC9" />
        <stop offset="82%" stop-color="#D4B078" />
        <stop offset="100%" stop-color="#A66E38" />
      </radialGradient>
    </defs>

    <!-- Sayap Kiri Penuh Warna Gradasi -->
    <path
      d="M31 31C22 15 6 10 5 22C4 31 15 37 26 36C15 39 11 48 18 53C24 57 30 47 31 37Z"
      :fill="`url(#bfWingLeft-${uid})`"
    />
    <!-- Highlight Kilau Sayap Kiri -->
    <ellipse cx="16" cy="24" rx="5" ry="3" transform="rotate(-24 16 24)" fill="#FFFDF7" fill-opacity="0.65" />
    <circle cx="21" cy="44" r="2.2" fill="#FFF8E7" fill-opacity="0.6" />

    <!-- Sayap Kanan Penuh Warna Gradasi -->
    <path
      d="M33 31C42 15 58 10 59 22C60 31 49 37 38 36C49 39 53 48 46 53C40 57 34 47 33 37Z"
      :fill="`url(#bfWingRight-${uid})`"
    />
    <!-- Highlight Kilau Sayap Kanan -->
    <ellipse cx="48" cy="24" rx="5" ry="3" transform="rotate(24 48 24)" fill="#FFFDF7" fill-opacity="0.65" />
    <circle cx="43" cy="44" r="2.2" fill="#FFF8E7" fill-opacity="0.6" />

    <!-- Tubuh Emas Hangat -->
    <ellipse cx="32" cy="34" rx="2" ry="10" fill="#F5E2BC" />
    <circle cx="32" cy="22" r="2.2" fill="#FFF2D6" />
  </svg>
</template>

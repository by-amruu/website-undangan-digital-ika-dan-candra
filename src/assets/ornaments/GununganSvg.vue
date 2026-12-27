<script setup lang="ts">
import { useId } from 'vue'

withDefaults(
  defineProps<{
    className?: string
    tone?: 'velvet' | 'gold' | 'crimson'
  }>(),
  {
    className: 'w-28 h-40',
    tone: 'velvet',
  },
)

const uid = useId()
</script>

<template>
  <svg
    :class="className"
    viewBox="0 0 180 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <!-- Gradasi Padat Burgundy Velvet -->
      <linearGradient :id="`gununganVelvet-${uid}`" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#6B1428" />
        <stop offset="48%" stop-color="#420C1B" />
        <stop offset="100%" stop-color="#22050D" />
      </linearGradient>

      <!-- Gradasi Padat Crimson -->
      <linearGradient :id="`gununganCrimson-${uid}`" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#AD2538" />
        <stop offset="55%" stop-color="#7A1525" />
        <stop offset="100%" stop-color="#420C1B" />
      </linearGradient>

      <!-- Gradasi Emas Champagne Metalik -->
      <linearGradient :id="`gununganGold-${uid}`" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F7E6C4" />
        <stop offset="42%" stop-color="#D4B078" />
        <stop offset="78%" stop-color="#A67A3E" />
        <stop offset="100%" stop-color="#7A5322" />
      </linearGradient>

      <!-- Tatah Sungging Inlay Emas -->
      <linearGradient :id="`goldInlay-${uid}`" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF2D6" />
        <stop offset="55%" stop-color="#E0BA7D" />
        <stop offset="100%" stop-color="#B08242" />
      </linearGradient>

      <!-- Highlight Cahaya Tengah -->
      <radialGradient :id="`innerGlow-${uid}`" cx="50%" cy="38%" r="55%">
        <stop offset="0%" stop-color="#F5DFB8" stop-opacity="0.28" />
        <stop offset="100%" stop-color="#290710" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- Puncak Mustaka Padat Emas -->
    <path
      d="M90 5L97 20L90 29L83 20L90 5Z"
      :fill="`url(#goldInlay-${uid})`"
    />

    <!-- Siluet Utama Kayon / Gunungan Padat Berlapis -->
    <path
      d="M90 14
         C77 32, 62 46, 48 66
         C36 84, 26 106, 20 132
         C15 156, 18 182, 29 204
         L44 212 L90 226 L136 212 L151 204
         C162 182, 165 156, 160 132
         C154 106, 144 84, 132 66
         C118 46, 103 32, 90 14Z"
      :fill="
        tone === 'gold'
          ? `url(#gununganGold-${uid})`
          : tone === 'crimson'
            ? `url(#gununganCrimson-${uid})`
            : `url(#gununganVelvet-${uid})`
      "
    />

    <!-- Highlight Cahaya Halus di Permukaan Padat -->
    <path
      d="M90 14
         C77 32, 62 46, 48 66
         C36 84, 26 106, 20 132
         C15 156, 18 182, 29 204
         L44 212 L90 226 L136 212 L151 204
         C162 182, 165 156, 160 132
         C154 106, 144 84, 132 66
         C118 46, 103 32, 90 14Z"
      :fill="`url(#innerGlow-${uid})`"
    />

    <!-- Bingkai Dalam Tatah Sungging Emas -->
    <path
      d="M90 26
         C79 42, 66 56, 54 74
         C44 90, 35 110, 30 134
         C26 155, 29 178, 38 196
         L90 214 L142 196
         C151 178, 154 155, 150 134
         C145 110, 136 90, 126 74
         C114 56, 101 42, 90 26Z"
      :stroke="tone === 'gold' ? '#420C1B' : `url(#goldInlay-${uid})`"
      stroke-width="1.6"
      stroke-opacity="0.72"
    />

    <!-- Ukiran Pohon Hayat (Kalpataru) Inlay Emas -->
    <g :fill="tone === 'gold' ? '#420C1B' : `url(#goldInlay-${uid})`" :fill-opacity="tone === 'gold' ? '0.45' : '0.88'">
      <rect x="88.5" y="46" width="3" height="112" rx="1.5" />
      <!-- Daun-daun Tatah Sungging Simetris -->
      <path d="M90 68C76 66 66 56 62 46C74 48 84 56 90 68Z" />
      <path d="M90 68C104 66 114 56 118 46C106 48 96 56 90 68Z" />
      <path d="M90 94C70 92 56 80 50 66C66 68 80 78 90 94Z" />
      <path d="M90 94C110 92 124 80 130 66C114 68 100 78 90 94Z" />
      <path d="M90 120C68 118 50 104 42 90C60 92 78 104 90 120Z" />
      <path d="M90 120C112 118 130 104 138 90C120 92 102 104 90 120Z" />
      <path d="M90 144C68 142 52 132 44 120C62 122 78 130 90 144Z" />
      <path d="M90 144C112 142 128 132 136 120C118 122 102 130 90 144Z" />
      <circle cx="90" cy="36" r="3.5" />
    </g>

    <!-- Gapura Paduraksa Keraton di Dasar Gunungan -->
    <path
      d="M56 160H124V198H56V160Z"
      :fill="tone === 'gold' ? '#420C1B' : `url(#goldInlay-${uid})`"
      :fill-opacity="tone === 'gold' ? '0.28' : '0.24'"
    />
    <path
      d="M72 152L90 142L108 152L102 160H78L72 152Z"
      :fill="tone === 'gold' ? '#420C1B' : `url(#goldInlay-${uid})`"
      :fill-opacity="tone === 'gold' ? '0.55' : '0.85'"
    />
    <path
      d="M77 198V176C77 169 103 169 103 176V198H77Z"
      :fill="tone === 'gold' ? '#290710' : '#290710'"
      fill-opacity="0.65"
    />

    <!-- Undakan Alas & Tangkai Cempurit Padat -->
    <path
      d="M44 204H136L128 214H52L44 204Z"
      :fill="tone === 'gold' ? '#420C1B' : `url(#goldInlay-${uid})`"
      fill-opacity="0.65"
    />
    <path
      d="M84 226H96L93 255H87L84 226Z"
      :fill="`url(#goldInlay-${uid})`"
    />
  </svg>
</template>

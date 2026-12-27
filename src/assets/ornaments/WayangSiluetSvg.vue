<script setup lang="ts">
import { useId } from 'vue'

withDefaults(
  defineProps<{
    side?: 'left' | 'right'
    className?: string
  }>(),
  {
    side: 'left',
    className: 'w-24 h-36',
  },
)

const uid = useId()
</script>

<template>
  <svg
    :class="[className, side === 'right' ? '-scale-x-100' : '']"
    viewBox="0 0 160 250"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <!-- Siluet Padat Burgundy Velvet + Rim Emas -->
      <linearGradient :id="`wayangBody-${uid}`" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#6B1428" />
        <stop offset="50%" stop-color="#420C1B" />
        <stop offset="100%" stop-color="#22050D" />
      </linearGradient>
      <linearGradient :id="`wayangGold-${uid}`" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFF0CF" />
        <stop offset="50%" stop-color="#D4B078" />
        <stop offset="100%" stop-color="#8C6229" />
      </linearGradient>
    </defs>

    <!-- Mahkota / Gelung Supit Urang Padat Emas -->
    <path
      d="M70 36
         C56 28, 50 15, 59 8
         C68 2, 82 6, 85 17
         C87 25, 81 32, 74 33
         C68 33, 64 28, 67 22
         C69 18, 75 18, 77 22"
      :fill="`url(#wayangGold-${uid})`"
    />
    <!-- Sumping (Hiasan Telinga Emas) -->
    <path
      d="M66 44C54 40 46 32 45 21C53 23 59 29 64 37Z"
      :fill="`url(#wayangGold-${uid})`"
    />

    <!-- Siluet Tubuh Wayang Kulit Padat -->
    <path
      d="M74 34
         C83 34, 91 39, 93 46
         L104 51 L94 55
         C95 60, 91 64, 85 65
         L82 72
         C92 77, 102 88, 108 102
         L128 134 L121 139 L101 112
         L97 142
         C105 162, 114 186, 120 208
         L101 214 L88 176 L76 214 L58 208
         C64 184, 68 160, 69 138
         L56 108 L32 126 L26 119 L53 96
         C56 84, 62 76, 69 72
         L67 64
         C62 60, 61 52, 65 45
         C67 40, 70 36, 74 34Z"
      :fill="`url(#wayangBody-${uid})`"
    />

    <!-- Tatah Sungging Emas di Dalam Bidang Padat -->
    <!-- Kace / Kalung Dada -->
    <path
      d="M69 75C76 83 88 83 95 76L98 85C89 93 75 93 66 85L69 75Z"
      :fill="`url(#wayangGold-${uid})`"
      fill-opacity="0.88"
    />
    <!-- Sabuk Pending & Motif Jarik Parang -->
    <rect x="69" y="133" width="28" height="8" rx="2" :fill="`url(#wayangGold-${uid})`" fill-opacity="0.85" />
    <path
      d="M67 152L97 146L98 151L66 157L67 152Z"
      :fill="`url(#wayangGold-${uid})`"
      fill-opacity="0.55"
    />
    <path
      d="M65 166L100 159L101 164L64 171L65 166Z"
      :fill="`url(#wayangGold-${uid})`"
      fill-opacity="0.5"
    />
    <!-- Sampur / Selendang Emas -->
    <path
      d="M68 136C54 150 47 170 45 190C52 185 58 176 62 165Z"
      :fill="`url(#wayangGold-${uid})`"
      fill-opacity="0.72"
    />

    <!-- Tangkai Cempurit Emas -->
    <rect x="80.5" y="204" width="3" height="40" rx="1.5" :fill="`url(#wayangGold-${uid})`" />
  </svg>
</template>

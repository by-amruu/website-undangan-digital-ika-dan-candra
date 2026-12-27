<script setup lang="ts">
import { useId } from 'vue'

withDefaults(
  defineProps<{
    side?: 'left' | 'right'
    variant?: 'full' | 'branch'
    className?: string
  }>(),
  {
    side: 'left',
    variant: 'full',
    className: 'w-44 h-44',
  },
)

const uid = useId()
</script>

<template>
  <svg
    :class="[className, side === 'right' ? '-scale-x-100' : '']"
    viewBox="0 0 260 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <!-- Gradasi Daun Emas & Burgundy Velvet -->
      <linearGradient :id="`leafGold-${uid}`" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F2DCB3" />
        <stop offset="52%" stop-color="#C99E5C" />
        <stop offset="100%" stop-color="#7D5625" />
      </linearGradient>
      <linearGradient :id="`leafBurgundy-${uid}`" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#420C1B" />
        <stop offset="55%" stop-color="#8E1B2B" />
        <stop offset="100%" stop-color="#C24B5A" />
      </linearGradient>
      <linearGradient :id="`stemGold-${uid}`" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#8A612B" />
        <stop offset="50%" stop-color="#D4B078" />
        <stop offset="100%" stop-color="#F5E4C3" />
      </linearGradient>

      <!-- Gradasi Mawar Pink Salem Berlapis (Cat Air / 3D) -->
      <radialGradient :id="`roseOuter-${uid}`" cx="38%" cy="32%" r="72%">
        <stop offset="0%" stop-color="#F7DCD6" />
        <stop offset="55%" stop-color="#E69B92" />
        <stop offset="100%" stop-color="#B85652" />
      </radialGradient>
      <radialGradient :id="`roseMid-${uid}`" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#FBE9E5" />
        <stop offset="58%" stop-color="#ECA89F" />
        <stop offset="100%" stop-color="#C96A66" />
      </radialGradient>
      <radialGradient :id="`roseInner-${uid}`" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#FFF5F0" />
        <stop offset="50%" stop-color="#F3C3BC" />
        <stop offset="100%" stop-color="#D47B74" />
      </radialGradient>
      <radialGradient :id="`roseHeart-${uid}`" cx="45%" cy="45%" r="60%">
        <stop offset="0%" stop-color="#F5D399" />
        <stop offset="55%" stop-color="#B8424D" />
        <stop offset="100%" stop-color="#6B1224" />
      </radialGradient>

      <!-- Gradasi Anggrek / Melati Champagne-Krem -->
      <radialGradient :id="`jasminePetal-${uid}`" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#FFFDF9" />
        <stop offset="60%" stop-color="#F7EBD6" />
        <stop offset="100%" stop-color="#D9B98A" />
      </radialGradient>
      <radialGradient :id="`goldCenter-${uid}`" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#FFF4D1" />
        <stop offset="55%" stop-color="#DFB15B" />
        <stop offset="100%" stop-color="#9A6824" />
      </radialGradient>

      <!-- Gradasi Kuncup Burgundy-Marun -->
      <linearGradient :id="`budMaroon-${uid}`" x1="20%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stop-color="#D95F6A" />
        <stop offset="48%" stop-color="#8E1B2B" />
        <stop offset="100%" stop-color="#3B0816" />
      </linearGradient>

      <!-- Soft Depth Shadow antar layer -->
      <filter :id="`softShadow-${uid}`" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#290710" flood-opacity="0.28" />
      </filter>
    </defs>

    <!-- LAYER 1: Ranting & Dedaunan Rimbun Belakang -->
    <g :filter="`url(#softShadow-${uid})`">
      <path
        d="M14 238C50 184 96 142 164 102"
        :stroke="`url(#stemGold-${uid})`"
        stroke-width="3.2"
        stroke-linecap="round"
      />
      <path
        d="M36 220C82 198 134 190 202 194"
        :stroke="`url(#stemGold-${uid})`"
        stroke-width="2.6"
        stroke-linecap="round"
      />
      <path
        d="M28 192C52 138 86 88 138 42"
        :stroke="`url(#stemGold-${uid})`"
        stroke-width="2.6"
        stroke-linecap="round"
      />

      <!-- Daun Burgundy Velvet Belakang -->
      <path
        d="M52 144C32 118 32 86 48 64C68 88 70 118 52 144Z"
        :fill="`url(#leafBurgundy-${uid})`"
      />
      <path
        d="M118 202C144 182 178 178 208 194C182 214 146 218 118 202Z"
        :fill="`url(#leafBurgundy-${uid})`"
      />
      <path
        d="M84 96C72 68 80 38 102 22C116 48 110 78 84 96Z"
        :fill="`url(#leafBurgundy-${uid})`"
      />

      <!-- Daun Emas Champagne -->
      <path
        d="M134 114C152 92 182 82 206 90C188 112 158 122 134 114Z"
        :fill="`url(#leafGold-${uid})`"
      />
      <path
        d="M104 74C116 48 140 32 166 28C156 54 134 72 104 74Z"
        :fill="`url(#leafGold-${uid})`"
      />
      <path
        d="M158 184C178 164 206 158 232 168C210 188 182 196 158 184Z"
        :fill="`url(#leafGold-${uid})`"
      />
      <path
        d="M30 198C12 174 12 146 26 124C44 146 46 174 30 198Z"
        :fill="`url(#leafGold-${uid})`"
      />
    </g>

    <template v-if="variant === 'full'">
      <!-- LAYER 2: Kuncup Burgundy-Marun Organik -->
      <g :filter="`url(#softShadow-${uid})`">
        <g transform="translate(174 124) rotate(28)">
          <path d="M0 -18C12 -10 14 8 0 18C-14 8 -12 -10 0 -18Z" :fill="`url(#budMaroon-${uid})`" />
          <path d="M-8 10C-3 18 3 18 8 10C4 14 -4 14 -8 10Z" :fill="`url(#leafGold-${uid})`" />
        </g>
        <g transform="translate(132 54) rotate(-18)">
          <path d="M0 -15C10 -8 11 7 0 15C-11 7 -10 -8 0 -15Z" :fill="`url(#budMaroon-${uid})`" />
          <path d="M-7 8C-2 15 2 15 7 8C3 12 -3 12 -7 8Z" :fill="`url(#leafGold-${uid})`" />
        </g>
      </g>

      <!-- LAYER 3: Mawar Pink Salem Utama (5 Lapis Kelopak 3D) -->
      <g transform="translate(86 168)" :filter="`url(#softShadow-${uid})`">
        <!-- Lapis 1: Kelopak Luar -->
        <ellipse cx="-20" cy="-14" rx="22" ry="18" transform="rotate(-28 -20 -14)" :fill="`url(#roseOuter-${uid})`" />
        <ellipse cx="20" cy="-12" rx="22" ry="18" transform="rotate(26 20 -12)" :fill="`url(#roseOuter-${uid})`" />
        <ellipse cx="0" cy="-24" rx="21" ry="17" :fill="`url(#roseOuter-${uid})`" />
        <ellipse cx="-18" cy="16" rx="22" ry="18" transform="rotate(22 -18 16)" :fill="`url(#roseOuter-${uid})`" />
        <ellipse cx="18" cy="16" rx="22" ry="18" transform="rotate(-22 18 16)" :fill="`url(#roseOuter-${uid})`" />
        <ellipse cx="0" cy="24" rx="22" ry="16" :fill="`url(#roseOuter-${uid})`" />

        <!-- Lapis 2: Kelopak Tengah -->
        <ellipse cx="-12" cy="-8" rx="16" ry="13" transform="rotate(-20 -12 -8)" :fill="`url(#roseMid-${uid})`" />
        <ellipse cx="12" cy="-7" rx="16" ry="13" transform="rotate(22 12 -7)" :fill="`url(#roseMid-${uid})`" />
        <ellipse cx="0" cy="13" rx="17" ry="13" :fill="`url(#roseMid-${uid})`" />
        <ellipse cx="-10" cy="8" rx="14" ry="12" transform="rotate(18 -10 8)" :fill="`url(#roseMid-${uid})`" />
        <ellipse cx="11" cy="8" rx="14" ry="12" transform="rotate(-18 11 8)" :fill="`url(#roseMid-${uid})`" />

        <!-- Lapis 3: Kelopak Dalam -->
        <circle cx="-5" cy="-4" r="10" :fill="`url(#roseInner-${uid})`" />
        <circle cx="6" cy="-2" r="9.5" :fill="`url(#roseInner-${uid})`" />
        <circle cx="0" cy="6" r="10" :fill="`url(#roseInner-${uid})`" />

        <!-- Lapis 4 & 5: Pusat Hangat Burgundy-Keemasan -->
        <circle cx="0" cy="0" r="7.5" :fill="`url(#roseHeart-${uid})`" />
        <circle cx="-1.5" cy="-1.5" r="3" fill="#FFF3D6" fill-opacity="0.8" />
      </g>

      <!-- LAYER 4: Mawar Pink Salem Sekunder (4 Lapis) -->
      <g transform="translate(148 138) scale(0.76)" :filter="`url(#softShadow-${uid})`">
        <ellipse cx="-18" cy="-10" rx="20" ry="16" transform="rotate(-24 -18 -10)" :fill="`url(#roseOuter-${uid})`" />
        <ellipse cx="18" cy="-10" rx="20" ry="16" transform="rotate(24 18 -10)" :fill="`url(#roseOuter-${uid})`" />
        <ellipse cx="0" cy="18" rx="20" ry="16" :fill="`url(#roseOuter-${uid})`" />
        <ellipse cx="0" cy="-18" rx="19" ry="15" :fill="`url(#roseMid-${uid})`" />
        <circle cx="-7" cy="4" r="12" :fill="`url(#roseMid-${uid})`" />
        <circle cx="8" cy="3" r="12" :fill="`url(#roseInner-${uid})`" />
        <circle cx="0" cy="-3" r="10" :fill="`url(#roseInner-${uid})`" />
        <circle cx="0" cy="0" r="6.5" :fill="`url(#roseHeart-${uid})`" />
      </g>

      <!-- LAYER 5: Anggrek / Melati Champagne-Krem Berlapis -->
      <g transform="translate(106 102)" :filter="`url(#softShadow-${uid})`">
        <ellipse cx="0" cy="-16" rx="8.5" ry="15" :fill="`url(#jasminePetal-${uid})`" />
        <ellipse cx="15" cy="-4" rx="15" ry="8.5" transform="rotate(-14 15 -4)" :fill="`url(#jasminePetal-${uid})`" />
        <ellipse cx="10" cy="13" rx="8.5" ry="14" transform="rotate(-36 10 13)" :fill="`url(#jasminePetal-${uid})`" />
        <ellipse cx="-10" cy="13" rx="8.5" ry="14" transform="rotate(36 -10 13)" :fill="`url(#jasminePetal-${uid})`" />
        <ellipse cx="-15" cy="-4" rx="15" ry="8.5" transform="rotate(14 -15 -4)" :fill="`url(#jasminePetal-${uid})`" />
        <circle cx="0" cy="0" r="6.2" :fill="`url(#goldCenter-${uid})`" />
        <circle cx="-1.5" cy="-1.5" r="2" fill="#FFFDF7" />
      </g>

      <g transform="translate(154 196) scale(0.84)" :filter="`url(#softShadow-${uid})`">
        <ellipse cx="0" cy="-15" rx="8" ry="14" :fill="`url(#jasminePetal-${uid})`" />
        <ellipse cx="14" cy="-3" rx="14" ry="8" transform="rotate(-14 14 -3)" :fill="`url(#jasminePetal-${uid})`" />
        <ellipse cx="9" cy="12" rx="8" ry="13" transform="rotate(-36 9 12)" :fill="`url(#jasminePetal-${uid})`" />
        <ellipse cx="-9" cy="12" rx="8" ry="13" transform="rotate(36 -9 12)" :fill="`url(#jasminePetal-${uid})`" />
        <ellipse cx="-14" cy="-3" rx="14" ry="8" transform="rotate(14 -14 -3)" :fill="`url(#jasminePetal-${uid})`" />
        <circle cx="0" cy="0" r="5.8" :fill="`url(#goldCenter-${uid})`" />
      </g>
    </template>

    <!-- Serbuk Emas & Kilau Hangat -->
    <circle cx="192" cy="78" r="4" fill="#F5E2BC" fill-opacity="0.9" />
    <circle cx="212" cy="112" r="3" fill="#F3CFC9" fill-opacity="0.85" />
    <circle cx="72" cy="78" r="3.5" fill="#F5E2BC" fill-opacity="0.85" />
    <circle cx="216" cy="158" r="3.2" fill="#EBD1A4" fill-opacity="0.9" />
  </svg>
</template>

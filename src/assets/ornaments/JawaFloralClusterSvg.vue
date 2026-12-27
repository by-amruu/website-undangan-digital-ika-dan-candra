<script setup lang="ts">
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
</script>

<template>
  <svg
    :class="[className, side === 'right' ? '-scale-x-100' : '']"
    viewBox="0 0 220 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- Ranting & Daun Emas Champagne -->
    <path
      d="M14 196C42 152 78 118 134 86M36 178C72 162 114 156 168 158M28 154C46 112 72 72 114 34"
      stroke="#D4B078"
      stroke-width="2"
      stroke-linecap="round"
    />
    <!-- Daun Emas Kiri-Kanan -->
    <path
      d="M112 96C124 80 144 74 158 80C146 94 128 102 112 96Z"
      fill="#B98F54"
      fill-opacity="0.48"
      stroke="#EBD1A4"
      stroke-width="1.2"
    />
    <path
      d="M84 64C92 44 108 32 124 30C118 48 104 62 84 64Z"
      fill="#B98F54"
      fill-opacity="0.42"
      stroke="#EBD1A4"
      stroke-width="1.2"
    />
    <path
      d="M132 156C148 144 168 142 184 150C168 162 148 166 132 156Z"
      fill="#B98F54"
      fill-opacity="0.45"
      stroke="#EBD1A4"
      stroke-width="1.2"
    />
    <path
      d="M44 120C32 102 32 82 42 66C54 82 56 102 44 120Z"
      fill="#8E1B2B"
      fill-opacity="0.38"
      stroke="#D4B078"
      stroke-width="1.2"
    />

    <template v-if="variant === 'full'">
      <!-- Mawar Pink Salem Besar -->
      <g transform="translate(68 140)">
        <circle cx="0" cy="0" r="30" fill="#E8A69E" fill-opacity="0.92" />
        <circle cx="-8" cy="-8" r="20" fill="#F3CFC9" fill-opacity="0.88" />
        <circle cx="9" cy="6" r="18" fill="#D9837A" fill-opacity="0.72" />
        <path
          d="M-12 -2C-10 -12 4 -15 11 -6C16 1 11 12 1 13C-8 14 -14 6 -12 -2Z"
          fill="#8E1B2B"
          fill-opacity="0.28"
          stroke="#FCF8F2"
          stroke-width="1.2"
          stroke-opacity="0.65"
        />
        <circle cx="0" cy="0" r="6" fill="#A82436" fill-opacity="0.65" />
      </g>

      <!-- Mawar Pink Salem Kedua -->
      <g transform="translate(118 112)">
        <circle cx="0" cy="0" r="21" fill="#F3CFC9" fill-opacity="0.95" />
        <circle cx="-5" cy="-5" r="13" fill="#E8A69E" fill-opacity="0.85" />
        <circle cx="3" cy="3" r="8" fill="#C96F69" fill-opacity="0.65" />
        <circle cx="0" cy="0" r="3.5" fill="#8E1B2B" fill-opacity="0.6" />
      </g>

      <!-- Melati Putih-Champagne 1 -->
      <g transform="translate(88 86)">
        <ellipse cx="0" cy="-10" rx="5" ry="9" fill="#FCF8F2" stroke="#D4B078" stroke-width="0.9" />
        <ellipse cx="10" cy="-2" rx="9" ry="5" fill="#FCF8F2" stroke="#D4B078" stroke-width="0.9" />
        <ellipse cx="6" cy="9" rx="5" ry="8" transform="rotate(-35 6 9)" fill="#FCF8F2" stroke="#D4B078" stroke-width="0.9" />
        <ellipse cx="-6" cy="9" rx="5" ry="8" transform="rotate(35 -6 9)" fill="#FCF8F2" stroke="#D4B078" stroke-width="0.9" />
        <ellipse cx="-10" cy="-2" rx="9" ry="5" fill="#FCF8F2" stroke="#D4B078" stroke-width="0.9" />
        <circle cx="0" cy="0" r="4" fill="#D4B078" />
      </g>

      <!-- Melati Putih-Champagne 2 -->
      <g transform="translate(132 162) scale(0.8)">
        <ellipse cx="0" cy="-10" rx="5" ry="9" fill="#FCF8F2" stroke="#D4B078" stroke-width="1" />
        <ellipse cx="10" cy="-2" rx="9" ry="5" fill="#FCF8F2" stroke="#D4B078" stroke-width="1" />
        <ellipse cx="6" cy="9" rx="5" ry="8" transform="rotate(-35 6 9)" fill="#FCF8F2" stroke="#D4B078" stroke-width="1" />
        <ellipse cx="-6" cy="9" rx="5" ry="8" transform="rotate(35 -6 9)" fill="#FCF8F2" stroke="#D4B078" stroke-width="1" />
        <ellipse cx="-10" cy="-2" rx="9" ry="5" fill="#FCF8F2" stroke="#D4B078" stroke-width="1" />
        <circle cx="0" cy="0" r="4" fill="#D4B078" />
      </g>
    </template>

    <!-- Kuncup & Serbuk Emas -->
    <circle cx="148" cy="68" r="3.5" fill="#EBD1A4" />
    <circle cx="164" cy="96" r="2.8" fill="#F3CFC9" />
    <circle cx="62" cy="72" r="3" fill="#EBD1A4" />
    <circle cx="176" cy="134" r="2.5" fill="#EBD1A4" />
  </svg>
</template>

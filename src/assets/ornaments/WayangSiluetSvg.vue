<script setup lang="ts">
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
</script>

<template>
  <svg
    :class="[className, side === 'right' ? '-scale-x-100' : '']"
    viewBox="0 0 120 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- Siluet Wayang Kulit Bergaya Klasik (Ringan) -->
    <path
      d="M52 24C58 14 70 12 78 20C82 24 81 31 76 35C82 37 86 43 84 49C82 54 76 57 70 57C76 64 83 74 86 86L98 106L90 110L78 92L75 118L88 158L74 162L64 128L55 162L42 158L52 116L45 90L26 102L22 94L42 78C45 68 50 61 56 56C49 53 45 46 46 39C47 33 49 28 52 24Z"
      fill="currentColor"
      fill-opacity="0.18"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linejoin="round"
    />
    <!-- Mahkota / Gelung Wayang -->
    <path
      d="M54 22C50 14 54 6 62 6C70 6 74 12 72 18M64 14C67 11 71 12 73 15"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
    />
    <!-- Detail Ornamen Dada & Kain Jarik -->
    <path
      d="M54 64C60 68 68 68 74 64M52 114H75M50 124H76"
      stroke="currentColor"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-opacity="0.75"
    />
    <!-- Tangkai Cempurit -->
    <path d="M62 158V176" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  </svg>
</template>

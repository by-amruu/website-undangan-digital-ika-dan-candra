<script setup lang="ts">
withDefaults(
  defineProps<{
    className?: string
  }>(),
  {
    className: 'w-8 h-8',
  },
)
</script>

<template>
  <svg
    :class="className"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- Sayap Kiri -->
    <path
      d="M31 32C22 18 8 12 6 22C4 30 14 36 25 36C15 39 11 47 17 52C23 56 30 46 31 37Z"
      fill="#EBD1A4"
      fill-opacity="0.72"
      stroke="#D4B078"
      stroke-width="1.3"
    />
    <!-- Sayap Kanan -->
    <path
      d="M33 32C42 18 56 12 58 22C60 30 50 36 39 36C49 39 53 47 47 52C41 56 34 46 33 37Z"
      fill="#F3CFC9"
      fill-opacity="0.72"
      stroke="#D4B078"
      stroke-width="1.3"
    />
    <!-- Tubuh & Antena -->
    <path
      d="M32 22V44M32 24C29 18 26 16 24 15M32 24C35 18 38 16 40 15"
      stroke="#FCF8F2"
      stroke-width="1.4"
      stroke-linecap="round"
    />
  </svg>
</template>

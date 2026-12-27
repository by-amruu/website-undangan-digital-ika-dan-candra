<script setup lang="ts">
withDefaults(
  defineProps<{
    className?: string
  }>(),
  {
    className: 'w-full h-10',
  },
)
</script>

<template>
  <svg
    :class="className"
    viewBox="0 0 240 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- Mahkota Lengkungan Gebyok / Joglo -->
    <path
      d="M12 44C36 24 76 12 120 12C164 12 204 24 228 44"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
    />
    <path
      d="M34 44C56 29 86 20 120 20C154 20 184 29 206 44"
      stroke="currentColor"
      stroke-width="1"
      stroke-opacity="0.65"
      stroke-linecap="round"
    />
    <!-- Mustaka / Puncak Tengah -->
    <path
      d="M120 2L127 12L120 20L113 12L120 2Z"
      fill="currentColor"
      fill-opacity="0.24"
      stroke="currentColor"
      stroke-width="1.3"
    />
    <circle cx="120" cy="12" r="2.4" fill="currentColor" />
    <!-- Sulur Kiri & Kanan -->
    <path
      d="M96 15C101 9 108 9 112 13M144 15C139 9 132 9 128 13"
      stroke="currentColor"
      stroke-width="1.2"
      stroke-linecap="round"
    />
    <circle cx="82" cy="21" r="2" fill="currentColor" fill-opacity="0.7" />
    <circle cx="158" cy="21" r="2" fill="currentColor" fill-opacity="0.7" />
  </svg>
</template>

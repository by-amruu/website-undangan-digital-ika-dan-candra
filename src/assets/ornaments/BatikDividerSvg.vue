<script setup lang="ts">
withDefaults(
  defineProps<{
    className?: string
  }>(),
  {
    className: 'w-48 h-7',
  },
)
</script>

<template>
  <svg
    :class="className"
    viewBox="0 0 260 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M8 18H92" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
    <path d="M168 18H252" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />

    <!-- Sulur Kiri & Kanan -->
    <path
      d="M62 18C68 11 78 11 86 18C78 25 68 25 62 18Z"
      fill="currentColor"
      fill-opacity="0.12"
      stroke="currentColor"
      stroke-width="1.1"
    />
    <path
      d="M174 18C182 11 192 11 198 18C192 25 182 25 174 18Z"
      fill="currentColor"
      fill-opacity="0.12"
      stroke="currentColor"
      stroke-width="1.1"
    />

    <!-- Motif Kawung & Teratai Tengah -->
    <path
      d="M130 4L142 18L130 32L118 18L130 4Z"
      fill="currentColor"
      fill-opacity="0.18"
      stroke="currentColor"
      stroke-width="1.4"
    />
    <path
      d="M130 9L137 18L130 27L123 18L130 9Z"
      stroke="currentColor"
      stroke-width="1"
      stroke-opacity="0.7"
    />
    <circle cx="130" cy="18" r="3" fill="currentColor" />
    <circle cx="105" cy="18" r="2.4" fill="currentColor" fill-opacity="0.75" />
    <circle cx="155" cy="18" r="2.4" fill="currentColor" fill-opacity="0.75" />
    <circle cx="48" cy="18" r="1.8" fill="currentColor" fill-opacity="0.5" />
    <circle cx="212" cy="18" r="1.8" fill="currentColor" fill-opacity="0.5" />
  </svg>
</template>

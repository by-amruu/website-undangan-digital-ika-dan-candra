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
    viewBox="0 0 240 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M8 16H90" stroke="currentColor" stroke-width="1" stroke-opacity="0.5" />
    <path d="M150 16H232" stroke="currentColor" stroke-width="1" stroke-opacity="0.5" />
    <!-- Motif Kawung Tengah -->
    <path
      d="M120 4L130 16L120 28L110 16L120 4Z"
      fill="currentColor"
      fill-opacity="0.16"
      stroke="currentColor"
      stroke-width="1.3"
    />
    <circle cx="120" cy="16" r="3" fill="currentColor" />
    <circle cx="99" cy="16" r="2.2" fill="currentColor" fill-opacity="0.65" />
    <circle cx="141" cy="16" r="2.2" fill="currentColor" fill-opacity="0.65" />
    <path
      d="M84 16C88 11 94 11 98 16C94 21 88 21 84 16Z"
      stroke="currentColor"
      stroke-width="1.1"
      stroke-opacity="0.7"
    />
    <path
      d="M142 16C146 11 152 11 156 16C152 21 146 21 142 16Z"
      stroke="currentColor"
      stroke-width="1.1"
      stroke-opacity="0.7"
    />
  </svg>
</template>

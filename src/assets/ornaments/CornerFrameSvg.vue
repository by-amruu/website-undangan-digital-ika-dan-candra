<script setup lang="ts">
withDefaults(
  defineProps<{
    position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
    className?: string
  }>(),
  {
    position: 'top-left',
    className: 'w-12 h-12',
  },
)

const transformMap: Record<string, string> = {
  'top-left': '',
  'top-right': '-scale-x-100',
  'bottom-left': '-scale-y-100',
  'bottom-right': '-scale-x-100 -scale-y-100',
}
</script>

<template>
  <svg
    :class="[className, transformMap[position]]"
    viewBox="0 0 72 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- Bingkai Ukiran Gebyok Sudut -->
    <path
      d="M4 66V18C4 10.3 10.3 4 18 4H66"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
    />
    <path
      d="M11 54V20C11 15 15 11 20 11H54"
      stroke="currentColor"
      stroke-width="1.1"
      stroke-opacity="0.7"
      stroke-linecap="round"
    />
    <!-- Sulur Ukiran Jawa -->
    <path
      d="M16 32C16 23 23 16 32 16"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
    />
    <path
      d="M20 20L27 27M16 42C20 42 22 39 22 36M42 16C42 20 39 22 36 22"
      stroke="currentColor"
      stroke-width="1.1"
      stroke-linecap="round"
      stroke-opacity="0.75"
    />
    <circle cx="16" cy="16" r="2.6" fill="currentColor" />
    <circle cx="28" cy="28" r="1.6" fill="currentColor" fill-opacity="0.75" />
  </svg>
</template>

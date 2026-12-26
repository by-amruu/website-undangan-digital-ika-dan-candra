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
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M4 58V14C4 8.5 8.5 4 14 4H58"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
    />
    <path
      d="M11 46V16C11 13.2 13.2 11 16 11H46"
      stroke="currentColor"
      stroke-width="1"
      stroke-opacity="0.65"
      stroke-linecap="round"
    />
    <path
      d="M16 24C16 19.5 19.5 16 24 16"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
    />
    <circle cx="15" cy="15" r="2.2" fill="currentColor" />
  </svg>
</template>

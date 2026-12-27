<script setup lang="ts">
withDefaults(
  defineProps<{
    className?: string
  }>(),
  {
    className: 'w-28 h-40',
  },
)
</script>

<template>
  <svg
    :class="className"
    viewBox="0 0 120 176"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- Siluet Gunungan / Kayon Jawa -->
    <path
      d="M60 6C49 24 31 44 21 72C13 94 14 118 22 138L60 154L98 138C106 118 107 94 99 72C89 44 71 24 60 6Z"
      fill="currentColor"
      fill-opacity="0.14"
      stroke="currentColor"
      stroke-width="2"
    />
    <path
      d="M60 18C51 34 37 51 29 74C23 92 24 112 30 128L60 142L90 128C96 112 97 92 91 74C83 51 69 34 60 18Z"
      stroke="currentColor"
      stroke-width="1.2"
      stroke-opacity="0.7"
    />
    <!-- Pohon Hayat & Sulur -->
    <path
      d="M60 32V140M60 54C50 54 44 48 44 40M60 54C70 54 76 48 76 40M60 76C47 76 38 68 38 58M60 76C73 76 82 68 82 58M60 98C46 98 36 90 36 80M60 98C74 98 84 90 84 80"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
    />
    <!-- Gapura & Alas Gunungan -->
    <rect
      x="46"
      y="108"
      width="28"
      height="24"
      rx="3"
      stroke="currentColor"
      stroke-width="1.4"
      fill="currentColor"
      fill-opacity="0.12"
    />
    <path d="M55 132V118C55 115 65 115 65 118V132" stroke="currentColor" stroke-width="1.3" />
    <path d="M56 154H64L62 170H58L56 154Z" fill="currentColor" fill-opacity="0.55" />
    <circle cx="60" cy="30" r="3" fill="currentColor" />
  </svg>
</template>

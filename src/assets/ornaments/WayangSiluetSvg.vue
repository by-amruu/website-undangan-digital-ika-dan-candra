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
    viewBox="0 0 160 250"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- Mahkota / Gelung Supit Urang Khas Wayang Kulit Jawa -->
    <path
      d="M70 36
         C58 28, 52 16, 60 9
         C68 3, 81 7, 84 17
         C86 24, 81 30, 75 31
         C70 32, 66 28, 68 23
         C70 19, 75 19, 77 22"
      stroke="currentColor"
      stroke-width="2.1"
      stroke-linecap="round"
      fill="currentColor"
      fill-opacity="0.16"
    />
    <!-- Sumping (Hiasan Telinga Melengkung ke Belakang) -->
    <path
      d="M66 44C54 40 46 32 45 22C52 24 58 29 63 36"
      fill="currentColor"
      fill-opacity="0.2"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linejoin="round"
    />

    <!-- Profil Wajah Wayang (Hidung Mancung & Dagu Runcing Khas Jawa) + Tubuh -->
    <path
      d="M74 34
         C83 34, 91 39, 93 46
         L104 51 L94 55
         C95 60, 91 64, 85 65
         L82 72
         C92 77, 102 88, 108 102
         L128 134 L121 139 L101 112
         L97 142
         C105 162, 114 186, 120 208
         L101 214 L88 176 L76 214 L58 208
         C64 184, 68 160, 69 138
         L56 108 L32 126 L26 119 L53 96
         C56 84, 62 76, 69 72
         L67 64
         C62 60, 61 52, 65 45
         C67 40, 70 36, 74 34Z"
      fill="currentColor"
      fill-opacity="0.22"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linejoin="round"
    />

    <!-- Detail Mata Wayang (Liyepan / Alus) -->
    <path
      d="M84 48C87 47 90 48 92 50"
      stroke="currentColor"
      stroke-width="1.3"
      stroke-linecap="round"
    />

    <!-- Kalung / Kace & Kelat Bahu (Ornamen Dada & Lengan) -->
    <path
      d="M69 75C76 82 88 82 95 76M66 84C76 92 90 92 98 84"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
      stroke-opacity="0.85"
    />
    <circle cx="82" cy="87" r="2.2" fill="currentColor" />

    <!-- Sabuk / Pending & Kain Jarik Motif Parang -->
    <path
      d="M69 134H97M68 142H98M66 154L96 148M64 166L99 159M62 178L102 170"
      stroke="currentColor"
      stroke-width="1.25"
      stroke-linecap="round"
      stroke-opacity="0.78"
    />

    <!-- Selendang / Sampur Melambai -->
    <path
      d="M68 136C55 150 48 168 46 188C52 184 57 176 61 166"
      stroke="currentColor"
      stroke-width="1.3"
      stroke-linecap="round"
      stroke-opacity="0.72"
    />

    <!-- Tangkai Cempurit & Gapit Bawah -->
    <path
      d="M82 204V244"
      stroke="currentColor"
      stroke-width="2.4"
      stroke-linecap="round"
    />
    <path
      d="M124 136L134 176M29 122L18 164"
      stroke="currentColor"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-opacity="0.65"
    />
  </svg>
</template>

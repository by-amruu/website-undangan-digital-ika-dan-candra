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
    viewBox="0 0 180 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- Puncak Mahkota / Mustaka Gunungan -->
    <path
      d="M90 6L96 20L90 28L84 20L90 6Z"
      fill="currentColor"
      fill-opacity="0.75"
    />
    <circle cx="90" cy="34" r="3.5" fill="currentColor" />

    <!-- Siluet Utama Kayon / Gunungan dengan Lidah Api Halus -->
    <path
      d="M90 14
         C77 32, 62 46, 48 66
         C36 84, 26 106, 20 132
         C15 156, 18 182, 29 204
         L44 212 L90 226 L136 212 L151 204
         C162 182, 165 156, 160 132
         C154 106, 144 84, 132 66
         C118 46, 103 32, 90 14Z"
      fill="currentColor"
      fill-opacity="0.14"
      stroke="currentColor"
      stroke-width="2.2"
      stroke-linejoin="round"
    />

    <!-- Bingkai Dalam Ukiran -->
    <path
      d="M90 28
         C79 44, 66 58, 54 76
         C44 92, 35 112, 30 135
         C26 155, 29 178, 38 196
         L90 214 L142 196
         C151 178, 154 155, 150 135
         C145 112, 136 92, 126 76
         C114 58, 101 44, 90 28Z"
      stroke="currentColor"
      stroke-width="1.3"
      stroke-opacity="0.8"
    />

    <!-- Aksen Lidah Api / Sulur Tepi Kiri & Kanan -->
    <path
      d="M48 72C40 72 36 78 39 84M34 104C26 106 23 114 27 120M25 140C18 144 17 152 22 158M27 176C22 182 23 190 29 194"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
      stroke-opacity="0.7"
    />
    <path
      d="M132 72C140 72 144 78 141 84M146 104C154 106 157 114 153 120M155 140C162 144 163 152 158 158M153 176C158 182 157 190 151 194"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
      stroke-opacity="0.7"
    />

    <!-- Pohon Hayat (Kalpataru) & Dahan Simetris -->
    <path
      d="M90 46V162"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
    />
    <!-- Cabang Atas -->
    <path
      d="M90 66C76 66 67 58 64 49M90 66C104 66 113 58 116 49"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
    />
    <circle cx="63" cy="48" r="2.5" fill="currentColor" fill-opacity="0.85" />
    <circle cx="117" cy="48" r="2.5" fill="currentColor" fill-opacity="0.85" />

    <!-- Cabang Tengah 1 -->
    <path
      d="M90 92C72 92 58 82 52 68M90 92C108 92 122 82 128 68"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
    />
    <path
      d="M70 86C64 92 57 93 52 90M110 86C116 92 123 93 128 90"
      stroke="currentColor"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-opacity="0.75"
    />
    <circle cx="51" cy="67" r="2.8" fill="currentColor" fill-opacity="0.85" />
    <circle cx="129" cy="67" r="2.8" fill="currentColor" fill-opacity="0.85" />

    <!-- Cabang Tengah 2 -->
    <path
      d="M90 118C68 118 51 106 43 92M90 118C112 118 129 106 137 92"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
    />
    <path
      d="M64 114C56 122 48 124 41 120M116 114C124 122 132 124 139 120"
      stroke="currentColor"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-opacity="0.75"
    />

    <!-- Cabang Bawah -->
    <path
      d="M90 144C66 144 48 134 39 122M90 144C114 144 132 134 141 122"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
    />

    <!-- Mahkota Kala / Ornamen Tengah Atas Gapura -->
    <path
      d="M72 154L90 144L108 154L102 162H78L72 154Z"
      fill="currentColor"
      fill-opacity="0.24"
      stroke="currentColor"
      stroke-width="1.3"
      stroke-linejoin="round"
    />
    <circle cx="90" cy="153" r="2.6" fill="currentColor" />

    <!-- Gapura Keraton / Paduraksa -->
    <path
      d="M58 162H122V198H58V162Z"
      fill="currentColor"
      fill-opacity="0.14"
      stroke="currentColor"
      stroke-width="1.5"
    />
    <path
      d="M52 162H128M56 170H124M52 198H128"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
    />
    <!-- Pintu Melengkung Gapura -->
    <path
      d="M78 198V177C78 171 102 171 102 177V198"
      fill="currentColor"
      fill-opacity="0.18"
      stroke="currentColor"
      stroke-width="1.4"
    />
    <path d="M90 173V198" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.7" />

    <!-- Undakan Alas & Tangkai Cempurit -->
    <path
      d="M44 204H136L128 214H52L44 204Z"
      fill="currentColor"
      fill-opacity="0.22"
      stroke="currentColor"
      stroke-width="1.3"
    />
    <path
      d="M84 226H96L93 254H87L84 226Z"
      fill="currentColor"
      fill-opacity="0.65"
    />
  </svg>
</template>

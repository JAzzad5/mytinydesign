<template>
  <span class="logo-sticker" :style="{ '--size': `${size}px` }">
    <!-- Círculo festoneado (muescas como las del hero) -->
    <svg class="sticker-forma" viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50.00 6.00A8.6 8.6 0 0 1 65.05 8.65A8.6 8.6 0 0 1 78.28 16.29A8.6 8.6 0 0 1 88.11 28.00A8.6 8.6 0 0 1 93.33 42.36A8.6 8.6 0 0 1 93.33 57.64A8.6 8.6 0 0 1 88.11 72.00A8.6 8.6 0 0 1 78.28 83.71A8.6 8.6 0 0 1 65.05 91.35A8.6 8.6 0 0 1 50.00 94.00A8.6 8.6 0 0 1 34.95 91.35A8.6 8.6 0 0 1 21.72 83.71A8.6 8.6 0 0 1 11.89 72.00A8.6 8.6 0 0 1 6.67 57.64A8.6 8.6 0 0 1 6.67 42.36A8.6 8.6 0 0 1 11.89 28.00A8.6 8.6 0 0 1 21.72 16.29A8.6 8.6 0 0 1 34.95 8.65A8.6 8.6 0 0 1 50.00 6.00Z"
        fill="#ffffff"
      />
      <circle cx="50" cy="50" r="38" fill="none" class="sticker-puntadas" />
    </svg>
    <img src="/src/assets/logoMyTinyRecortado.png" alt="MyTinyDesign logo" class="sticker-logo" />
  </span>
</template>

<script setup>
defineProps({
  size: { type: Number, default: 120 },
})
</script>

<style scoped>
.logo-sticker {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--size);
  height: var(--size);
  flex-shrink: 0;
}

.sticker-forma {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 4px 6px rgba(139, 90, 143, 0.18));
}

.sticker-puntadas {
  stroke: var(--pink);
  stroke-width: 1.2;
  stroke-dasharray: 3 3;
  opacity: 0.7;
}

.sticker-logo {
  position: relative;
  width: 62%;
  height: auto;
  margin-top: 4%;
}
</style>

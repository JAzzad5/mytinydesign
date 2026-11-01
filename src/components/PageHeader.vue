<template>
  <section class="page-header" :class="`page-header--${color}`">
    <span class="doodle doodle--star">✦</span>
    <span class="doodle doodle--heart">♡</span>
    <span class="doodle doodle--dot"></span>
    <span class="doodle doodle--sparkle">✧</span>

    <div class="page-header-content">
      <span v-if="kicker" class="kicker">{{ kicker }}</span>
      <h1>{{ title }}</h1>
      <p v-if="subtitle">{{ subtitle }}</p>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  kicker: { type: String, default: '' },
  color: { type: String, default: 'pink' }, // pink | lavender | butter
})
</script>

<style scoped>
.page-header {
  --bg: var(--pink-light);
  --accent: var(--pink-strong);
  position: relative;
  background: var(--bg);
  padding: 4rem var(--gutter) 5rem;
  text-align: center;
  overflow: hidden;
}

.page-header--lavender {
  --bg: var(--lavender);
  --accent: var(--plum);
}

.page-header--butter {
  --bg: var(--butter);
  --accent: #e08a3c;
}

/* Muescas inferiores, igual que el hero */
.page-header::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 40px;
  background: radial-gradient(circle at 20px 0, transparent 20px, var(--paper) 20px);
  background-size: 40px 40px;
}

.page-header-content {
  position: relative;
  z-index: 1;
  max-width: 720px;
  margin: 0 auto;
}

.kicker {
  display: inline-block;
  font-family: var(--font-hand);
  font-size: 1.7rem;
  color: var(--accent);
  transform: rotate(-3deg);
}

h1 {
  font-size: clamp(2.2rem, 5vw, 3.2rem);
  color: var(--ink);
  margin: 0.2rem 0 0.6rem;
}

p {
  font-size: 1.15rem;
  color: var(--ink-soft);
}

.doodle {
  position: absolute;
  color: var(--accent);
  opacity: 0.45;
  font-size: 2rem;
  animation: bob 5s ease-in-out infinite;
}

.doodle--star {
  top: 18%;
  left: 10%;
}

.doodle--heart {
  top: 30%;
  right: 12%;
  font-size: 2.4rem;
  animation-delay: -1.5s;
}

.doodle--sparkle {
  bottom: 30%;
  left: 20%;
  animation-delay: -3s;
}

.doodle--dot {
  bottom: 32%;
  right: 22%;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--accent);
  animation-delay: -2s;
}

@keyframes bob {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-10px) rotate(8deg);
  }
}

@media (max-width: 600px) {
  .doodle--sparkle,
  .doodle--dot {
    display: none;
  }
}
</style>

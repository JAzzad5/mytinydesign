<template>
  <div class="home-view">
    <section class="hero-section">
      <!-- Patrón de fondo con íconos -->
      <div class="hero-pattern">
        <PencilIcon class="pattern-icon" style="top: 10%; left: 8%; --rotation: -15deg" />
        <AcademicCapIcon class="pattern-icon" style="top: 20%; right: 12%; --rotation: 20deg" />
        <BookOpenIcon class="pattern-icon" style="top: 60%; left: 15%; --rotation: 10deg" />
        <ScissorsIcon class="pattern-icon" style="top: 70%; right: 18%; --rotation: -25deg" />
        <TagIcon class="pattern-icon" style="top: 35%; left: 5%; --rotation: 15deg" />
        <PencilIcon class="pattern-icon" style="top: 45%; right: 8%; --rotation: -10deg" />
        <PaintBrushIcon class="pattern-icon" style="top: 75%; left: 25%; --rotation: 25deg" />
        <BookOpenIcon class="pattern-icon" style="top: 15%; right: 22%; --rotation: -20deg" />
      </div>

      <div class="hero-content">
        <span class="hero-pill">✿ Papelería creativa · La Ceiba</span>
        <h1>MyTiny Design</h1>
        <p class="tagline">Creaciones únicas en papel para tus momentos especiales</p>
        <p class="subtitle">Cake toppers, invitaciones, diplomas, stickers y mucho más</p>
        <div class="hero-buttons">
          <RouterLink to="/productos" class="btn-cute btn-cute--pink">
            <v-icon size="20">mdi-cake-variant</v-icon> Ver productos
          </RouterLink>
          <a
            href="https://wa.me/50433663733"
            target="_blank"
            rel="noreferrer"
            class="btn-cute btn-cute--white"
          >
            <v-icon size="20">mdi-whatsapp</v-icon> Cotiza tu idea
          </a>
        </div>
      </div>
    </section>

    <section class="que-hacemos paper-dots">
      <div class="section-head">
        <span class="section-kicker">hecho a mano</span>
        <h2 class="section-title">Lo que hacemos</h2>
        <p class="section-sub">Detalles de papel pensados para que cada celebración se vea única</p>
      </div>

      <div class="notes-grid">
        <div
          v-for="item in queHacemos"
          :key="item.titulo"
          class="note"
          :class="`note--${item.color}`"
        >
          <span class="washi" :class="item.washi"></span>
          <div class="note-icon">{{ item.icono }}</div>
          <h3>{{ item.titulo }}</h3>
          <p>{{ item.texto }}</p>
        </div>
      </div>
    </section>

    <section class="destacados">
      <div class="section-head">
        <span class="section-kicker">los favoritos</span>
        <h2 class="section-title">Nuestros productos</h2>
        <p class="section-sub">Algunos de nuestros diseños más queridos</p>
      </div>

      <div v-if="loading" class="cards-grid">
        <v-skeleton-loader v-for="n in 4" :key="n" type="image, heading, text" class="rounded-xl" />
      </div>

      <v-alert
        v-else-if="error"
        type="error"
        variant="tonal"
        class="estado-alert"
        text="No pudimos cargar los productos destacados."
      ></v-alert>

      <div v-else-if="productosDestacados.length === 0" class="estado-vacio">
        <span class="washi washi--mint"></span>
        <v-icon size="56" color="#ff8fad">mdi-gift-outline</v-icon>
        <h3>¡Muy pronto!</h3>
        <p>Estamos preparando nuestros diseños favoritos para mostrártelos aquí.</p>
      </div>

      <div v-else class="cards-grid">
        <ProductCard
          v-for="producto in productosDestacados"
          :key="producto.id"
          :producto="producto"
        />
      </div>

      <div class="destacados-cta">
        <RouterLink to="/productos" class="btn-cute btn-cute--mint">
          Ver todo el catálogo <v-icon size="20">mdi-arrow-right</v-icon>
        </RouterLink>
      </div>
    </section>

    <section class="como-pedir paper-dots">
      <div class="section-head">
        <span class="section-kicker">súper fácil</span>
        <h2 class="section-title">¿Cómo pedir?</h2>
      </div>

      <ol class="pasos">
        <li v-for="(paso, index) in pasos" :key="paso.titulo" class="paso">
          <span class="paso-num">{{ index + 1 }}</span>
          <span class="paso-icon">
            <v-icon size="38">{{ paso.icono }}</v-icon>
          </span>
          <h3>{{ paso.titulo }}</h3>
          <p>{{ paso.texto }}</p>
        </li>
      </ol>
    </section>

    <section class="cta-section">
      <div class="cta-card">
        <span class="washi washi--lavender cta-washi-left"></span>
        <span class="washi washi--butter cta-washi-right"></span>
        <span class="cta-kicker">¿tienes una idea especial?</span>
        <h2>Hagámosla realidad</h2>
        <p>
          Cuéntanos la temática, los colores y la fecha de tu evento, y te ayudamos a diseñarlo.
        </p>
        <div class="hero-buttons">
          <a
            href="https://wa.me/50433663733"
            target="_blank"
            rel="noreferrer"
            class="btn-cute btn-cute--whatsapp"
          >
            <v-icon size="20">mdi-whatsapp</v-icon> Escríbenos
          </a>
          <RouterLink to="/servicios" class="btn-cute btn-cute--white">Ver servicios</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { ref, onMounted } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import { getDestacados } from '../services/firebase'
import {
  PencilIcon,
  AcademicCapIcon,
  BookOpenIcon,
  ScissorsIcon,
  TagIcon,
  PaintBrushIcon,
} from '@heroicons/vue/24/outline'

const queHacemos = [
  {
    icono: '🎂',
    titulo: 'Cake Toppers',
    texto: 'Decoraciones personalizadas para hacer tu pastel único',
    color: 'pink',
    washi: 'washi--mint',
  },
  {
    icono: '💌',
    titulo: 'Invitaciones',
    texto: 'Tarjetas e invitaciones a juego con tu celebración',
    color: 'butter',
    washi: '',
  },
  {
    icono: '🎓',
    titulo: 'Diplomas',
    texto: 'Reconocimientos elegantes para celebrar logros',
    color: 'lavender',
    washi: 'washi--butter',
  },
  {
    icono: '✏️',
    titulo: 'Útiles y stickers',
    texto: 'Etiquetas y sets decorados que hacen el estudio más divertido',
    color: 'mint',
    washi: 'washi--lavender',
  },
]

const pasos = [
  {
    icono: 'mdi-heart-outline',
    titulo: 'Elige',
    texto: 'Explora el catálogo y agrega tus favoritos al carrito.',
  },
  {
    icono: 'mdi-palette-outline',
    titulo: 'Personaliza',
    texto: 'Escribe nombres, colores o la temática que quieres.',
  },
  {
    icono: 'mdi-whatsapp',
    titulo: 'Cotiza',
    texto: 'Envía tu pedido por WhatsApp y confirmamos los detalles.',
  },
  {
    icono: 'mdi-gift-outline',
    titulo: '¡Recibe!',
    texto: 'Preparamos tu pedido con mucho cariño y te lo entregamos.',
  },
]

const productosDestacados = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    productosDestacados.value = (await getDestacados()).slice(0, 8)
  } catch (e) {
    console.error('Error cargando destacados', e)
    error.value = e
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.home-view {
  width: 100%;
}

/* ---------- Hero (menta, muescas e íconos flotantes) ---------- */
.hero-section {
  background: linear-gradient(135deg, #a8e6cf 0%, #7fd9d1 100%);
  padding: 6rem var(--gutter) 8rem;
  text-align: center;
  width: 100%;
  position: relative;
  overflow: hidden;
}

.hero-pattern {
  position: absolute;
  inset: 0;
  opacity: 0.7;
  pointer-events: none;
}

.pattern-icon {
  position: absolute;
  width: 60px;
  height: 60px;
  color: white;
  transform: rotate(var(--rotation, 0deg));
  animation: float 6s ease-in-out infinite;
}

.pattern-icon:nth-child(2n) {
  animation-delay: -2s;
}

.pattern-icon:nth-child(3n) {
  animation-delay: -4s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0) rotate(var(--rotation, 0deg));
  }
  50% {
    transform: translateY(-20px) rotate(var(--rotation, 0deg));
  }
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 820px;
  margin: 0 auto;
}

.hero-section::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 40px;
  background: radial-gradient(circle at 20px 0, transparent 20px, var(--paper) 20px);
  background-size: 40px 40px;
  background-position: 0 0;
}

.hero-pill {
  display: inline-block;
  background: rgba(255, 255, 255, 0.85);
  color: var(--teal);
  font-weight: 700;
  font-size: 0.95rem;
  padding: 0.35rem 1.1rem;
  border-radius: 999px;
  margin-bottom: 1.2rem;
  box-shadow: 0 3px 0 rgba(47, 143, 134, 0.2);
  transform: rotate(-2deg);
}

.hero-content h1 {
  font-size: clamp(2.8rem, 8vw, 4.6rem);
  color: white;
  margin-bottom: 0.8rem;
  font-weight: 800;
  text-shadow:
    3px 3px 0 rgba(47, 143, 134, 0.35),
    0 6px 18px rgba(0, 0, 0, 0.06);
}

.tagline {
  font-family: var(--font-display);
  font-size: clamp(1.2rem, 2.6vw, 1.6rem);
  color: white;
  margin-bottom: 0.4rem;
  font-weight: 600;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.08);
}

.subtitle {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.95);
  margin-bottom: 2.2rem;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

/* ---------- Lo que hacemos ---------- */
.que-hacemos {
  padding: 5rem var(--gutter);
}

.notes-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2.5rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.note {
  --note-bg: var(--pink-light);
  position: relative;
  background: var(--note-bg);
  padding: 2.4rem 1.6rem 2rem;
  border-radius: 6px 6px 24px 6px;
  text-align: center;
  box-shadow: var(--shadow-soft);
  transform: rotate(-2deg);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.note:nth-child(2n) {
  transform: rotate(2deg);
}

.note:hover {
  transform: rotate(0deg) translateY(-6px);
  box-shadow: var(--shadow-pop);
}

.note--butter {
  --note-bg: var(--butter);
}

.note--lavender {
  --note-bg: var(--lavender);
}

.note--mint {
  --note-bg: var(--mint-light);
}

.note-icon {
  font-size: 2.6rem;
  width: 78px;
  height: 78px;
  margin: 0 auto 0.8rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
}

.note h3 {
  font-size: 1.35rem;
  margin-bottom: 0.4rem;
}

.note p {
  color: var(--ink-soft);
  font-size: 0.97rem;
}

/* ---------- Destacados ---------- */
.destacados {
  padding: 5rem var(--gutter);
}

.estado-alert {
  max-width: 560px;
  margin: 0 auto 2rem;
}

.destacados-cta {
  text-align: center;
  margin-top: 3rem;
}

/* ---------- Cómo pedir ---------- */
.como-pedir {
  padding: 5rem var(--gutter);
}

.pasos {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
}

/* Línea punteada que une los pasos */
.pasos::before {
  content: '';
  position: absolute;
  top: 46px;
  left: 12%;
  right: 12%;
  border-top: 3px dashed var(--pink);
  opacity: 0.5;
}

.paso {
  position: relative;
  text-align: center;
  padding: 0 0.5rem;
}

.paso-num {
  position: absolute;
  top: -6px;
  left: calc(50% + 24px);
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--pink-strong);
  color: white;
  font-family: var(--font-display);
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  box-shadow: 0 2px 0 #e24f84;
}

.paso-icon {
  width: 92px;
  height: 92px;
  border-radius: 50%;
  background: white;
  color: var(--teal);
  border: 3px solid var(--mint);
  margin: 0 auto 1rem;
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.paso h3 {
  font-size: 1.35rem;
  margin-bottom: 0.3rem;
}

.paso p {
  color: var(--ink-soft);
}

/* ---------- CTA ---------- */
.cta-section {
  padding: 5rem var(--gutter) 1rem;
}

.cta-card {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  padding: 3.5rem 2rem;
  background: var(--pink-light);
  border-radius: var(--radius-lg);
  border: 3px dashed var(--pink);
  box-shadow: 0 0 0 10px var(--pink-light);
}

.cta-washi-left {
  left: 14%;
  transform: rotate(-8deg);
}

.cta-washi-right {
  left: auto;
  right: 8%;
  transform: rotate(6deg);
}

.cta-kicker {
  font-family: var(--font-hand);
  font-size: 1.8rem;
  color: var(--pink-strong);
}

.cta-card h2 {
  font-size: clamp(1.9rem, 4vw, 2.6rem);
  margin: 0.2rem 0 0.8rem;
}

.cta-card p {
  color: var(--ink-soft);
  font-size: 1.1rem;
  max-width: 560px;
  margin: 0 auto 2rem;
}

/* ---------- Responsive ---------- */
@media (max-width: 960px) {
  .notes-grid,
  .pasos {
    grid-template-columns: repeat(2, 1fr);
  }

  .pasos {
    row-gap: 3rem;
  }

  .pasos::before {
    display: none;
  }
}

@media (max-width: 560px) {
  .hero-section {
    padding: 4rem var(--gutter) 6rem;
  }

  .pattern-icon {
    width: 40px;
    height: 40px;
  }

  .pasos {
    grid-template-columns: 1fr;
  }

  .notes-grid {
    gap: 2rem 1rem;
  }

  .note {
    padding: 1.8rem 0.9rem 1.3rem;
  }

  .note-icon {
    width: 60px;
    height: 60px;
    font-size: 2rem;
  }

  .note h3 {
    font-size: 1.1rem;
  }

  .note p {
    font-size: 0.85rem;
  }

  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }

  .hero-buttons .btn-cute {
    width: 100%;
    max-width: 300px;
  }

  .cta-card {
    padding: 3rem 1.2rem;
  }
}
</style>

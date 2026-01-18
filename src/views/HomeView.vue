<template>
  <div class="home-view">
    <section class="hero-section">
      <!-- Patrón de fondo con íconos -->
      <div class="hero-pattern">
        <PencilIcon class="pattern-icon" style="top: 10%; left: 8%; transform: rotate(-15deg)" />
        <AcademicCapIcon
          class="pattern-icon"
          style="top: 20%; right: 12%; transform: rotate(20deg)"
        />
        <BookOpenIcon class="pattern-icon" style="top: 60%; left: 15%; transform: rotate(10deg)" />
        <ScissorsIcon
          class="pattern-icon"
          style="top: 70%; right: 18%; transform: rotate(-25deg)"
        />
        <TagIcon class="pattern-icon" style="top: 35%; left: 5%; transform: rotate(15deg)" />
        <PencilIcon class="pattern-icon" style="top: 45%; right: 8%; transform: rotate(-10deg)" />
        <PaintBrushIcon
          class="pattern-icon"
          style="top: 75%; left: 25%; transform: rotate(25deg)"
        />
        <BookOpenIcon
          class="pattern-icon"
          style="top: 15%; right: 22%; transform: rotate(-20deg)"
        />
      </div>

      <div class="hero-content">
        <h1>MyTiny Design</h1>
        <p class="tagline">Creaciones únicas en papel para tus momentos especiales</p>
        <p class="subtitle">Cake toppers, diplomas, útiles escolares y mucho más</p>
        <div class="hero-buttons">
          <RouterLink to="/productos" class="btn btn-primary">Ver Productos</RouterLink>
          <RouterLink to="/contacto" class="btn btn-secondary">Contáctanos</RouterLink>
        </div>
      </div>
    </section>

    <section class="featured-section">
      <h2>Lo que hacemos</h2>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">🎂</div>
          <h3>Cake Toppers</h3>
          <p>Decoraciones personalizadas para hacer tu pastel único</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🎓</div>
          <h3>Diplomas</h3>
          <p>Reconocimientos elegantes para celebrar logros</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">✏️</div>
          <h3>Útiles Escolares</h3>
          <p>Sets decorados que hacen el estudio más divertido</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🎉</div>
          <h3>Eventos Especiales</h3>
          <p>Paquetes completos para tus celebraciones</p>
        </div>
      </div>
    </section>

    <section class="productos-preview">
      <h2>Nuestros Productos</h2>
      <p class="section-subtitle">Descubre algunos de nuestros diseños más populares</p>

      <div class="preview-grid">
        <div v-for="producto in productosDestacados" :key="producto.id" class="preview-card">
          <div class="preview-image">
            <img :src="producto.imagen" :alt="producto.nombre" />
          </div>
          <div class="preview-content">
            <h3>{{ producto.nombre }}</h3>
            <p class="preview-price">L{{ producto.precio.toFixed(2) }}</p>
            <p class="preview-description">{{ producto.descripcion }}</p>
          </div>
        </div>
      </div>

      <div class="preview-cta">
        <RouterLink to="/productos" class="btn btn-primary">Ver Todos los Productos</RouterLink>
      </div>
    </section>

    <section class="cta-section">
      <h2>¿Tienes una idea especial?</h2>
      <p>Trabajamos contigo para crear diseños personalizados que hagan realidad tu visión</p>
      <RouterLink to="/servicios" class="btn btn-primary">Conoce nuestros servicios</RouterLink>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { ref } from 'vue'
import {
  PencilIcon,
  AcademicCapIcon,
  BookOpenIcon,
  ScissorsIcon,
  TagIcon,
  PaintBrushIcon,
} from '@heroicons/vue/24/outline'

const productosDestacados = ref([
  {
    id: 1,
    nombre: 'Cake Topper Profesiones',
    descripcion:
      'Personalizado con temática de profesiones. Elaborado con logo de psicología y maestra con manzana.',
    precio: 350.0,
    imagen: '/images/psicologa.jpg',
  },
  {
    id: 2,
    nombre: 'Happy Birthday Personalizado',
    descripcion: 'Cake Topper con marco de foto temático y nombre personalizado.',
    precio: 400.0,
    imagen: '/images/naruto.jpg',
  },
  {
    id: 4,
    nombre: 'Big Hero 6 Cake Topper',
    descripcion: 'Temática de la película Grandes Héroes 6 - Baymax. Perfecto para fans de Disney.',
    precio: 450.0,
    imagen: '/images/bighero.jpg',
  },
  {
    id: 5,
    nombre: 'Honda Civic Racing Topper',
    descripcion: 'Personalizado con modelo de carro Honda Civic. Ideal para amantes de los autos.',
    precio: 500.0,
    imagen: '/images/hondacivic.jpg',
  },
])
</script>

<style scoped>
.home-view {
  width: 100%;
  min-height: 100vh;
  margin: 0;
  padding: 0;
}

.hero-section {
  background: linear-gradient(135deg, #a8e6cf 0%, #7fd9d1 100%);
  padding: 6rem 4rem 8rem 4rem;
  margin: 0;
  text-align: center;
  width: 100%;
  position: relative;
  overflow: visible;
}

.hero-pattern {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0.7;
  pointer-events: none;
}

.pattern-icon {
  position: absolute;
  width: 60px;
  height: 60px;
  color: white;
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
}

.hero-section::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 40px;
  background: radial-gradient(circle at 20px 0, transparent 20px, white 20px);
  background-size: 40px 40px;
  background-position: 0 0;
}

.hero-content h1 {
  font-size: 3.5rem;
  color: white;
  margin-bottom: 1rem;
  font-weight: 800;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
}

.tagline {
  font-size: 1.5rem;
  color: white;
  margin-bottom: 0.5rem;
  font-weight: 600;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}

.subtitle {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.95);
  margin-bottom: 2rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 1rem 2.5rem;
  border-radius: 25px;
  font-size: 1.1rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-block;
}

.btn-primary {
  background: linear-gradient(135deg, #ff6b9d 0%, #ff8fad 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(255, 107, 157, 0.3);
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(255, 107, 157, 0.4);
}

.btn-secondary {
  background: white;
  color: #ff6b9d;
  border: 2px solid white;
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.9);
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(255, 255, 255, 0.4);
}

.featured-section {
  padding: 5rem 4rem;
  width: 100%;
}

.featured-section h2 {
  text-align: center;
  font-size: 2.5rem;
  color: #ff6b9d;
  margin-bottom: 3rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 3rem;
  max-width: 1400px;
  margin: 0 auto;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 4px 15px rgba(255, 107, 157, 0.1);
  text-align: center;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(255, 107, 157, 0.2);
}

.feature-icon {
  font-size: 3.5rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  color: #ff6b9d;
  font-size: 1.4rem;
  margin-bottom: 0.8rem;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
}

.cta-section {
  background: linear-gradient(135deg, #ffe4f0 0%, #ffd4e5 100%);
  padding: 5rem 4rem;
  text-align: center;
  margin: 5rem 4rem;
  border-radius: 30px;
}

.cta-section h2 {
  font-size: 2.5rem;
  color: #ff6b9d;
  margin-bottom: 1rem;
}

.cta-section p {
  font-size: 1.2rem;
  color: #ff8fad;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.productos-preview {
  padding: 5rem 4rem;
  width: 100%;
  background: #fafafa;
}

.productos-preview h2 {
  text-align: center;
  font-size: 2.5rem;
  color: #ff6b9d;
  margin-bottom: 1rem;
}

.section-subtitle {
  text-align: center;
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 3rem;
}

.preview-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto 3rem auto;
}

.preview-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(255, 107, 157, 0.1);
  transition: all 0.3s ease;
}

.preview-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(255, 107, 157, 0.2);
}

.preview-image {
  width: 100%;
  height: 250px;
  overflow: hidden;
  background: #f5f5f5;
}

.preview-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.preview-content {
  padding: 1.5rem;
}

.preview-content h3 {
  color: #333;
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  min-height: 2.4em;
}

.preview-price {
  color: #ff6b9d;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.preview-description {
  color: #666;
  font-size: 0.9rem;
  line-height: 1.5;
  min-height: 4em;
}

.preview-cta {
  text-align: center;
}

@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.5rem;
  }

  .tagline {
    font-size: 1.2rem;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .preview-grid {
    grid-template-columns: 1fr;
  }

  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }

  .btn {
    width: 100%;
    max-width: 300px;
  }
}
</style>


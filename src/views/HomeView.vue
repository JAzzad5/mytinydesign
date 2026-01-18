<template>
  <div class="home-view">
    <section class="hero-section">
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

    <section class="cta-section">
      <h2>¿Tienes una idea especial?</h2>
      <p>Trabajamos contigo para crear diseños personalizados que hagan realidad tu visión</p>
      <RouterLink to="/servicios" class="btn btn-primary">Conoce nuestros servicios</RouterLink>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.home-view {
  min-height: 100vh;
}

.hero-section {
  background: linear-gradient(135deg, #ffd4e5 0%, #e6d5f5 50%, #f5e6ff 100%);
  padding: 6rem 2rem;
  text-align: center;
  border-radius: 0 0 50px 50px;
}

.hero-content h1 {
  font-size: 3.5rem;
  color: #8b5a8f;
  margin-bottom: 1rem;
  font-weight: 800;
}

.tagline {
  font-size: 1.5rem;
  color: #a67ba5;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.subtitle {
  font-size: 1.1rem;
  color: #b88bb8;
  margin-bottom: 2rem;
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
  background: linear-gradient(135deg, #c4a3d1 0%, #e6d5f5 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(139, 90, 143, 0.4);
}

.btn-secondary {
  background: white;
  color: #8b5a8f;
  border: 2px solid #e6d5f5;
}

.btn-secondary:hover {
  background: #fff5fa;
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(139, 90, 143, 0.2);
}

.featured-section {
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.featured-section h2 {
  text-align: center;
  font-size: 2.5rem;
  color: #8b5a8f;
  margin-bottom: 3rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 4px 15px rgba(139, 90, 143, 0.1);
  text-align: center;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(139, 90, 143, 0.2);
}

.feature-icon {
  font-size: 3.5rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  color: #8b5a8f;
  font-size: 1.4rem;
  margin-bottom: 0.8rem;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
}

.cta-section {
  background: linear-gradient(135deg, #e6d5f5 0%, #ffd4e5 100%);
  padding: 4rem 2rem;
  text-align: center;
  margin: 4rem 2rem;
  border-radius: 30px;
}

.cta-section h2 {
  font-size: 2.5rem;
  color: #8b5a8f;
  margin-bottom: 1rem;
}

.cta-section p {
  font-size: 1.2rem;
  color: #a67ba5;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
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


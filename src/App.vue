<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div id="app">
    <nav class="main-nav">
      <div class="nav-container">
        <RouterLink to="/" class="logo">
          <span class="logo-text">MyTiny</span>
          <span class="logo-subtext">Design</span>
        </RouterLink>

        <div class="nav-links">
          <RouterLink to="/">Inicio</RouterLink>
          <RouterLink to="/productos">Productos</RouterLink>
          <RouterLink to="/servicios">Servicios</RouterLink>
          <RouterLink to="/contacto">Contacto</RouterLink>
        </div>
      </div>
    </nav>

    <main>
      <RouterView />
    </main>

    <footer class="main-footer">
      <div class="footer-content">
        <div class="footer-section">
          <h3>MyTiny Design</h3>
          <p>Creaciones únicas en papel para tus momentos especiales</p>
        </div>
        <div class="footer-section">
          <h4>Enlaces</h4>
          <RouterLink to="/">Inicio</RouterLink>
          <RouterLink to="/productos">Productos</RouterLink>
          <RouterLink to="/servicios">Servicios</RouterLink>
          <RouterLink to="/contacto">Contacto</RouterLink>
        </div>
        <div class="footer-section">
          <h4>Síguenos</h4>
          <p>Facebook | Instagram | WhatsApp</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 MyTiny Design. Todos los derechos reservados.</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-nav {
  background: linear-gradient(135deg, #ffd4e5 0%, #e6d5f5 100%);
  padding: 1rem 0;
  box-shadow: 0 2px 10px rgba(139, 90, 143, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.logo-text {
  font-size: 1.8rem;
  font-weight: 800;
  color: #8b5a8f;
  line-height: 1;
}

.logo-subtext {
  font-size: 0.9rem;
  color: #a67ba5;
  font-weight: 600;
  letter-spacing: 2px;
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-links a {
  color: #8b5a8f;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  padding: 0.5rem 1rem;
  border-radius: 20px;
}

.nav-links a:hover {
  background: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
}

.nav-links a.router-link-active {
  background: white;
  color: #8b5a8f;
  box-shadow: 0 2px 8px rgba(139, 90, 143, 0.2);
}

main {
  flex: 1;
}

.main-footer {
  background: linear-gradient(135deg, #8b5a8f 0%, #a67ba5 100%);
  color: white;
  padding: 3rem 2rem 1rem;
  margin-top: 4rem;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer-section h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.footer-section h4 {
  font-size: 1.2rem;
  margin-bottom: 1rem;
}

.footer-section p {
  opacity: 0.9;
  line-height: 1.6;
}

.footer-section a {
  display: block;
  color: white;
  text-decoration: none;
  opacity: 0.9;
  margin: 0.5rem 0;
  transition: opacity 0.3s ease;
}

.footer-section a:hover {
  opacity: 1;
  text-decoration: underline;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 1rem;
  text-align: center;
}

.footer-bottom p {
  opacity: 0.8;
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .nav-container {
    flex-direction: column;
    gap: 1rem;
  }

  .nav-links {
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.8rem;
  }

  .nav-links a {
    font-size: 0.9rem;
    padding: 0.4rem 0.8rem;
  }

  .footer-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
}
</style>

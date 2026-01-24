<script setup>
import { RouterLink, RouterView } from 'vue-router'
import CartDrawer from './components/CartDrawer.vue'
import { useCartStore } from './stores/cart'

const cartStore = useCartStore()
</script>

<template>
  <v-app>
    <div id="app">
      <!-- Barra superior con contacto y redes sociales -->
      <div class="top-bar">
        <div class="top-bar-container">
          <div class="contact-info">
            <span class="contact-item">
              <v-icon size="small">mdi-phone</v-icon>
              +504 3366-3733
            </span>
            <span class="contact-item">
              <v-icon size="small">mdi-map-marker</v-icon>
              La Ceiba, Atlántida, Honduras
            </span>
          </div>
          <div class="social-links">
            <a
              href="https://www.tiktok.com/@mytinydesign"
              target="_blank"
              rel="noreferrer"
              class="social-link"
            >
              <v-icon>mdi-music-note</v-icon>
            </a>
            <a
              href="https://www.instagram.com/my_tinydesign/"
              target="_blank"
              rel="noreferrer"
              class="social-link"
            >
              <v-icon>mdi-instagram</v-icon>
            </a>
            <a href="#" class="social-link">
              <v-icon>mdi-camera</v-icon>
            </a>
            <a
              href="https://wa.me/50433663733"
              target="_blank"
              rel="noreferrer"
              class="social-link"
            >
              <v-icon>mdi-whatsapp</v-icon>
            </a>
          </div>
        </div>
      </div>

      <!-- Navegación principal -->
      <nav class="main-nav">
        <div class="nav-container">
          <RouterLink to="/" class="logo">
            <img src="/src/assets/logoMyTiny.png" alt="MyTinyDesign logo" class="logo-img" />
            <div class="logo-text-group"></div>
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

      <!-- Carrito de compras -->
      <CartDrawer />

      <!-- Botón flotante del carrito -->
      <v-btn
        class="cart-fab"
        style="background: linear-gradient(135deg, #a8e6cf 0%, #7fd9d1 100%)"
        size="large"
        icon
        elevation="8"
        @click="cartStore.toggleCart"
      >
        <v-badge
          :content="cartStore.totalItems"
          :model-value="cartStore.totalItems > 0"
          color="#ff6b9d"
        >
          <v-icon color="white">mdi-cart</v-icon>
        </v-badge>
      </v-btn>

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
            <p>Tiktok | Instagram | WhatsApp</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2026 MyTiny Design. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  </v-app>
</template>

<style scoped>
#app {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
}

/* Barra superior rosa */
.top-bar {
  background: linear-gradient(135deg, #ff8fad 0%, #ffb3c6 100%);
  color: white;
  padding: 0.7rem 0;
  width: 100%;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

.top-bar-container {
  width: 100%;
  padding: 0 4rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.contact-info {
  display: flex;
  gap: 2rem;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  color: white;
  text-decoration: none;
  transition: transform 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.social-link:hover {
  transform: scale(1.2);
}

/* Navegación blanca */
.main-nav {
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  margin: 0;
}

.nav-container {
  width: 100%;
  padding: 0 4rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-img {
  width: 100px;
  height: 100px;
  object-fit: cover;
}

.logo-text-group {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.logo-text {
  font-size: 1.8rem;
  font-weight: 800;
  color: #ff6b9d;
  line-height: 1;
}

.logo-subtext {
  font-size: 0.9rem;
  color: #ff8fad;
  font-weight: 600;
  letter-spacing: 2px;
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-links a {
  color: #333;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  padding: 0.5rem 1rem;
  border-radius: 5px;
}

.nav-links a:hover {
  color: #ff6b9d;
  background: rgba(255, 107, 157, 0.1);
}

.nav-links a.router-link-active {
  color: #ff6b9d;
  position: relative;
}

.nav-links a.router-link-active::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 3px;
  background: #ff6b9d;
  border-radius: 2px;
}

main {
  flex: 1;
  width: 100%;
  margin: 0;
  padding: 0;
}

.main-footer {
  background: linear-gradient(135deg, #ff6b9d 0%, #ff8fad 100%);
  color: white;
  padding: 3rem 2rem 1rem;
  margin-top: 4rem;
}

.footer-content {
  width: 100%;
  padding: 0 4rem;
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

.cart-fab {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 1000;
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

<script setup>
import { ref, computed, watch } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { useDisplay } from 'vuetify'
import CartDrawer from './components/CartDrawer.vue'
import LogoSticker from './components/LogoSticker.vue'
import { useCartStore } from './stores/cart'

const cartStore = useCartStore()
const route = useRoute()
const menuOpen = ref(false)
const { width } = useDisplay()

// El sticker cuelga por debajo de la barra
const logoSize = computed(() => (width.value <= 860 ? 92 : 118))

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/productos', label: 'Productos' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/contacto', label: 'Contacto' },
]

const redes = [
  { href: 'https://www.tiktok.com/@my_tinydesigns', icono: 'mdi-music-note', label: 'TikTok' },
  {
    href: 'https://www.instagram.com/my_tinydesigns/',
    icono: 'mdi-instagram',
    label: 'Instagram',
  },
  { href: 'https://wa.me/50433663733', icono: 'mdi-whatsapp', label: 'WhatsApp' },
]

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)
</script>

<template>
  <v-app>
    <div id="app">
      <!-- Navegación principal -->
      <nav class="main-nav">
        <div class="nav-container">
          <RouterLink to="/" class="logo" aria-label="Inicio">
            <LogoSticker :size="logoSize" class="logo-img" />
          </RouterLink>

          <div class="nav-links" :class="{ open: menuOpen }">
            <RouterLink v-for="link in links" :key="link.to" :to="link.to">
              {{ link.label }}
            </RouterLink>
            <div class="menu-social">
              <a
                v-for="red in redes"
                :key="red.label"
                :href="red.href"
                target="_blank"
                rel="noreferrer"
                :aria-label="red.label"
              >
                <v-icon size="20">{{ red.icono }}</v-icon>
              </a>
            </div>
          </div>

          <div class="nav-actions">
            <a
              v-for="red in redes"
              :key="red.label"
              :href="red.href"
              target="_blank"
              rel="noreferrer"
              class="nav-social"
              :aria-label="red.label"
            >
              <v-icon size="20">{{ red.icono }}</v-icon>
            </a>
            <button class="nav-cart" aria-label="Abrir carrito" @click="cartStore.toggleCart">
              <v-badge
                :content="cartStore.totalItems"
                :model-value="cartStore.totalItems > 0"
                color="#ff6b9d"
              >
                <v-icon>mdi-shopping-outline</v-icon>
              </v-badge>
            </button>
            <button
              class="nav-toggle"
              :aria-expanded="menuOpen"
              aria-label="Menú"
              @click="menuOpen = !menuOpen"
            >
              <v-icon>{{ menuOpen ? 'mdi-close' : 'mdi-menu' }}</v-icon>
            </button>
          </div>
        </div>
      </nav>

      <main>
        <RouterView />
      </main>

      <!-- Carrito de compras -->
      <CartDrawer />

      <!-- Botón flotante del carrito -->
      <button class="cart-fab" aria-label="Abrir carrito" @click="cartStore.toggleCart">
        <v-badge
          :content="cartStore.totalItems"
          :model-value="cartStore.totalItems > 0"
          color="#ff6b9d"
        >
          <v-icon color="white" size="26">mdi-shopping</v-icon>
        </v-badge>
      </button>

      <footer class="main-footer">
        <div class="footer-content">
          <div class="footer-section footer-brand">
            <LogoSticker :size="120" class="footer-logo" />
            <p>Creaciones únicas en papel para tus momentos especiales.</p>
            <p class="footer-hand">hecho a mano con amor ♡</p>
          </div>
          <div class="footer-section">
            <h4>Enlaces</h4>
            <RouterLink v-for="link in links" :key="link.to" :to="link.to">
              {{ link.label }}
            </RouterLink>
          </div>
          <div class="footer-section">
            <h4>Contacto</h4>
            <a
              href="https://wa.me/50433663733"
              target="_blank"
              rel="noreferrer"
              class="footer-dato"
            >
              <v-icon size="18">mdi-phone-outline</v-icon> +504 3366-3733
            </a>
            <p class="footer-dato">
              <v-icon size="18">mdi-map-marker-outline</v-icon> La Ceiba, Atlántida, Honduras
            </p>
            <div class="footer-social mt-3">
              <a
                v-for="red in redes"
                :key="red.label"
                :href="red.href"
                target="_blank"
                rel="noreferrer"
                :aria-label="red.label"
              >
                <v-icon>{{ red.icono }}</v-icon>
              </a>
            </div>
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
}

/* Navegación */
.main-nav {
  background: rgba(255, 224, 234, 0.95);
  backdrop-filter: blur(8px);
  border-bottom: 2px dashed rgba(255, 143, 173, 0.55);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0.3rem var(--gutter);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.logo {
  display: flex;
  align-self: flex-start;
  margin-top: 0.2rem;
  margin-bottom: -46px;
  position: relative;
  z-index: 2;
}

.logo-img {
  transform: rotate(-6deg);
  transition: transform 0.3s ease;
}

.logo:hover .logo-img {
  transform: rotate(4deg) scale(1.05);
}

.nav-links {
  display: flex;
  gap: 0.4rem;
  background: white;
  padding: 0.35rem;
  border-radius: 999px;
  box-shadow: var(--shadow-soft);
}

.nav-links a {
  color: var(--ink);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1.05rem;
  padding: 0.4rem 1.2rem;
  border-radius: 999px;
  transition: all 0.2s ease;
}

.nav-links a:hover {
  color: var(--pink-strong);
  background: var(--pink-light);
}

.nav-links a.router-link-exact-active {
  color: white;
  background: var(--pink-strong);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.nav-cart,
.nav-toggle {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: none;
  background: var(--mint-light);
  color: var(--teal);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.nav-cart:hover,
.nav-toggle:hover {
  transform: scale(1.08);
}

.nav-toggle {
  display: none;
  background: white;
  color: var(--pink-strong);
}

.nav-cart {
  background: var(--pink-strong);
  color: white;
  box-shadow: 0 3px 0 #e24f84;
}

.nav-social {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: white;
  color: var(--pink-strong);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
}

.nav-social:hover {
  transform: translateY(-2px) rotate(-8deg);
  background: var(--pink-strong);
  color: white;
}

.menu-social {
  display: none;
}

.footer-dato {
  display: flex !important;
  align-items: center;
  gap: 0.4rem;
}

main {
  flex: 1;
  width: 100%;
}

/* Footer con borde festoneado */
.main-footer {
  position: relative;
  background: var(--mint-light);
  color: var(--ink);
  padding: 4rem var(--gutter) 1.5rem;
  margin-top: 5rem;
}

.main-footer::before {
  content: '';
  position: absolute;
  top: -20px;
  left: 0;
  right: 0;
  height: 20px;
  background: radial-gradient(circle at 20px 20px, var(--mint-light) 20px, transparent 20.5px);
  background-size: 40px 20px;
  background-repeat: repeat-x;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto 2rem;
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 2.5rem;
}

.footer-logo {
  transform: rotate(-6deg);
  margin-bottom: 0.5rem;
}

.footer-section h4 {
  font-size: 1.3rem;
  margin-bottom: 0.8rem;
  color: var(--teal);
}

.footer-section p {
  color: var(--ink-soft);
}

.footer-hand {
  font-family: var(--font-hand);
  font-size: 1.5rem;
  color: var(--pink-strong) !important;
  margin-top: 0.3rem;
}

.footer-section a {
  display: block;
  color: var(--ink);
  margin: 0.35rem 0;
  font-weight: 600;
}

.footer-section a:hover {
  color: var(--pink-strong);
  transform: translateX(4px);
}

.footer-social {
  display: flex;
  gap: 0.6rem;
}

.footer-social a {
  width: 42px;
  height: 42px;
  margin: 0;
  border-radius: 50%;
  background: white;
  color: var(--teal);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-soft);
}

.footer-social a:hover {
  transform: translateY(-3px) rotate(-6deg);
  color: var(--pink-strong);
}

.footer-bottom {
  border-top: 2px dashed rgba(47, 143, 134, 0.25);
  padding-top: 1.2rem;
  text-align: center;
  max-width: 1200px;
  margin: 0 auto;
}

.footer-bottom p {
  color: var(--ink-soft);
  font-size: 0.9rem;
}

/* Botón flotante del carrito */
.cart-fab {
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  z-index: 1000;
  width: 62px;
  height: 62px;
  border-radius: 50%;
  border: 4px solid white;
  background: linear-gradient(135deg, var(--mint) 0%, var(--turquoise) 100%);
  box-shadow: var(--shadow-pop);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.cart-fab:hover {
  transform: scale(1.08) rotate(-8deg);
}

@media (max-width: 860px) {
  .nav-toggle {
    display: flex;
  }

  .nav-cart,
  .nav-social {
    display: none;
  }

  .menu-social {
    display: flex;
    justify-content: center;
    gap: 0.6rem;
    padding-top: 0.5rem;
    margin-top: 0.3rem;
    border-top: 2px dashed var(--pink-light);
  }

  .menu-social a {
    width: 40px;
    height: 40px;
    padding: 0;
    border-radius: 50%;
    background: var(--pink-light);
    color: var(--pink-strong);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .footer-dato {
    justify-content: center;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 100%;
    left: var(--gutter);
    right: var(--gutter);
    flex-direction: column;
    border-radius: var(--radius);
    padding: 0.6rem;
    margin-top: 0.4rem;
  }

  .nav-links.open {
    display: flex;
  }

  .nav-links a {
    text-align: center;
  }

  .logo {
    margin-bottom: -38px;
  }

  .footer-content {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .footer-social {
    justify-content: center;
  }
}
</style>

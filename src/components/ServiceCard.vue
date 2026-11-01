<template>
  <article class="service-card">
    <span class="washi washi--lavender"></span>

    <div class="service-image" @click="showDetails = true">
      <img v-if="portada" :src="portada" :alt="servicio.nombre" loading="lazy" />
      <div v-else class="sin-imagen">
        <v-icon size="52" color="#b998d6">mdi-palette-outline</v-icon>
      </div>
      <span v-if="conDescuento" class="sticker">¡Oferta!</span>
      <a
        v-if="servicio.instagramUrl"
        :href="servicio.instagramUrl"
        target="_blank"
        rel="noreferrer"
        class="instagram-badge"
        aria-label="Ver en Instagram"
        @click.stop
      >
        <v-icon size="small">mdi-instagram</v-icon>
      </a>
    </div>

    <div class="service-body">
      <h3>{{ servicio.nombre }}</h3>
      <p class="descripcion">{{ servicio.descripcion }}</p>

      <div class="price-section">
        <span class="desde">desde</span>
        <span class="precio">{{ formatearPrecio(precioFinal) }}</span>
        <span v-if="conDescuento" class="precio-original">
          {{ formatearPrecio(servicio.precio) }}
        </span>
      </div>

      <div v-if="entrega || servicio.pedidoMinimo > 1" class="chips">
        <span v-if="entrega" class="mini-chip mini-chip--mint">
          <v-icon size="14">mdi-clock-outline</v-icon> {{ entrega }}
        </span>
        <span v-if="servicio.pedidoMinimo > 1" class="mini-chip mini-chip--pink">
          Mín. {{ servicio.pedidoMinimo }}
        </span>
      </div>

      <div class="acciones">
        <button class="btn-detalles" @click="showDetails = true">Ver detalles</button>
        <button class="btn-consultar" @click="consultar">
          <v-icon size="18">mdi-chat-outline</v-icon> Consultar
        </button>
      </div>
    </div>

    <ItemDetailDialog v-model="showDetails" :item="servicio" es-servicio @add="addFromDialog" />
  </article>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCartStore } from '../stores/cart'
import ItemDetailDialog from './ItemDetailDialog.vue'
import {
  calcularPrecioFinal,
  tieneDescuento,
  formatearEntrega,
  formatearPrecio,
} from '../utils/catalogo'

const cartStore = useCartStore()

const props = defineProps({
  servicio: {
    type: Object,
    required: true,
  },
})

const showDetails = ref(false)

const portada = computed(() => props.servicio.imagenes?.[0]?.url || '')
const precioFinal = computed(() => calcularPrecioFinal(props.servicio))
const conDescuento = computed(() => tieneDescuento(props.servicio))
const entrega = computed(() =>
  formatearEntrega(props.servicio.entregaDiasMin, props.servicio.entregaDiasMax),
)

const consultar = () => {
  cartStore.addToCart(props.servicio)
  cartStore.openCart()
}

const addFromDialog = () => {
  showDetails.value = false
  consultar()
}
</script>

<style scoped>
.service-card {
  position: relative;
  background: var(--card);
  border-radius: var(--radius-lg);
  padding: 14px;
  box-shadow: var(--shadow-soft);
  border: 2px solid var(--lavender);
  display: flex;
  flex-direction: column;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.service-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-pop);
}

.service-image {
  position: relative;
  aspect-ratio: 16 / 10;
  border-radius: 20px;
  overflow: hidden;
  background: linear-gradient(135deg, var(--pink-light) 0%, var(--lavender) 100%);
  cursor: pointer;
}

.service-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.service-card:hover .service-image img {
  transform: scale(1.05);
}

.sin-imagen {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sticker {
  position: absolute;
  top: 12px;
  right: 12px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.85rem;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  border: 2px solid white;
  background: var(--pink-strong);
  color: white;
  transform: rotate(6deg);
}

.instagram-badge {
  position: absolute;
  bottom: 12px;
  left: 12px;
  width: 34px;
  height: 34px;
  background: rgba(255, 255, 255, 0.95);
  color: #e4405f;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: all 0.2s ease;
}

.instagram-badge:hover {
  background: #e4405f;
  color: white;
}

.service-body {
  padding: 1.1rem 0.6rem 0.4rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.service-body h3 {
  color: var(--plum);
  font-size: 1.45rem;
  margin-bottom: 0.4rem;
}

.descripcion {
  color: var(--ink-soft);
  font-size: 0.97rem;
  line-height: 1.6;
  margin-bottom: 0.9rem;
}

.price-section {
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 0.4rem;
}

.desde {
  font-family: var(--font-hand);
  font-size: 1.35rem;
  color: var(--pink-strong);
}

.precio {
  font-family: var(--font-display);
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--plum);
}

.precio-original {
  font-size: 0.95rem;
  color: var(--ink-soft);
  text-decoration: line-through;
}

.chips {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.5rem;
}

.mini-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8rem;
  font-weight: 700;
  padding: 0.15rem 0.65rem;
  border-radius: 999px;
}

.mini-chip--mint {
  background: var(--mint-light);
  color: var(--teal);
}

.mini-chip--pink {
  background: var(--pink-light);
  color: var(--pink-strong);
}

.acciones {
  display: flex;
  gap: 0.6rem;
  margin-top: auto;
  padding-top: 1.2rem;
}

.btn-detalles,
.btn-consultar {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.65rem 1rem;
  border-radius: 999px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-detalles {
  background: white;
  color: var(--plum);
  border: 2px dashed var(--lavender-dark);
}

.btn-detalles:hover {
  background: var(--lavender);
  border-style: solid;
}

.btn-consultar {
  background: var(--plum);
  color: white;
  border: none;
  box-shadow: 0 3px 0 #6a4170;
}

.btn-consultar:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 0 #6a4170;
}
</style>

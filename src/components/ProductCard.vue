<template>
  <article class="product-card">
    <span class="washi" :class="washiClass"></span>

    <div class="product-image" @click="showDetails = true">
      <img v-if="portada" :src="portada" :alt="producto.nombre" loading="lazy" />
      <div v-else class="sin-imagen">
        <v-icon size="48" color="#ff8fad">mdi-cake-variant-outline</v-icon>
      </div>
      <span v-if="conDescuento" class="sticker sticker--oferta">¡Oferta!</span>
      <span v-else-if="producto.destacado" class="sticker sticker--fav">♡ Favorito</span>
      <a
        v-if="producto.instagramUrl"
        :href="producto.instagramUrl"
        target="_blank"
        rel="noreferrer"
        class="instagram-badge"
        aria-label="Ver en Instagram"
        @click.stop
      >
        <v-icon size="small">mdi-instagram</v-icon>
      </a>
    </div>

    <div class="product-info">
      <span v-if="producto.categoria" class="categoria">{{ producto.categoria }}</span>
      <h3>{{ producto.nombre }}</h3>

      <div class="price-section">
        <span class="precio">{{ formatearPrecio(precioFinal) }}</span>
        <span v-if="conDescuento" class="precio-original">
          {{ formatearPrecio(producto.precio) }}
        </span>
      </div>

      <div v-if="entrega || producto.pedidoMinimo > 1" class="chips">
        <span v-if="entrega" class="mini-chip mini-chip--mint">
          <v-icon size="14">mdi-clock-outline</v-icon> {{ entrega }}
        </span>
        <span v-if="producto.pedidoMinimo > 1" class="mini-chip mini-chip--lavender">
          Mín. {{ producto.pedidoMinimo }}
        </span>
      </div>

      <div class="acciones">
        <button class="btn-detalles" @click="showDetails = true">Ver detalles</button>
        <button class="btn-add" aria-label="Agregar al carrito" @click="addToCart">
          <v-icon size="20">mdi-cart-plus</v-icon>
        </button>
      </div>
    </div>

    <ItemDetailDialog v-model="showDetails" :item="producto" @add="addFromDialog" />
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
  producto: {
    type: Object,
    required: true,
  },
})

const showDetails = ref(false)

const washis = ['', 'washi--mint', 'washi--lavender', 'washi--butter']
// Color de cinta estable por producto
const washiClass = computed(() => {
  const id = String(props.producto.id || props.producto.nombre || '')
  const hash = [...id].reduce((acc, c) => acc + c.charCodeAt(0), 0)
  return washis[hash % washis.length]
})

const portada = computed(() => props.producto.imagenes?.[0]?.url || '')
const precioFinal = computed(() => calcularPrecioFinal(props.producto))
const conDescuento = computed(() => tieneDescuento(props.producto))
const entrega = computed(() =>
  formatearEntrega(props.producto.entregaDiasMin, props.producto.entregaDiasMax),
)

const addToCart = () => {
  cartStore.addToCart(props.producto)
  cartStore.openCart()
}

const addFromDialog = () => {
  showDetails.value = false
  addToCart()
}
</script>

<style scoped>
/* Tarjeta tipo polaroid con cinta washi */
.product-card {
  position: relative;
  background: var(--card);
  padding: 12px 12px 18px;
  border-radius: 6px;
  box-shadow: var(--shadow-soft);
  display: flex;
  flex-direction: column;
  transform: rotate(-1deg);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.product-card:nth-child(2n) {
  transform: rotate(1.2deg);
}

.product-card:nth-child(3n) {
  transform: rotate(-0.4deg);
}

.product-card:hover {
  transform: rotate(0deg) translateY(-6px);
  box-shadow: var(--shadow-pop);
}

.product-image {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: 4px;
  overflow: hidden;
  background: var(--pink-light);
  cursor: pointer;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.sin-imagen {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(rgba(255, 143, 173, 0.25) 2px, transparent 2.5px) 0 0 / 16px 16px;
}

/* Sticker redondo */
.sticker {
  position: absolute;
  top: 10px;
  right: 10px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.85rem;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  border: 2px solid white;
  transform: rotate(6deg);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.sticker--oferta {
  background: var(--pink-strong);
  color: white;
}

.sticker--fav {
  background: var(--butter);
  color: #b36b1f;
}

.instagram-badge {
  position: absolute;
  bottom: 10px;
  left: 10px;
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
  transform: scale(1.1);
}

.product-info {
  padding: 0.9rem 0.4rem 0;
  text-align: center;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.categoria {
  font-family: var(--font-hand);
  font-size: 1.25rem;
  color: var(--pink-strong);
  line-height: 1;
}

.product-info h3 {
  color: var(--ink);
  font-size: 1.2rem;
  margin: 0.2rem 0 0.4rem;
}

.price-section {
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 0.5rem;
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

.mini-chip--lavender {
  background: var(--lavender);
  color: var(--plum);
}

.acciones {
  display: flex;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 1rem;
}

.btn-detalles {
  flex: 1;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
  padding: 0.55rem 1rem;
  border-radius: 999px;
  border: 2px dashed var(--pink);
  background: white;
  color: var(--pink-strong);
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-detalles:hover {
  background: var(--pink-light);
  border-style: solid;
}

.btn-add {
  width: 46px;
  height: 46px;
  flex-shrink: 0;
  border-radius: 50%;
  border: none;
  background: var(--pink-strong);
  color: white;
  box-shadow: 0 3px 0 #e24f84;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.btn-add:hover {
  transform: scale(1.1) rotate(-8deg);
}
</style>

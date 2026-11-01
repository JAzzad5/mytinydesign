<template>
  <v-dialog
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
    max-width="760"
    scrollable
  >
    <v-card class="detalle-card">
      <button class="cerrar" aria-label="Cerrar" @click="emit('update:modelValue', false)">
        <v-icon>mdi-close</v-icon>
      </button>

      <v-card-text class="pa-0">
        <div class="galeria">
          <template v-if="item.imagenes.length">
            <v-carousel
              v-model="actual"
              :height="alturaGaleria"
              :show-arrows="item.imagenes.length > 1 ? 'hover' : false"
              hide-delimiters
              color="white"
            >
              <v-carousel-item
                v-for="(img, index) in item.imagenes"
                :key="img.path || img.url || index"
              >
                <!-- Imagen completa sin recortar, sobre un fondo difuminado de sí misma -->
                <div class="slide">
                  <div class="slide-fondo" :style="{ backgroundImage: `url(${img.url})` }"></div>
                  <img
                    :src="img.url"
                    :alt="`${item.nombre} ${index + 1}`"
                    class="slide-img"
                    decoding="async"
                  />
                </div>
              </v-carousel-item>
            </v-carousel>

            <div v-if="item.imagenes.length > 1" class="miniaturas">
              <button
                v-for="(img, index) in item.imagenes"
                :key="img.path || img.url || index"
                class="miniatura"
                :class="{ activa: actual === index }"
                :aria-label="`Ver imagen ${index + 1}`"
                @click="actual = index"
              >
                <img :src="img.url" alt="" />
              </button>
            </div>
          </template>
          <div v-else class="sin-imagen">
            <v-icon size="64" color="#ff8fad">mdi-image-filter-hdr</v-icon>
          </div>
        </div>

        <div class="cuerpo">
          <span v-if="item.categoria" class="categoria">{{ item.categoria }}</span>
          <h2>{{ item.nombre }}</h2>

          <div class="precio-row">
            <span v-if="esServicio" class="desde">desde</span>
            <span class="precio">{{ formatearPrecio(precioFinal) }}</span>
            <span v-if="conDescuento" class="precio-original">
              {{ formatearPrecio(item.precio) }}
            </span>
          </div>

          <p v-if="item.descripcion" class="descripcion">{{ item.descripcion }}</p>
          <p v-if="item.detalles" class="detalles">{{ item.detalles }}</p>

          <div v-if="datos.length" class="datos">
            <div v-for="dato in datos" :key="dato.label" class="dato">
              <v-icon size="22" class="dato-icon">{{ dato.icono }}</v-icon>
              <div>
                <span class="dato-label">{{ dato.label }}</span>
                <span class="dato-valor">{{ dato.valor }}</span>
              </div>
            </div>
          </div>

          <div v-if="item.materiales.length" class="materiales">
            <span class="sub">Materiales</span>
            <div class="materiales-chips">
              <span v-for="material in item.materiales" :key="material" class="material">
                {{ material }}
              </span>
            </div>
          </div>

          <p v-if="item.personalizable.length" class="personalizable">
            <v-icon size="18" color="#ff6b9d">mdi-pencil-outline</v-icon>
            <span><strong>Puedes personalizar:</strong> {{ item.personalizable.join(', ') }}</span>
          </p>
        </div>
      </v-card-text>

      <div class="acciones">
        <a
          v-if="item.instagramUrl"
          :href="item.instagramUrl"
          target="_blank"
          rel="noreferrer"
          class="btn-instagram"
        >
          <v-icon size="20">mdi-instagram</v-icon> Ver en Instagram
        </a>
        <span v-else></span>
        <button class="btn-cute btn-cute--pink" @click="emit('add')">
          <v-icon size="20">mdi-cart-plus</v-icon> Agregar al carrito
        </button>
      </div>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useDisplay } from 'vuetify'
import {
  calcularPrecioFinal,
  tieneDescuento,
  formatearEntrega,
  formatearPrecio,
} from '../utils/catalogo'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  item: { type: Object, required: true },
  esServicio: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue', 'add'])

const actual = ref(0)
const { width, height } = useDisplay()

// Galería casi cuadrada (las fotos suelen serlo), limitada por el alto de pantalla
const alturaGaleria = computed(() =>
  Math.round(Math.min(Math.min(width.value, 760) * 0.85, height.value * 0.6, 560)),
)

// Al abrir el diálogo, empezar por la portada
watch(
  () => props.modelValue,
  (abierto) => {
    if (abierto) actual.value = 0
  },
)

const precioFinal = computed(() => calcularPrecioFinal(props.item))
const conDescuento = computed(() => tieneDescuento(props.item))
const entrega = computed(() =>
  formatearEntrega(props.item.entregaDiasMin, props.item.entregaDiasMax),
)

const datos = computed(() =>
  [
    props.item.medidas && { icono: 'mdi-ruler', label: 'Medidas', valor: props.item.medidas },
    entrega.value && {
      icono: 'mdi-truck-delivery-outline',
      label: 'Entrega',
      valor: entrega.value,
    },
    props.item.pedidoMinimo > 1 && {
      icono: 'mdi-package-variant',
      label: 'Pedido mínimo',
      valor: `${props.item.pedidoMinimo} unidades`,
    },
    props.item.anticipoPorcentaje > 0 && {
      icono: 'mdi-cash',
      label: 'Anticipo',
      valor: `${props.item.anticipoPorcentaje}% para iniciar el pedido`,
    },
  ].filter(Boolean),
)
</script>

<style scoped>
.detalle-card {
  border-radius: var(--radius-lg) !important;
  background: var(--paper) !important;
  position: relative;
}

.cerrar {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 5;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: white;
  color: var(--ink);
  box-shadow: var(--shadow-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.cerrar:hover {
  transform: rotate(90deg);
  color: var(--pink-strong);
}

.galeria {
  background: var(--pink-light);
}

.slide {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.slide-fondo {
  position: absolute;
  inset: -30px;
  background-size: cover;
  background-position: center;
  filter: blur(24px) saturate(1.1);
  opacity: 0.55;
}

.slide-img {
  position: relative;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  image-rendering: auto;
}

.miniaturas {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.7rem;
  background: var(--paper);
  overflow-x: auto;
}

.miniatura {
  width: 58px;
  height: 58px;
  flex-shrink: 0;
  padding: 0;
  border-radius: 12px;
  overflow: hidden;
  border: 3px solid transparent;
  background: white;
  cursor: pointer;
  opacity: 0.6;
  transition: all 0.2s ease;
}

.miniatura img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.miniatura:hover {
  opacity: 1;
}

.miniatura.activa {
  border-color: var(--pink-strong);
  opacity: 1;
  transform: translateY(-2px);
}

.sin-imagen {
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cuerpo {
  padding: 1.6rem 1.8rem 0.5rem;
  color: var(--ink);
}

.categoria {
  font-family: var(--font-hand);
  font-size: 1.4rem;
  color: var(--pink-strong);
  line-height: 1;
}

.cuerpo h2 {
  font-size: 1.8rem;
  margin: 0.1rem 0 0.4rem;
}

.precio-row {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.desde {
  font-family: var(--font-hand);
  font-size: 1.4rem;
  color: var(--pink-strong);
}

.precio {
  font-family: var(--font-display);
  font-size: 1.7rem;
  font-weight: 800;
  color: var(--plum);
}

.precio-original {
  color: var(--ink-soft);
  text-decoration: line-through;
}

.descripcion {
  font-size: 1.05rem;
  margin-bottom: 0.7rem;
}

.detalles {
  white-space: pre-line;
  color: var(--ink-soft);
  margin-bottom: 1rem;
}

.datos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 0.7rem;
  margin: 1rem 0;
}

.dato {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  background: white;
  border: 2px dashed var(--mint);
  border-radius: var(--radius);
  padding: 0.7rem 0.9rem;
}

.dato-icon {
  color: var(--teal);
}

.dato-label {
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
}

.dato-valor {
  display: block;
  font-weight: 700;
}

.sub {
  display: block;
  font-family: var(--font-display);
  font-weight: 700;
  margin-bottom: 0.4rem;
}

.materiales {
  margin: 1rem 0;
}

.materiales-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.material {
  background: var(--lavender);
  color: var(--plum);
  font-weight: 700;
  font-size: 0.88rem;
  padding: 0.2rem 0.8rem;
  border-radius: 999px;
}

.personalizable {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
  background: var(--pink-light);
  border-radius: var(--radius);
  padding: 0.8rem 1rem;
  margin: 1rem 0 0.5rem;
}

.acciones {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.8rem;
  padding: 1rem 1.8rem 1.6rem;
  border-top: 2px dashed rgba(255, 143, 173, 0.35);
}

.btn-instagram {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: #e4405f;
  font-weight: 700;
}

.btn-instagram:hover {
  text-decoration: underline;
}

@media (max-width: 560px) {
  .cuerpo {
    padding: 1.2rem 1.1rem 0.5rem;
  }

  .acciones {
    padding: 1rem 1.1rem 1.2rem;
  }

  .acciones .btn-cute {
    width: 100%;
  }
}
</style>

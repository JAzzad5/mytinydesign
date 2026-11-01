<template>
  <div class="productos-view">
    <PageHeader
      kicker="hecho con amor y papel"
      title="Nuestros productos"
      subtitle="Cake toppers, invitaciones y detalles listos para personalizar"
      color="pink"
    />

    <div class="contenido paper-dots">
      <section v-if="loading" class="cards-grid">
        <v-skeleton-loader v-for="n in 6" :key="n" type="image, heading, text" class="rounded-xl" />
      </section>

      <v-alert
        v-else-if="error"
        type="error"
        variant="tonal"
        class="estado-alert"
        title="No pudimos cargar los productos"
        text="Revisa tu conexión e inténtalo de nuevo."
      >
        <template #append>
          <v-btn variant="text" @click="cargar">Reintentar</v-btn>
        </template>
      </v-alert>

      <div v-else-if="productos.length === 0" class="estado-vacio">
        <span class="washi"></span>
        <v-icon size="56" color="#b998d6">mdi-package-variant</v-icon>
        <h3>Pronto tendremos productos aquí</h3>
        <p>Mientras tanto, escríbenos y cotizamos tu idea.</p>
      </div>

      <template v-else>
        <div v-if="categorias.length > 1" class="filtros" role="tablist">
          <button
            v-for="cat in [TODAS, ...categorias]"
            :key="cat"
            class="filtro"
            :class="{ activo: categoriaActiva === cat }"
            role="tab"
            :aria-selected="categoriaActiva === cat"
            @click="categoriaActiva = cat"
          >
            {{ cat === TODAS ? 'Todos' : cat }}
          </button>
        </div>

        <section class="cards-grid">
          <ProductCard
            v-for="producto in productosFiltrados"
            :key="producto.id"
            :producto="producto"
          />
        </section>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import ProductCard from '../components/ProductCard.vue'
import { getProductosVisibles } from '../services/firebase'

const productos = ref([])
const loading = ref(true)
const error = ref(null)
const TODAS = '__todas__'
const categoriaActiva = ref(TODAS)

const categorias = computed(() =>
  [...new Set(productos.value.map((p) => p.categoria).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, 'es'),
  ),
)

const productosFiltrados = computed(() =>
  categoriaActiva.value !== TODAS
    ? productos.value.filter((p) => p.categoria === categoriaActiva.value)
    : productos.value,
)

const cargar = async () => {
  loading.value = true
  error.value = null
  try {
    productos.value = (await getProductosVisibles()).sort((a, b) =>
      a.nombre.localeCompare(b.nombre, 'es'),
    )
  } catch (e) {
    console.error('Error cargando productos', e)
    error.value = e
  } finally {
    loading.value = false
  }
}

onMounted(cargar)
</script>

<style scoped>
.productos-view {
  width: 100%;
}

.contenido {
  padding: 3rem var(--gutter) 2rem;
  min-height: 50vh;
}

.estado-alert {
  max-width: 600px;
  margin: 1rem auto;
}

.filtros {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin: 0 auto 3rem;
}

.filtro {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1rem;
  padding: 0.45rem 1.2rem;
  border-radius: 999px;
  border: 2px solid var(--pink);
  background: white;
  color: var(--ink);
  cursor: pointer;
  transition: all 0.2s ease;
}

.filtro:hover {
  background: var(--pink-light);
  transform: translateY(-2px);
}

.filtro.activo {
  background: var(--pink-strong);
  border-color: var(--pink-strong);
  color: white;
  box-shadow: 0 3px 0 #e24f84;
}
</style>

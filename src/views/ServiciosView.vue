<template>
  <div class="servicios-view">
    <PageHeader
      kicker="a tu medida"
      title="Nuestros servicios"
      subtitle="Hacemos realidad tus ideas con dedicación y creatividad"
      color="lavender"
    />

    <div class="contenido paper-dots">
      <section v-if="loading" class="servicios-grid">
        <v-skeleton-loader
          v-for="n in 4"
          :key="n"
          type="image, heading, paragraph"
          class="rounded-xl"
        />
      </section>

      <v-alert
        v-else-if="error"
        type="error"
        variant="tonal"
        class="estado-alert"
        title="No pudimos cargar los servicios"
        text="Revisa tu conexión e inténtalo de nuevo."
      >
        <template #append>
          <v-btn variant="text" @click="cargar">Reintentar</v-btn>
        </template>
      </v-alert>

      <div v-else-if="servicios.length === 0" class="estado-vacio">
        <span class="washi washi--lavender"></span>
        <v-icon size="56" color="#b998d6">mdi-palette-outline</v-icon>
        <h3>Pronto publicaremos nuestros servicios</h3>
        <p>Mientras tanto, escríbenos y cotizamos tu idea.</p>
      </div>

      <section v-else class="servicios-grid">
        <ServiceCard v-for="servicio in servicios" :key="servicio.id" :servicio="servicio" />
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import ServiceCard from '../components/ServiceCard.vue'
import { getServiciosVisibles } from '../services/firebase'

const servicios = ref([])
const loading = ref(true)
const error = ref(null)

const cargar = async () => {
  loading.value = true
  error.value = null
  try {
    servicios.value = (await getServiciosVisibles()).sort((a, b) =>
      a.nombre.localeCompare(b.nombre, 'es'),
    )
  } catch (e) {
    console.error('Error cargando servicios', e)
    error.value = e
  } finally {
    loading.value = false
  }
}

onMounted(cargar)
</script>

<style scoped>
.servicios-view {
  width: 100%;
}

.contenido {
  padding: 3rem var(--gutter) 2rem;
  min-height: 50vh;
}

.servicios-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2.5rem;
  max-width: 1200px;
  margin: 0 auto;
}

.estado-alert {
  max-width: 600px;
  margin: 1rem auto;
}

@media (max-width: 400px) {
  .servicios-grid {
    grid-template-columns: 1fr;
  }
}
</style>

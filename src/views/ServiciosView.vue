<template>
  <div class="servicios-view">
    <section class="hero">
      <h1>Nuestros Servicios</h1>
      <p>Hacemos realidad tus ideas con dedicación y creatividad</p>
    </section>

    <section class="servicios-grid">
      <ServiceCard v-for="servicio in servicios" :key="servicio.id" :servicio="servicio" />
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ServiceCard from '../components/ServiceCard.vue'

const servicios = ref([
  {
    id: 1,
    titulo: 'Personalización de Cake Toppers',
    descripcion:
      'Diseñamos y creamos cake toppers únicos según tu tema, color y estilo preferido. Perfectos para cumpleaños, bodas y celebraciones especiales.',
    icono: '🎂',
    caracteristicas: [
      'Diseño personalizado',
      'Variedad de colores',
      'Entrega en 3-5 días',
      'Diferentes tamaños disponibles',
    ],
  },
  {
    id: 2,
    titulo: 'Elaboración de Diplomas',
    descripcion:
      'Creamos diplomas elegantes y profesionales para graduaciones, certificaciones y reconocimientos especiales.',
    icono: '🎓',
    caracteristicas: [
      'Papel de alta calidad',
      'Diseños clásicos y modernos',
      'Personalización completa',
      'Laminado opcional',
    ],
  },
  {
    id: 3,
    titulo: 'Decoración de Útiles Escolares',
    descripcion:
      'Transformamos útiles escolares comunes en piezas únicas y divertidas con decoraciones de papel personalizadas.',
    icono: '✏️',
    caracteristicas: [
      'Sets completos',
      'Motivos infantiles',
      'Materiales duraderos',
      'Nombres personalizados',
    ],
  },
  {
    id: 4,
    titulo: 'Paquetes para Eventos',
    descripcion:
      'Ofrecemos paquetes completos de papelería para fiestas, bodas y eventos corporativos.',
    icono: '🎉',
    caracteristicas: [
      'Invitaciones + decoración',
      'Diseño coherente',
      'Presupuestos personalizados',
      'Asesoría incluida',
    ],
  },
])
</script>

<style scoped>
.servicios-view {
  min-height: 100vh;
  padding: 3rem 4rem;
  width: 100%;
}

.hero {
  text-align: center;
  padding: 4rem 4rem;
  background: linear-gradient(135deg, #e6d5f5 0%, #ffd4e5 100%);
  border-radius: 0;
  margin-bottom: 4rem;
  width: 100%;
}

.hero h1 {
  font-size: 2.5rem;
  color: #8b5a8f;
  margin-bottom: 1rem;
}

.hero p {
  font-size: 1.2rem;
  color: #a67ba5;
}

.servicios-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 3rem;
  max-width: 1600px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2rem;
  }

  .servicios-grid {
    grid-template-columns: 1fr;
  }
}
</style>

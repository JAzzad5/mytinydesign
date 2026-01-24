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
    titulo: 'Toppers',
    descripcion: 'Cake toppers en todas sus variantes para realzar tus celebraciones.',
    icono: '🎂',
    caracteristicas: [
      'Cake toppers 3D',
      'Cake topper shakers',
      'Letras, figuras o imágenes individuales',
      'Cupcake toppers',
    ],
  },
  {
    id: 2,
    titulo: 'Stickers',
    descripcion: 'Etiquetas y stickers para branding, escuela o detalles personalizados.',
    icono: '🏷️',
    caracteristicas: [
      'Personalizados a tu diseño',
      'Escolares: lápices, etiquetas, etc.',
      'Vinil de alta durabilidad',
      'Troquelados y semitroquelados',
    ],
  },
  {
    id: 3,
    titulo: 'Tarjetas de presentación',
    descripcion: 'Tarjetas para negocios, uso personal o servicios con acabados cuidados.',
    icono: '💼',
    caracteristicas: [
      'Diseño para negocios y personales',
      'Opciones de papel y acabado',
      'Datos y redes claros y legibles',
      'Listas para imprimir o entregar',
    ],
  },
  {
    id: 4,
    titulo: 'Tarjetas personalizadas',
    descripcion: 'Tarjetas para cualquier ocasión especial con mensajes a medida.',
    icono: '💌',
    caracteristicas: [
      'Cumpleaños, 14 de febrero, Día de la Madre, Navidad y más',
      'Personalización de texto y colores',
      'Formatos plegables o planos',
      'Entrega lista para regalar',
    ],
  },
  {
    id: 5,
    titulo: 'Letras en vinil',
    descripcion: 'Corte de vinil para aplicar en espejos, vasos lisos, vehículos y más.',
    icono: '✨',
    caracteristicas: [
      'Adhesivo premium para distintas superficies',
      'Textos y formas a medida',
      'Aplicación sencilla y limpia',
      'Resistente y duradero',
    ],
  },
  {
    id: 6,
    titulo: 'Diplomas y certificaciones',
    descripcion: 'Diplomas elegantes y certificaciones con presentación profesional.',
    icono: '🎓',
    caracteristicas: [
      'Diseño formal o creativo',
      'Papel de calidad y opción laminado',
      'Personalización completa de datos',
      'Listos para entrega o marco',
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

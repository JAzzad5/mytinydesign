<template>
  <div class="productos-view">
    <section class="hero">
      <h1>Nuestros Productos</h1>
      <p>Descubre nuestra colección de productos hechos con amor y papel</p>
    </section>

    <section class="productos-grid">
      <ProductCard v-for="producto in productos" :key="producto.id" :producto="producto" />
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProductCard from '../components/ProductCard.vue'

const productos = ref([
  {
    id: 1,
    nombre: 'Cake Topper Personalizado',
    descripcion:
      'Decoración única para tu pastel, personalizada con el nombre y tema que prefieras',
    precio: 15.0,
    imagen: 'https://via.placeholder.com/300x300/FFD4E5/8B5A8F?text=Cake+Topper',
    categoria: 'cake-toppers',
  },
  {
    id: 2,
    nombre: 'Diploma de Graduación',
    descripcion: 'Diplomas elegantes para celebrar logros especiales',
    precio: 20.0,
    imagen: 'https://via.placeholder.com/300x300/E6D5F5/8B5A8F?text=Diploma',
    categoria: 'diplomas',
  },
  {
    id: 3,
    nombre: 'Set de Útiles Escolares',
    descripcion: 'Conjunto de útiles decorados con papel y motivos divertidos',
    precio: 25.0,
    imagen: 'https://via.placeholder.com/300x300/FFE4F0/8B5A8F?text=Útiles',
    categoria: 'utiles',
  },
  {
    id: 4,
    nombre: 'Invitaciones Personalizadas',
    descripcion: 'Invitaciones hechas a mano para cualquier ocasión especial',
    precio: 12.0,
    imagen: 'https://via.placeholder.com/300x300/F5E6FF/8B5A8F?text=Invitaciones',
    categoria: 'otros',
  },
  {
    id: 5,
    nombre: 'Banderines Decorativos',
    descripcion: 'Banderines de papel para decorar fiestas y eventos',
    precio: 18.0,
    imagen: 'https://via.placeholder.com/300x300/FFD4E5/8B5A8F?text=Banderines',
    categoria: 'otros',
  },
  {
    id: 6,
    nombre: 'Tarjetas de Felicitación',
    descripcion: 'Tarjetas artesanales para toda ocasión',
    precio: 8.0,
    imagen: 'https://via.placeholder.com/300x300/E6D5F5/8B5A8F?text=Tarjetas',
    categoria: 'otros',
  },
])
</script>

<style scoped>
.productos-view {
  min-height: 100vh;
  padding: 2rem 1rem;
}

.hero {
  text-align: center;
  padding: 3rem 1rem;
  background: linear-gradient(135deg, #ffd4e5 0%, #e6d5f5 100%);
  border-radius: 20px;
  margin-bottom: 3rem;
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

.productos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2rem;
  }

  .productos-grid {
    grid-template-columns: 1fr;
  }
}
</style>

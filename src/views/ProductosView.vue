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
    nombre: 'Cake Topper Profesiones',
    descripcion:
      'Cake Topper personalizado con temática de profesiones. Elaborado con logo de psicología y maestra con manzana. Sencillo pero lindo.',
    precio: 350.0,
    imagen: '/images/psicologa.jpg',
    categoria: 'cake-toppers',
    instagramUrl: 'https://www.instagram.com/p/DSxnr-MgFrK/',
  },
  {
    id: 2,
    nombre: 'Happy Birthday Personalizado',
    descripcion:
      'Cake Topper personalizado con marco de foto temático. Diseño "Happy Birthday" con nombre personalizado.',
    precio: 400.0,
    imagen: '/images/naruto.jpg',
    categoria: 'cake-toppers',
    instagramUrl: 'https://www.instagram.com/p/DP42r9bDFMm/',
  },
  {
    id: 3,
    nombre: 'Cake Topper Meditación',
    descripcion:
      'Cake Topper con temática de meditación. Realizado con cartulina metálica plateada.',
    precio: 380.0,
    imagen: '/images/meditacion.jpg',
    categoria: 'cake-toppers',
    instagramUrl: 'https://www.instagram.com/p/DSGhasBAJys/',
  },
  {
    id: 4,
    nombre: 'Big Hero 6 Cake Topper',
    descripcion:
      'Cake Topper con la temática de la película Grandes Héroes 6 - Baymax. Perfecto para fans de Disney.',
    precio: 450.0,
    imagen: '/images/bighero.jpg',
    categoria: 'cake-toppers',
    instagramUrl: 'https://www.instagram.com/p/DRNnjDYkZES/',
  },
  {
    id: 5,
    nombre: 'Honda Civic Racing Topper',
    descripcion:
      'Cake Topper personalizado con modelo de carro Honda Civic y temática de carreras. Ideal para amantes de los autos.',
    precio: 500.0,
    imagen: '/images/hondacivic.jpg',
    categoria: 'cake-toppers',
    instagramUrl: 'https://www.instagram.com/p/DQFIcs8AJHU/',
  },
  {
    id: 6,
    nombre: 'Cake Topper Dinosaurios',
    descripcion:
      'Cake Topper decorado con temática de dinosaurios. Perfecto para fiestas infantiles.',
    precio: 280.0,
    imagen: '/images/dinosaurios.jpg',
    categoria: 'cake-toppers',
    instagramUrl: 'https://www.instagram.com/p/DSiMxCdgCbz/',
  },
])
</script>

<style scoped>
.productos-view {
  min-height: 100vh;
  padding: 3rem 4rem;
  width: 100%;
}

.hero {
  text-align: center;
  padding: 4rem 4rem;
  background: linear-gradient(135deg, #ffd4e5 0%, #e6d5f5 100%);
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

.productos-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
  max-width: 1600px;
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

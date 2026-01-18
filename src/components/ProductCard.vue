<template>
  <div class="product-card">
    <div class="card-frame">
      <div class="product-image">
        <img :src="producto.imagen" :alt="producto.nombre" />
        <a
          v-if="producto.instagramUrl"
          :href="producto.instagramUrl"
          target="_blank"
          class="instagram-badge"
        >
          <v-icon size="small">mdi-instagram</v-icon>
        </a>
      </div>

      <div class="product-info">
        <h3>{{ producto.nombre }}</h3>
        <div class="price-section">
          <span class="precio">L{{ producto.precio.toFixed(2) }}</span>
        </div>
      </div>

      <v-btn class="add-btn" color="#1a5f5f" icon size="default" elevation="3" @click="addToCart">
        <v-icon color="white">mdi-plus</v-icon>
      </v-btn>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()

const props = defineProps({
  producto: {
    type: Object,
    required: true,
  },
})

const addToCart = () => {
  cartStore.addToCart(props.producto)
  cartStore.openCart()
}

const openInstagram = () => {
  if (props.producto.instagramUrl) {
    window.open(props.producto.instagramUrl, '_blank')
  }
}
</script>

<style scoped>
.product-card {
  position: relative;
  transition: transform 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
}

.card-frame {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  position: relative;
  clip-path: polygon(
    0% 3%,
    2% 0%,
    4% 3%,
    6% 0%,
    8% 3%,
    10% 0%,
    12% 3%,
    14% 0%,
    16% 3%,
    18% 0%,
    20% 3%,
    22% 0%,
    24% 3%,
    26% 0%,
    28% 3%,
    30% 0%,
    32% 3%,
    34% 0%,
    36% 3%,
    38% 0%,
    40% 3%,
    42% 0%,
    44% 3%,
    46% 0%,
    48% 3%,
    50% 0%,
    52% 3%,
    54% 0%,
    56% 3%,
    58% 0%,
    60% 3%,
    62% 0%,
    64% 3%,
    66% 0%,
    68% 3%,
    70% 0%,
    72% 3%,
    74% 0%,
    76% 3%,
    78% 0%,
    80% 3%,
    82% 0%,
    84% 3%,
    86% 0%,
    88% 3%,
    90% 0%,
    92% 3%,
    94% 0%,
    96% 3%,
    98% 0%,
    100% 3%,
    100% 97%,
    98% 100%,
    96% 97%,
    94% 100%,
    92% 97%,
    90% 100%,
    88% 97%,
    86% 100%,
    84% 97%,
    82% 100%,
    80% 97%,
    78% 100%,
    76% 97%,
    74% 100%,
    72% 97%,
    70% 100%,
    68% 97%,
    66% 100%,
    64% 97%,
    62% 100%,
    60% 97%,
    58% 100%,
    56% 97%,
    54% 100%,
    52% 97%,
    50% 100%,
    48% 97%,
    46% 100%,
    44% 97%,
    42% 100%,
    40% 97%,
    38% 100%,
    36% 97%,
    34% 100%,
    32% 97%,
    30% 100%,
    28% 97%,
    26% 100%,
    24% 97%,
    22% 100%,
    20% 97%,
    18% 100%,
    16% 97%,
    14% 100%,
    12% 97%,
    10% 100%,
    8% 97%,
    6% 100%,
    4% 97%,
    2% 100%,
    0% 97%
  );
}

.product-image {
  width: 100%;
  height: 240px;
  overflow: hidden;
  border-radius: 8px;
  position: relative;
  margin-bottom: 1rem;
  background: #f8f8f8;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.instagram-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(255, 255, 255, 0.95);
  padding: 0.5rem;
  border-radius: 50%;
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.product-card:hover .instagram-badge {
  opacity: 1;
}

.instagram-badge:hover {
  background: #e4405f;
  transform: scale(1.1);
}

.instagram-badge:hover :deep(.v-icon) {
  color: white !important;
}

.product-info {
  text-align: center;
}

.product-info h3 {
  color: #1a5f5f;
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 0.8rem;
  min-height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.price-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.precio {
  font-size: 1.3rem;
  font-weight: 800;
  color: #d84b4b;
}

.add-btn {
  position: absolute;
  bottom: 1.2rem;
  right: 1.2rem;
}

.add-btn:hover {
  transform: scale(1.1);
}
</style>

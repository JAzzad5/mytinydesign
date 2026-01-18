<template>
  <div class="product-card">
    <div class="product-image">
      <img :src="producto.imagen" :alt="producto.nombre" />
    </div>
    <div class="product-info">
      <h3>{{ producto.nombre }}</h3>
      <p class="descripcion">{{ producto.descripcion }}</p>
      <div class="product-footer">
        <span class="precio">${{ producto.precio.toFixed(2) }}</span>
        <button class="btn-comprar">Ver más</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  producto: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(139, 90, 143, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(139, 90, 143, 0.2);
}

.product-image {
  width: 100%;
  height: 250px;
  overflow: hidden;
  background: linear-gradient(135deg, #ffe4f0 0%, #e6d5f5 100%);
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-info {
  padding: 1.5rem;
}

.product-info h3 {
  color: #8b5a8f;
  font-size: 1.3rem;
  margin-bottom: 0.8rem;
}

.descripcion {
  color: #666;
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 1rem;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
}

.precio {
  font-size: 1.5rem;
  font-weight: 700;
  color: #c4a3d1;
}

.btn-comprar {
  padding: 0.6rem 1.5rem;
  background: linear-gradient(135deg, #e6d5f5 0%, #ffd4e5 100%);
  color: #8b5a8f;
  border: none;
  border-radius: 20px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-comprar:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(139, 90, 143, 0.3);
}
</style>

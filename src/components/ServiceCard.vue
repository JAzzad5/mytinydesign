<template>
  <div class="service-card">
    <div class="service-icon">{{ servicio.icono }}</div>
    <h3>{{ servicio.titulo }}</h3>
    <p class="descripcion">{{ servicio.descripcion }}</p>
    <ul class="caracteristicas">
      <li v-for="(caracteristica, index) in servicio.caracteristicas" :key="index">
        <span class="check">✓</span> {{ caracteristica }}
      </li>
    </ul>
    <button class="btn-consultar">Consultar</button>
  </div>
</template>

<script setup>
defineProps({
  servicio: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped>
.service-card {
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 15px rgba(139, 90, 143, 0.1);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(139, 90, 143, 0.2);
}

.service-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  text-align: center;
}

.service-card h3 {
  color: #8b5a8f;
  font-size: 1.4rem;
  margin-bottom: 1rem;
  text-align: center;
}

.descripcion {
  color: #666;
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  text-align: center;
}

.caracteristicas {
  list-style: none;
  padding: 0;
  margin: 1.5rem 0;
  flex-grow: 1;
}

.caracteristicas li {
  padding: 0.5rem 0;
  color: #555;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.check {
  color: #c4a3d1;
  font-weight: 700;
  font-size: 1.2rem;
}

.btn-consultar {
  width: 100%;
  padding: 0.8rem;
  background: linear-gradient(135deg, #ffd4e5 0%, #e6d5f5 100%);
  color: #8b5a8f;
  border: none;
  border-radius: 20px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: auto;
}

.btn-consultar:hover {
  transform: scale(1.02);
  box-shadow: 0 4px 12px rgba(139, 90, 143, 0.3);
}
</style>

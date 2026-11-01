<template>
  <div class="contacto-view">
    <PageHeader
      kicker="¡hola!"
      title="Contáctanos"
      subtitle="¿Tienes una idea? ¡Nos encantaría escucharla!"
      color="butter"
    />

    <div class="contenido paper-dots">
      <div class="contacto-container">
        <div class="contacto-info">
          <h2>Información de contacto</h2>

          <div class="info-grid">
            <div v-for="info in infoItems" :key="info.titulo" class="info-item" :class="info.color">
              <span class="info-icon">
                <v-icon size="24">{{ info.icono }}</v-icon>
              </span>
              <div>
                <h3>{{ info.titulo }}</h3>
                <p v-for="linea in info.lineas" :key="linea">{{ linea }}</p>
              </div>
            </div>
          </div>

          <div class="social-card">
            <span class="washi washi--mint"></span>
            <h3>Síguenos</h3>
            <div class="social-icons">
              <a
                href="https://www.tiktok.com/@my_tinydesigns"
                target="_blank"
                rel="noreferrer"
                class="social-icon"
              >
                <v-icon>mdi-music-note</v-icon> TikTok
              </a>
              <a
                href="https://www.instagram.com/my_tinydesigns"
                target="_blank"
                rel="noreferrer"
                class="social-icon"
              >
                <v-icon>mdi-instagram</v-icon> Instagram
              </a>
              <a
                href="https://wa.me/50433663733"
                target="_blank"
                rel="noreferrer"
                class="social-icon"
              >
                <v-icon>mdi-whatsapp</v-icon> WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div class="contacto-form">
          <span class="washi"></span>
          <h2>Envíanos un mensaje</h2>
          <p class="form-nota">
            <v-icon size="18" color="#25d366">mdi-whatsapp</v-icon>
            Tu mensaje se abrirá en WhatsApp, listo para enviar.
          </p>
          <form @submit.prevent="handleSubmit">
            <div class="form-group">
              <label for="nombre">Nombre</label>
              <input
                type="text"
                id="nombre"
                v-model="formData.nombre"
                required
                placeholder="Tu nombre completo"
              />
            </div>

            <div class="form-group">
              <label for="asunto">Asunto</label>
              <select id="asunto" v-model="formData.asunto" required>
                <option value="">Selecciona una opción</option>
                <option v-for="opcion in asuntos" :key="opcion" :value="opcion">
                  {{ opcion }}
                </option>
              </select>
            </div>

            <div class="form-group">
              <label for="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                v-model="formData.mensaje"
                rows="5"
                required
                placeholder="Cuéntanos sobre tu proyecto o consulta..."
              ></textarea>
            </div>

            <button type="submit" class="btn-cute btn-cute--whatsapp submit-btn">
              <v-icon size="20">mdi-whatsapp</v-icon>
              Enviar por WhatsApp
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import PageHeader from '../components/PageHeader.vue'

const infoItems = [
  {
    icono: 'mdi-email-outline',
    titulo: 'Email',
    lineas: ['contacto@mytinydesign.com'],
    color: 'pink',
  },
  {
    icono: 'mdi-phone-outline',
    titulo: 'Teléfono',
    lineas: ['+504 3366-3733'],
    color: 'mint',
  },
  {
    icono: 'mdi-map-marker-outline',
    titulo: 'Ubicación',
    lineas: ['La Ceiba, Atlántida, Honduras'],
    color: 'lavender',
  },
  {
    icono: 'mdi-clock-outline',
    titulo: 'Horario',
    lineas: ['Lunes a Viernes: 9:00 AM - 6:00 PM', 'Sábados: 10:00 AM - 2:00 PM'],
    color: 'butter',
  },
]

const asuntos = ['Solicitar cotización', 'Hacer un pedido', 'Hacer una pregunta', 'Otro']

const formData = ref({
  nombre: '',
  asunto: '',
  mensaje: '',
})

const handleSubmit = () => {
  const { nombre, asunto, mensaje } = formData.value
  const texto =
    `¡Hola! Soy *${nombre.trim()}*.
` +
    `*Asunto:* ${asunto}

` +
    mensaje.trim()
  window.open(`https://wa.me/50433663733?text=${encodeURIComponent(texto)}`, '_blank')
}
</script>

<style scoped>
.contacto-view {
  width: 100%;
}

.contenido {
  padding: 3rem var(--gutter) 2rem;
}

.contacto-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 3rem;
  align-items: start;
}

.contacto-info h2,
.contacto-form h2 {
  color: var(--ink);
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
}

.info-grid {
  display: grid;
  gap: 1rem;
}

.info-item {
  --tone: var(--pink-light);
  --tone-ink: var(--pink-strong);
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  padding: 1.1rem 1.2rem;
  background: white;
  border-radius: var(--radius);
  box-shadow: var(--shadow-soft);
  border-left: 6px solid var(--tone);
}

.info-item.mint {
  --tone: var(--mint);
  --tone-ink: var(--teal);
}

.info-item.lavender {
  --tone: var(--lavender);
  --tone-ink: var(--plum);
}

.info-item.butter {
  --tone: var(--butter);
  --tone-ink: #c27a2c;
}

.info-icon {
  width: 46px;
  height: 46px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--tone);
  color: var(--tone-ink);
  display: flex;
  align-items: center;
  justify-content: center;
}

.info-item h3 {
  font-size: 1.1rem;
  margin-bottom: 0.15rem;
}

.info-item p {
  color: var(--ink-soft);
}

.social-card {
  position: relative;
  margin-top: 2rem;
  padding: 1.8rem 1.5rem 1.5rem;
  background: var(--mint-light);
  border-radius: var(--radius);
}

.social-card h3 {
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.social-icons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
}

.social-icon {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 1.1rem;
  background: white;
  border-radius: 999px;
  color: var(--teal);
  font-weight: 700;
  transition: all 0.2s ease;
}

.social-icon:hover {
  background: var(--pink-strong);
  color: white;
  transform: translateY(-2px) rotate(-2deg);
}

.contacto-form {
  position: relative;
  background: white;
  padding: 2.4rem 2rem 2rem;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  /* Renglones de cuaderno */
  background-image: repeating-linear-gradient(
    transparent 0 31px,
    rgba(127, 217, 209, 0.15) 31px 32px
  );
}

.form-group {
  margin-bottom: 1.2rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.4rem;
  color: var(--ink);
  font-family: var(--font-display);
  font-weight: 600;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid var(--lavender);
  border-radius: 14px;
  font-size: 1rem;
  background: white;
  color: var(--ink);
  transition: all 0.2s ease;
  font-family: inherit;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--pink);
  box-shadow: 0 0 0 4px var(--pink-light);
}

.submit-btn {
  width: 100%;
}

.form-nota {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--ink-soft);
  font-size: 0.95rem;
  margin: -0.8rem 0 1.2rem;
}

@media (max-width: 860px) {
  .contacto-container {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}

@media (max-width: 520px) {
  .contacto-form {
    padding: 2rem 1.2rem 1.5rem;
  }
}
</style>

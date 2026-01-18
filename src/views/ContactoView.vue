<template>
  <div class="contacto-view">
    <section class="hero">
      <h1>Contáctanos</h1>
      <p>¿Tienes una idea? ¡Nos encantaría escucharla!</p>
    </section>

    <div class="contacto-container">
      <div class="contacto-info">
        <h2>Información de Contacto</h2>

        <div class="info-item">
          <v-icon class="icon" color="#ff6b9d" size="large">mdi-email</v-icon>
          <div>
            <h3>Email</h3>
            <p>contacto@mytinydesign.com</p>
          </div>
        </div>

        <div class="info-item">
          <v-icon class="icon" color="#ff6b9d" size="large">mdi-phone</v-icon>
          <div>
            <h3>Teléfono</h3>
            <p>+504 3366-3733</p>
          </div>
        </div>

        <div class="info-item">
          <v-icon class="icon" color="#ff6b9d" size="large">mdi-map-marker</v-icon>
          <div>
            <h3>Ubicación</h3>
            <p>La Ceiba, Atlántida, Honduras</p>
          </div>
        </div>

        <div class="info-item">
          <v-icon class="icon" color="#ff6b9d" size="large">mdi-clock-outline</v-icon>
          <div>
            <h3>Horario</h3>
            <p>Lunes a Viernes: 9:00 AM - 6:00 PM</p>
            <p>Sábados: 10:00 AM - 2:00 PM</p>
          </div>
        </div>

        <div class="social-links">
          <h3>Síguenos</h3>
          <div class="social-icons">
            <a href="https://www.facebook.com/mytinydesign" target="_blank" class="social-icon">
              <v-icon>mdi-facebook</v-icon> Facebook
            </a>
            <a href="https://www.instagram.com/my_tinydesign/" target="_blank" class="social-icon">
              <v-icon>mdi-instagram</v-icon> Instagram
            </a>
            <a href="https://wa.me/50499999999" target="_blank" class="social-icon">
              <v-icon>mdi-whatsapp</v-icon> WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div class="contacto-form">
        <h2>Envíanos un Mensaje</h2>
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
            <label for="email">Email</label>
            <input
              type="email"
              id="email"
              v-model="formData.email"
              required
              placeholder="tu@email.com"
            />
          </div>

          <div class="form-group">
            <label for="telefono">Teléfono (opcional)</label>
            <input
              type="tel"
              id="telefono"
              v-model="formData.telefono"
              placeholder="+1 (555) 123-4567"
            />
          </div>

          <div class="form-group">
            <label for="asunto">Asunto</label>
            <select id="asunto" v-model="formData.asunto" required>
              <option value="">Selecciona una opción</option>
              <option value="cotizacion">Solicitar Cotización</option>
              <option value="pedido">Hacer un Pedido</option>
              <option value="pregunta">Hacer una Pregunta</option>
              <option value="otro">Otro</option>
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

          <button type="submit" class="submit-btn">
            {{ enviado ? '✓ Mensaje Enviado' : 'Enviar Mensaje' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const formData = ref({
  nombre: '',
  email: '',
  telefono: '',
  asunto: '',
  mensaje: '',
})

const enviado = ref(false)

const handleSubmit = () => {
  console.log('Formulario enviado:', formData.value)
  enviado.value = true

  // Reset después de 3 segundos
  setTimeout(() => {
    formData.value = {
      nombre: '',
      email: '',
      telefono: '',
      asunto: '',
      mensaje: '',
    }
    enviado.value = false
  }, 3000)
}
</script>

<style scoped>
.contacto-view {
  min-height: 100vh;
  padding: 3rem 4rem;
  width: 100%;
}

.hero {
  text-align: center;
  padding: 4rem 4rem;
  background: linear-gradient(135deg, #ffd4e5 0%, #f5e6ff 100%);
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

.contacto-container {
  max-width: 1600px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
}

.contacto-info h2,
.contacto-form h2 {
  color: #8b5a8f;
  margin-bottom: 2rem;
  font-size: 1.8rem;
}

.info-item {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: #fff5fa;
  border-radius: 12px;
  border-left: 4px solid #e6d5f5;
}

.info-item .icon {
  font-size: 2rem;
}

.info-item h3 {
  color: #8b5a8f;
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
}

.info-item p {
  color: #666;
  margin: 0.2rem 0;
}

.social-links {
  margin-top: 2rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, #ffe4f0 0%, #e6d5f5 100%);
  border-radius: 12px;
}

.social-links h3 {
  color: #8b5a8f;
  margin-bottom: 1rem;
}

.social-icons {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.social-icon {
  display: inline-block;
  padding: 0.8rem 1rem;
  background: white;
  border-radius: 8px;
  color: #8b5a8f;
  text-decoration: none;
  transition: all 0.3s ease;
  font-weight: 500;
}

.social-icon:hover {
  background: #ffd4e5;
  transform: translateX(5px);
}

.contacto-form {
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(139, 90, 143, 0.1);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #8b5a8f;
  font-weight: 600;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.8rem;
  border: 2px solid #e6d5f5;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  font-family: inherit;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #c4a3d1;
  box-shadow: 0 0 0 3px rgba(230, 213, 245, 0.3);
}

.submit-btn {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #e6d5f5 0%, #ffd4e5 100%);
  color: #8b5a8f;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(139, 90, 143, 0.3);
}

.submit-btn:active {
  transform: translateY(0);
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2rem;
  }

  .contacto-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .contacto-form {
    padding: 1.5rem;
  }
}
</style>

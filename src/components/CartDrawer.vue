<template>
  <v-navigation-drawer
    :model-value="cartStore.isOpen"
    @update:model-value="cartStore.isOpen = $event"
    location="right"
    temporary
    :width="drawerWidth"
    class="cart-drawer"
  >
    <!-- Header -->
    <div class="cart-header">
      <div>
        <span class="cart-kicker">tu cotización</span>
        <h2>
          <v-icon size="26" class="mr-1">mdi-shopping-outline</v-icon>
          Mi carrito
        </h2>
      </div>
      <button class="cerrar" aria-label="Cerrar carrito" @click="cartStore.closeCart">
        <v-icon>mdi-close</v-icon>
      </button>
    </div>

    <!-- Empty State -->
    <div v-if="cartStore.items.length === 0" class="cart-empty">
      <div class="cart-empty-icon">
        <v-icon size="64" color="#ff8fad">mdi-shopping-outline</v-icon>
      </div>
      <h3>Tu carrito está vacío</h3>
      <p>Agrega productos para comenzar tu cotización</p>
      <RouterLink to="/productos" class="btn-cute btn-cute--pink mt-4" @click="cartStore.closeCart">
        Ver productos
      </RouterLink>
    </div>

    <!-- Cart Items -->
    <div v-else class="cart-items">
      <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
        <div class="item-top">
          <div class="item-thumb">
            <img v-if="item.imagenes?.[0]?.url" :src="item.imagenes[0].url" :alt="item.nombre" />
            <v-icon v-else color="#ff8fad">mdi-image-outline</v-icon>
          </div>

          <div class="item-info">
            <div class="item-title-row">
              <h3>{{ item.nombre }}</h3>
              <button
                class="item-remove"
                aria-label="Quitar del carrito"
                @click="cartStore.removeFromCart(item.id)"
              >
                <v-icon size="18">mdi-trash-can-outline</v-icon>
              </button>
            </div>
            <span class="item-price">L{{ item.precioFinal.toFixed(2) }} c/u</span>

            <div class="item-qty-row">
              <div class="qty">
                <button
                  aria-label="Restar"
                  :disabled="item.cantidad <= cartStore.minimoDe(item)"
                  @click="cartStore.updateQuantity(item.id, item.cantidad - 1)"
                >
                  <v-icon size="16">mdi-minus</v-icon>
                </button>
                <span>{{ item.cantidad }}</span>
                <button
                  aria-label="Sumar"
                  @click="cartStore.updateQuantity(item.id, item.cantidad + 1)"
                >
                  <v-icon size="16">mdi-plus</v-icon>
                </button>
              </div>
              <span class="item-subtotal">
                L{{ (item.precioFinal * item.cantidad).toFixed(2) }}
              </span>
            </div>
            <p v-if="cartStore.minimoDe(item) > 1" class="item-min">
              Pedido mínimo: {{ cartStore.minimoDe(item) }} unidades
            </p>
          </div>
        </div>

        <v-textarea
          :model-value="item.descripcionPersonalizada"
          @update:model-value="cartStore.updateDescription(item.id, $event)"
          label="Personalización (opcional)"
          placeholder="Ej: colores, nombres, temática…"
          variant="outlined"
          density="compact"
          rows="1"
          auto-grow
          hide-details
          color="#ff6b9d"
          bg-color="white"
          class="mt-3"
        ></v-textarea>
      </div>
    </div>

    <!-- Footer with Summary and Actions -->
    <template v-slot:append>
      <div v-if="cartStore.items.length > 0" class="cart-footer">
        <div class="resumen-row">
          <span>Total de productos</span>
          <strong>{{ cartStore.totalItems }}</strong>
        </div>
        <div class="resumen-row total">
          <span>Total aproximado</span>
          <strong>L{{ cartStore.totalPrice.toFixed(2) }}</strong>
        </div>

        <button class="btn-cute btn-cute--whatsapp w-100 mt-3" @click="handleCotizar">
          <v-icon size="20">mdi-whatsapp</v-icon> Cotizar por WhatsApp
        </button>
        <button class="btn-vaciar" @click="confirmClearCart">Vaciar carrito</button>
      </div>
    </template>
  </v-navigation-drawer>

  <!-- Confirmation Dialog -->
  <v-dialog v-model="showConfirmDialog" max-width="400">
    <v-card class="confirm-card">
      <v-card-title class="confirm-title">¿Vaciar carrito?</v-card-title>
      <v-card-text>
        ¿Estás seguro de que quieres eliminar todos los productos del carrito?
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn variant="text" rounded="pill" @click="showConfirmDialog = false">Cancelar</v-btn>
        <v-btn color="#ff6b9d" variant="flat" rounded="pill" @click="clearCartConfirmed">
          Vaciar
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useDisplay } from 'vuetify'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
const showConfirmDialog = ref(false)
const { width } = useDisplay()

// En móvil el carrito ocupa todo el ancho
const drawerWidth = computed(() => Math.min(460, width.value))

const confirmClearCart = () => {
  showConfirmDialog.value = true
}

const clearCartConfirmed = () => {
  cartStore.clearCart()
  showConfirmDialog.value = false
}

const handleCotizar = () => {
  cartStore.sendWhatsApp()
}
</script>

<style scoped>
.cart-drawer {
  background: var(--paper) !important;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 1.4rem 1.6rem;
  background: var(--pink-light);
  position: relative;
}

/* Muescas como el hero */
.cart-header::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 16px;
  background: radial-gradient(circle at 8px 0, transparent 8px, var(--paper) 8px);
  background-size: 16px 16px;
}

.cart-kicker {
  font-family: var(--font-hand);
  font-size: 1.3rem;
  color: var(--pink-strong);
  line-height: 1;
}

.cart-header h2 {
  font-size: 1.6rem;
  display: flex;
  align-items: center;
}

.cerrar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: white;
  color: var(--ink);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: var(--shadow-soft);
  transition: transform 0.2s ease;
}

.cerrar:hover {
  transform: rotate(90deg);
  color: var(--pink-strong);
}

.cart-empty {
  text-align: center;
  padding: 3rem 1.5rem;
}

.cart-empty-icon {
  width: 120px;
  height: 120px;
  margin: 0 auto 1rem;
  border-radius: 50%;
  background: var(--pink-light);
  border: 3px dashed var(--pink);
  display: flex;
  align-items: center;
  justify-content: center;
}

.cart-empty h3 {
  font-size: 1.4rem;
}

.cart-empty p {
  color: var(--ink-soft);
}

.cart-items {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  background: white;
  border-radius: var(--radius);
  padding: 0.9rem;
  box-shadow: var(--shadow-soft);
}

.item-top {
  display: flex;
  gap: 0.9rem;
}

.item-thumb {
  width: 76px;
  height: 76px;
  flex-shrink: 0;
  border-radius: 12px;
  overflow: hidden;
  background: var(--pink-light);
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-info {
  flex: 1;
  min-width: 0;
}

.item-title-row {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
}

.item-title-row h3 {
  font-size: 1.05rem;
  word-break: break-word;
}

.item-remove {
  border: none;
  background: none;
  color: var(--ink-soft);
  cursor: pointer;
  height: 28px;
  width: 28px;
  border-radius: 50%;
  flex-shrink: 0;
}

.item-remove:hover {
  background: var(--pink-light);
  color: var(--pink-strong);
}

.item-price {
  font-size: 0.88rem;
  color: var(--ink-soft);
}

.item-qty-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.4rem;
}

.qty {
  display: inline-flex;
  align-items: center;
  background: var(--mint-light);
  border-radius: 999px;
  padding: 2px;
}

.qty button {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: white;
  color: var(--teal);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.qty span {
  min-width: 34px;
  text-align: center;
  font-weight: 800;
  color: var(--teal);
}

.item-subtotal {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.15rem;
  color: var(--pink-strong);
}

.item-min {
  font-size: 0.8rem;
  color: var(--plum);
  margin-top: 0.3rem;
}

.cart-footer {
  padding: 1rem 1.4rem 1.4rem;
  border-top: 2px dashed rgba(255, 143, 173, 0.45);
  background: var(--paper);
}

.resumen-row {
  display: flex;
  justify-content: space-between;
  color: var(--ink-soft);
  padding: 0.15rem 0;
}

.resumen-row.total {
  font-family: var(--font-display);
  font-size: 1.3rem;
  color: var(--ink);
}

.resumen-row.total strong {
  color: var(--pink-strong);
  font-weight: 800;
}

.btn-vaciar {
  width: 100%;
  margin-top: 0.6rem;
  border: none;
  background: none;
  color: var(--ink-soft);
  font-weight: 700;
  cursor: pointer;
  padding: 0.4rem;
}

.btn-vaciar:hover {
  color: var(--pink-strong);
  text-decoration: underline;
}

.confirm-card {
  border-radius: var(--radius-lg) !important;
  padding: 0.5rem;
}

.confirm-title {
  font-family: var(--font-display);
  font-weight: 700;
}
</style>

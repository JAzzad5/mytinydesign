<template>
  <v-navigation-drawer
    :model-value="cartStore.isOpen"
    @update:model-value="cartStore.isOpen = $event"
    location="right"
    temporary
    width="500"
  >
    <!-- Header -->
    <v-toolbar color="#ff8fad">
      <v-toolbar-title style="color: white">
        <v-icon class="mr-2" color="white">mdi-cart</v-icon>
        Carrito de Compras
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn icon @click="cartStore.closeCart">
        <v-icon color="white">mdi-close</v-icon>
      </v-btn>
    </v-toolbar>

    <!-- Empty State -->
    <v-container v-if="cartStore.items.length === 0" class="text-center pa-8">
      <v-icon size="100" color="grey-lighten-1">mdi-cart-outline</v-icon>
      <p class="text-h6 mt-4">Tu carrito está vacío</p>
      <p class="text-caption text-grey">Agrega productos para comenzar tu cotización</p>
    </v-container>

    <!-- Cart Items -->
    <v-list v-else lines="three" class="px-2">
      <v-list-item v-for="item in cartStore.items" :key="item.id" class="py-4">
        <v-row class="ma-0">
          <v-col cols="3" class="pa-0 pr-3">
            <v-avatar size="80" rounded="lg">
              <v-img :src="item.imagen" :alt="item.nombre" cover></v-img>
            </v-avatar>
          </v-col>

          <v-col cols="9" class="pa-0">
            <div class="d-flex justify-space-between align-start mb-2">
              <h3
                class="text-subtitle-1 font-weight-bold"
                style="word-break: break-word; max-width: 80%"
              >
                {{ item.nombre }}
              </h3>
              <v-btn
                icon="mdi-delete"
                variant="text"
                color="error"
                size="x-small"
                @click="cartStore.removeFromCart(item.id)"
              ></v-btn>
            </div>
            <v-row align="center" class="mb-2">
              <v-col cols="auto">
                <span class="text-h6 font-weight-bold" style="color: #ff6b9d">
                  L{{ item.precio.toFixed(2) }}
                </span>
              </v-col>
              <v-col cols="auto">
                <v-btn-group density="compact" variant="outlined">
                  <v-btn
                    icon="mdi-minus"
                    size="small"
                    @click="decrementQuantity(item.id, item.cantidad)"
                  ></v-btn>
                  <v-btn disabled class="px-4">{{ item.cantidad }}</v-btn>
                  <v-btn
                    icon="mdi-plus"
                    size="small"
                    @click="cartStore.updateQuantity(item.id, item.cantidad + 1)"
                  ></v-btn>
                </v-btn-group>
              </v-col>
            </v-row>

            <v-text-field
              :model-value="item.descripcionPersonalizada"
              @update:model-value="cartStore.updateDescription(item.id, $event)"
              label="Personalización (opcional)"
              placeholder="Ej: Colores, nombres, texto..."
              variant="outlined"
              density="compact"
              hide-details
              class="mb-2"
            ></v-text-field>

            <div class="text-right mb-2">
              <span class="text-caption">Subtotal: </span>
              <span class="font-weight-bold">L{{ (item.precio * item.cantidad).toFixed(2) }}</span>
            </div>
          </v-col>
        </v-row>
      </v-list-item>
    </v-list>

    <!-- Footer with Summary and Actions -->
    <template v-slot:append>
      <v-divider></v-divider>

      <v-container v-if="cartStore.items.length > 0">
        <v-card flat>
          <v-card-text>
            <v-row>
              <v-col cols="6">
                <span class="text-body-1">Total de productos:</span>
              </v-col>
              <v-col cols="6" class="text-right">
                <span class="font-weight-bold">{{ cartStore.totalItems }}</span>
              </v-col>
            </v-row>

            <v-divider class="my-2"></v-divider>

            <v-row>
              <v-col cols="6">
                <span class="text-h6">Total aproximado:</span>
              </v-col>
              <v-col cols="6" class="text-right">
                <span class="text-h6 font-weight-bold" style="color: #ff6b9d">
                  L{{ cartStore.totalPrice.toFixed(2) }}
                </span>
              </v-col>
            </v-row>
          </v-card-text>

          <v-card-actions class="flex-column pa-4 pt-0">
            <v-btn
              block
              size="large"
              color="success"
              prepend-icon="mdi-whatsapp"
              @click="handleCotizar"
              class="mb-2"
            >
              Cotizar por WhatsApp
            </v-btn>

            <v-btn block variant="text" color="error" @click="confirmClearCart">
              Vaciar carrito
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-container>
    </template>
  </v-navigation-drawer>

  <!-- Confirmation Dialog -->
  <v-dialog v-model="showConfirmDialog" max-width="400">
    <v-card>
      <v-card-title class="text-h6"> ¿Vaciar carrito? </v-card-title>
      <v-card-text>
        ¿Estás seguro de que quieres eliminar todos los productos del carrito?
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn variant="text" @click="showConfirmDialog = false"> Cancelar </v-btn>
        <v-btn color="error" variant="text" @click="clearCartConfirmed"> Vaciar </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
const showConfirmDialog = ref(false)

const decrementQuantity = (id, currentQuantity) => {
  if (currentQuantity > 1) {
    cartStore.updateQuantity(id, currentQuantity - 1)
  }
}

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
/* Estilos adicionales si son necesarios */
</style>

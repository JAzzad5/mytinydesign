import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const isOpen = ref(false)

  const addToCart = (producto) => {
    const existingItem = items.value.find((item) => item.id === producto.id)

    if (existingItem) {
      existingItem.cantidad++
    } else {
      items.value.push({
        ...producto,
        cantidad: 1,
        descripcionPersonalizada: '',
      })
    }
  }

  const removeFromCart = (productId) => {
    const index = items.value.findIndex((item) => item.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }

  const updateQuantity = (productId, cantidad) => {
    const item = items.value.find((item) => item.id === productId)
    if (item) {
      item.cantidad = Math.max(1, cantidad)
    }
  }

  const updateDescription = (productId, descripcion) => {
    const item = items.value.find((item) => item.id === productId)
    if (item) {
      item.descripcionPersonalizada = descripcion
    }
  }

  const clearCart = () => {
    items.value = []
  }

  const toggleCart = () => {
    isOpen.value = !isOpen.value
  }

  const openCart = () => {
    isOpen.value = true
  }

  const closeCart = () => {
    isOpen.value = false
  }

  const totalItems = computed(() => {
    return items.value.reduce((total, item) => total + item.cantidad, 0)
  })

  const totalPrice = computed(() => {
    return items.value.reduce((total, item) => total + item.precio * item.cantidad, 0)
  })

  const generateWhatsAppMessage = () => {
    let message = '¡Hola! Me gustaría cotizar los siguientes productos:\n\n'

    items.value.forEach((item, index) => {
      message += `${index + 1}. *${item.nombre}*\n`
      message += `   Cantidad: ${item.cantidad}\n`
      message += `   Precio unitario: L ${item.precio.toFixed(2)}\n`
      if (item.descripcionPersonalizada) {
        message += `   Personalización: ${item.descripcionPersonalizada}\n`
      }
      message += `   Subtotal: L ${(item.precio * item.cantidad).toFixed(2)}\n\n`
    })

    message += `*Total aproximado: L ${totalPrice.value.toFixed(2)}*\n\n`
    message += '¿Podrían confirmar la disponibilidad y el precio final?'

    return encodeURIComponent(message)
  }

  const sendWhatsApp = () => {
    const phoneNumber = '50433663733'
    const message = generateWhatsAppMessage()
    const url = `https://wa.me/${phoneNumber}?text=${message}`
    window.open(url, '_blank')
  }

  return {
    items,
    isOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    updateDescription,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
    totalItems,
    totalPrice,
    generateWhatsAppMessage,
    sendWhatsApp,
  }
})

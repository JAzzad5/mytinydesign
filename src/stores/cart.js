import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { calcularPrecioFinal, normalizarItem } from '../utils/catalogo'

const minimoDe = (item) => Math.max(1, Number(item?.pedidoMinimo) || 1)

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const isOpen = ref(false)

  const addToCart = (producto) => {
    const existingItem = items.value.find((item) => item.id === producto.id)

    if (existingItem) {
      existingItem.cantidad++
    } else {
      const item = normalizarItem(producto)
      items.value.push({
        ...item,
        precioFinal: calcularPrecioFinal(item),
        cantidad: minimoDe(item),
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
      item.cantidad = Math.max(minimoDe(item), Math.floor(Number(cantidad) || 0))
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
    return items.value.reduce((total, item) => total + item.precioFinal * item.cantidad, 0)
  })

  const generateWhatsAppMessage = () => {
    let message = '¡Hola! Me gustaría cotizar los siguientes productos:\n\n'

    items.value.forEach((item, index) => {
      message += `${index + 1}. *${item.nombre}*\n`
      message += `   Cantidad: ${item.cantidad}\n`
      message += `   Precio unitario: L ${item.precioFinal.toFixed(2)}\n`
      if (item.descripcionPersonalizada) {
        message += `   Personalización: ${item.descripcionPersonalizada}\n`
      }
      message += `   Subtotal: L ${(item.precioFinal * item.cantidad).toFixed(2)}\n\n`
    })

    message += `*Total aproximado: L ${totalPrice.value.toFixed(2)}*\n\n`

    const conAnticipo = items.value.filter((item) => Number(item.anticipoPorcentaje) > 0)
    if (conAnticipo.length) {
      message += '*Nota sobre anticipo:*\n'
      conAnticipo.forEach((item) => {
        message += `- ${item.nombre}: ${item.anticipoPorcentaje}% de anticipo\n`
      })
      message += '\n'
    }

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
    minimoDe,
  }
})

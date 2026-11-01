const asArray = (valor) => (Array.isArray(valor) ? valor.filter(Boolean) : [])

const asNumber = (valor, porDefecto = 0) => {
  const n = Number(valor)
  return Number.isFinite(n) ? n : porDefecto
}

// Convierte docs antiguos (imagen string, estado) al modelo actual y rellena valores por defecto
export const normalizarItem = (doc) => {
  let imagenes = asArray(doc.imagenes)
    .map((img) => (typeof img === 'string' ? { url: img, path: null } : img))
    .filter((img) => img && img.url)
  if (!imagenes.length && typeof doc.imagen === 'string' && doc.imagen) {
    imagenes = [{ url: doc.imagen, path: null }]
  }

  return {
    ...doc,
    nombre: doc.nombre || '',
    descripcion: doc.descripcion || '',
    detalles: doc.detalles || '',
    categoria: doc.categoria || '',
    precio: asNumber(doc.precio),
    descuentoFijo: asNumber(doc.descuentoFijo),
    descuentoPorcentual: asNumber(doc.descuentoPorcentual),
    imagenes,
    medidas: doc.medidas || '',
    materiales: asArray(doc.materiales),
    personalizable: asArray(doc.personalizable),
    pedidoMinimo: Math.max(1, Math.floor(asNumber(doc.pedidoMinimo, 1))),
    anticipoPorcentaje: asNumber(doc.anticipoPorcentaje),
    destacado: doc.destacado === true,
    instagramUrl: doc.instagramUrl || '',
  }
}

// Primero el descuento fijo y luego el porcentual; nunca por debajo de 0
export const calcularPrecioFinal = (p) => {
  const precio = Math.max(0, asNumber(p?.precio))
  const fijo = Math.max(0, asNumber(p?.descuentoFijo))
  const porcentaje = Math.min(100, Math.max(0, asNumber(p?.descuentoPorcentual)))
  const final = Math.max(0, precio - fijo) * (1 - porcentaje / 100)
  return Math.round(final * 100) / 100
}

export const tieneDescuento = (p) => calcularPrecioFinal(p) < asNumber(p?.precio)

export const formatearEntrega = (min, max) => {
  const a = Number(min) > 0 ? Number(min) : null
  const b = Number(max) > 0 ? Number(max) : null
  if (a && b && a !== b) return `${Math.min(a, b)}–${Math.max(a, b)} días hábiles`
  const unico = a || b
  if (!unico) return ''
  return `${unico} ${unico === 1 ? 'día hábil' : 'días hábiles'}`
}

export const formatearPrecio = (valor) => `L${asNumber(valor).toFixed(2)}`

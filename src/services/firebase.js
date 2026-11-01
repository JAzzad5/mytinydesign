import { initializeApp } from 'firebase/app'
import { getFirestore, collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore'
import { normalizarItem } from '../utils/catalogo'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)

// Las reglas solo permiten leer docs con visible == true, así que el filtro es obligatorio
const getVisibles = async (coleccion) => {
  const q = query(collection(db, coleccion), where('visible', '==', true))
  const snapshot = await getDocs(q)
  return snapshot.docs.map((d) => normalizarItem({ id: d.id, ...d.data() }))
}

export const getProductosVisibles = () => getVisibles('productos')

export const getServiciosVisibles = () => getVisibles('servicios')

// Filtra en el cliente para no necesitar un índice compuesto
export const getDestacados = async () => {
  const productos = await getProductosVisibles()
  return productos.filter((p) => p.destacado === true)
}

export const getEmpresa = async () => {
  const snapshot = await getDoc(doc(db, 'config', 'empresa'))
  return snapshot.exists() ? snapshot.data() : null
}

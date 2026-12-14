import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { MENU, NOMBRE, precio, wa } from '../data.js'

const STORAGE_KEY = 'sazon-jl-carrito'
const CartContext = createContext(null)

export const useCart = () => useContext(CartContext)

// Lee el carrito guardado y descaarta productos que ya no existan en el menú
function cargar() {
  try {
    const guardado = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    const limpio = {}
    for (const m of MENU) if (guardado[m.nombre] > 0) limpio[m.nombre] = guardado[m.nombre]
    return limpio
  } catch {
    return {}
  }
}

export const textoCantidad = (l) => {
  const u = l.unidad || 'libra'
  return `${l.cantidad} ${u}${l.cantidad === 1 ? '' : 's'}`
}

export function armarMensaje(lineas, total, notas = '') {
  const filas = lineas.map(
    (l) => `• ${textoCantidad(l)} de ${l.nombre} — ${precio(l.precio)} c/${l.unidad || 'libra'} = ${precio(l.subtotal)}`
  )
  let msg = `Hola, quiero hacer este pedido en ${NOMBRE}:\n\n${filas.join('\n')}\n\n*Total: ${precio(total)}*`
  msg += '\n(Precios de referencia; por favor confírmenme disponibilidad y valor final.)'
  if (notas.trim()) msg += `\n\nDirección / notas: ${notas.trim()}`
  return msg
}

export function CartProvider({ children }) {
  const [cantidades, setCantidades] = useState(cargar)
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cantidades)) } catch { /* sin almacenamiento */ }
  }, [cantidades])

  const cambiar = useCallback((nombre, delta) => {
    setCantidades((prev) => {
      const n = (prev[nombre] || 0) + delta
      const next = { ...prev }
      if (n <= 0) delete next[nombre]
      else next[nombre] = n
      return next
    })
  }, [])

  const quitar = useCallback((nombre) => {
    setCantidades((prev) => {
      const next = { ...prev }
      delete next[nombre]
      return next
    })
  }, [])

  const vaciar = useCallback(() => setCantidades({}), [])

  const lineas = useMemo(
    () =>
      MENU.filter((m) => cantidades[m.nombre] > 0).map((m) => ({
        ...m,
        cantidad: cantidades[m.nombre],
        subtotal: m.precio * cantidades[m.nombre],
      })),
    [cantidades]
  )

  const total = lineas.reduce((s, l) => s + l.subtotal, 0)
  const cantidadTotal = lineas.reduce((s, l) => s + l.cantidad, 0)

  const value = {
    lineas, total, cantidadTotal, cantidades,
    cambiar, quitar, vaciar,
    abierto, abrir: () => setAbierto(true), cerrar: () => setAbierto(false),
    enlaceWhatsApp: (notas) => wa(armarMensaje(lineas, total, notas)),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

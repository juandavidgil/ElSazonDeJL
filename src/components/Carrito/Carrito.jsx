import { useEffect, useState } from 'react'
import { Minus, Plus, ShoppingCart, Trash2, X, MessageCircle } from 'lucide-react'
import { useCart, textoCantidad } from '../../context/CartContext.jsx'
import { precio } from '../../data.js'
import './Carrito.css'

export default function Carrito() {
  const { abierto, cerrar, lineas, total, cambiar, quitar, vaciar, enlaceWhatsApp } = useCart()
  const [notas, setNotas] = useState('')

  // Cerrar con Esc y bloquear el scroll del fondo mientras está abierto
  useEffect(() => {
    if (!abierto) return
    const onKey = (e) => e.key === 'Escape' && cerrar()
    document.addEventListener('keydown', onKey)
    const previo = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previo
    }
  }, [abierto, cerrar])

  if (!abierto) return null

  return (
    <div className="cart" role="dialog" aria-modal="true" aria-label="Tu pedido">
      <div className="cart__overlay" onClick={cerrar} />

      <aside className="cart__panel">
        <header className="cart__head">
          <h2>Tu pedido</h2>
          <button className="cart__close" onClick={cerrar} aria-label="Cerrar carrito"><X size={22} /></button>
        </header>

        {lineas.length === 0 ? (
          <div className="cart__empty">
            <ShoppingCart size={40} />
            <p>Tu carrito está vacío.</p>
            <a href="#menu" className="btn btn--primary" onClick={cerrar}>Ver el menú</a>
          </div>
        ) : (
          <>
            <ul className="cart__list">
              {lineas.map((l) => (
                <li key={l.nombre} className="cart__item">
                  <div className="cart__info">
                    <h3>{l.nombre}</h3>
                    <p>{precio(l.precio)} / {l.unidad || 'libra'}</p>
                    <div className="stepper">
                      <button onClick={() => cambiar(l.nombre, -1)} aria-label={`Quitar una ${l.unidad || 'libra'} de ${l.nombre}`}><Minus size={14} /></button>
                      <span>{textoCantidad(l)}</span>
                      <button onClick={() => cambiar(l.nombre, 1)} aria-label={`Agregar una ${l.unidad || 'libra'} de ${l.nombre}`}><Plus size={14} /></button>
                    </div>
                  </div>
                  <div className="cart__side">
                    <strong>{precio(l.subtotal)}</strong>
                    <button className="cart__remove" onClick={() => quitar(l.nombre)} aria-label={`Eliminar ${l.nombre}`}><Trash2 size={16} /></button>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="cart__foot">
              <label>
                Dirección o notas (opcional)
                <textarea rows="2" value={notas} onChange={(e) => setNotas(e.target.value)} placeholder="Ej: Calle 10 # 5-20, sin picante." />
              </label>

              <div className="cart__total">
                <span>Total</span>
                <strong>{precio(total)}</strong>
              </div>
              <small>Precios de referencia. Confirmamos disponibilidad y valor final por WhatsApp.</small>

              <a className="btn btn--primary btn--lg cart__send" target="_blank" rel="noreferrer" href={enlaceWhatsApp(notas)}>
                <MessageCircle size={20} /> Enviar pedido por WhatsApp
              </a>
              <button className="cart__clear" onClick={vaciar}>Vaciar carrito</button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}

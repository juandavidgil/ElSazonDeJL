
import { useState } from 'react'
import { Minus, Plus, ShoppingCart } from 'lucide-react'
import Img from '../Img.jsx'
import { CATEGORIAS, MENU, precio, img } from '../../data.js'
import { useCart } from '../../context/CartContext.jsx'
import './Menu.css'

export default function Menu() {
  const [cat, setCat] = useState('Todos')
  const { cantidades, cambiar } = useCart()

  const items =
    cat === 'Todos'
      ? MENU
      : MENU.filter((m) => m.cat === cat)

  return (
    <section id="menu" className="section section--deep">
      <div className="container">
        <header className="menu__head">
          <p className="eyebrow">Nuestro menú</p>
          <h2 className="h2">Recién salido del humo.</h2>
          <p>
            Elige tus cortes, arma tu pedido y envíalo por WhatsApp con el total.
          </p>
        </header>

        <div className="menu__tabs" role="tablist">
          {CATEGORIAS.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              className={`menu__tab ${cat === c ? 'is-on' : ''}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="menu__grid">
          {items.map((m) => (
            <article key={m.nombre} className="menu__card">
              <div className="menu__media">
                <Img
                  src={m.img.startsWith('esp-') ? img(m.img) : m.img}
                  alt={m.nombre}
                />

                {m.etiqueta && (
                  <span className="menu__badge">{m.etiqueta}</span>
                )}
              </div>

              <div className="menu__body">
                <div className="menu__row">
                  <h3>{m.nombre}</h3>
                  <strong>
                    {precio(m.precio)} / {m.unidad || 'libra'}
                  </strong>
                </div>

                <p>{m.desc}</p>

                {cantidades[m.nombre] ? (
                  <div className="menu__qty">
                    <button onClick={() => cambiar(m.nombre, -1)} aria-label={`Quitar una ${m.unidad || 'libra'} de ${m.nombre}`}><Minus size={16} /></button>
                    <span>{cantidades[m.nombre]} {m.unidad || 'libra'}{cantidades[m.nombre] === 1 ? '' : 's'} en el pedido</span>
                    <button onClick={() => cambiar(m.nombre, 1)} aria-label={`Agregar una ${m.unidad || 'libra'} de ${m.nombre}`}><Plus size={16} /></button>
                  </div>
                ) : (
                  <button className="btn btn--ghost menu__btn" onClick={() => cambiar(m.nombre, 1)}>
                    <ShoppingCart size={16} /> Agregar al pedido
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="menu__nota">
          Precios de referencia en pesos colombianos (COP) por libra.
          Al hacer el pedido confirmamos disponibilidad y valor final.
        </p>
      </div>
    </section>
  )
}

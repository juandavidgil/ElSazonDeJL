import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import Img from '../Img.jsx'
import { CATEGORIAS, MENU, precio, wa, NOMBRE, img } from '../../data.js'
import './Menu.css'

export default function Menu() {
  const [cat, setCat] = useState('Todos')
  const items = cat === 'Todos' ? MENU : MENU.filter((m) => m.cat === cat)

  return (
    <section id="menu" className="section section--deep">
      <div className="container">
        <header className="menu__head">
          <p className="eyebrow">Nuestro menú</p>
          <h2 className="h2">Recién salido del humo.</h2>
          <p>Elige tu corte, escríbenos por WhatsApp y coordinamos disponibilidad y entrega.</p>
        </header>

        <div className="menu__tabs" role="tablist">
          {CATEGORIAS.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={`menu__tab ${cat === c ? 'is-on' : ''}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="menu__grid">
          {items.map((m) => (
            <article key={m.nombre} className="menu__card">
              <div className="menu__media">
                <Img src={img(m.img)} alt={m.nombre} />
                {m.etiqueta && <span className="menu__badge">{m.etiqueta}</span>}
              </div>
              <div className="menu__body">
                <div className="menu__row">
                  <h3>{m.nombre}</h3>
                  <strong>{precio(m.precio)}</strong>
                </div>
                <p>{m.desc}</p>
                <a className="btn btn--ghost menu__btn" target="_blank" rel="noreferrer"
                  href={wa(`Hola, quiero pedir ${m.nombre} (${precio(m.precio)}) de ${NOMBRE}. ¿Está disponible?`)}>
                  <MessageCircle size={16} /> Pedir
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="menu__nota">Precios de referencia en pesos colombianos (COP). Al hacer el pedido confirmamos disponibilidad y valor final.</p>
      </div>
    </section>
  )
}

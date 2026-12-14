
import { ArrowRight, ChevronDown, Flame } from 'lucide-react'
import { HERO_OG, WA_PEDIDO, MENU, precio, img } from '../../data.js'
import './Hero.css'

// Productos actuales del menú
const CINTA = [
  'Pernil de cerdo',
  'Costillas de cerdo',
  'Pechuga de pollo rellena',
  'Pechuga de pollo asada',
  'Pierna pernil de pollo',
]

export default function Hero() {
  // Obtener únicamente productos existentes
  const items = CINTA
    .map((nombre) => MENU.find((m) => m.nombre === nombre))
    .filter(Boolean)

  const fila = [...items, ...items, ...items, ...items]

  return (
    <>
      <section id="inicio" className="hero">
        <div
          className="hero__bg"
          style={{
            backgroundImage: `url(${img('hero')}), url(${HERO_OG})`,
          }}
        />

        <div className="hero__shade" />

        <div className="container hero__content">
          <p className="eyebrow hero__eyebrow">
            Carnes al barril · Colombia
          </p>

          <h1>
            JL: <em>El Sazón</em> de JL
          </h1>

          <p className="hero__lead">
            El auténtico sabor del fuego, directo a tu mesa.
          </p>

          <p className="hero__sub">
            Carnes jugosas, adobos irresistibles y ese toque ahumado que solo el barril puede dar.
          </p>

          <div className="hero__actions">
            <a
              href={WA_PEDIDO}
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary btn--lg hero__main"
            >
              Haz tu pedido <ArrowRight size={18} />
            </a>

            <a href="#menu" className="btn btn--outline btn--lg">
              Explora nuestro menú
            </a>
          </div>

          <ul className="hero__badges">
            {[
              'Cocción lenta al barril',
              'Adobos de la casa',
              'Pedidos por WhatsApp',
            ].map((t) => (
              <li key={t}>
                <Flame size={14} />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <a href="#especialidad" className="hero__scroll">
          Descubre <ChevronDown size={14} />
        </a>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {fila.map((m, i) => (
            <span key={i} className="ticker__item">
              <Flame size={13} />
              <b>{m.nombre}</b>
              <span>
                {precio(m.precio)} / {m.unidad || 'libra'}
              </span>
              <i>·</i>
            </span>
          ))}
        </div>
      </div>
    </>
  )
}

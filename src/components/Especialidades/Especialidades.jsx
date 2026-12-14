
import { ArrowUpRight } from 'lucide-react'
import Img from '../Img.jsx'
import { ESPECIALIDADES, wa, NOMBRE, img } from '../../data.js'
import './Especialidades.css'

export default function Especialidades() {
  return (
    <section id="especialidad" className="section">
      <div className="container">
        <header className="head">
          <div>
            <p className="eyebrow">Nuestra especialidad</p>
            <h2 className="h2">Todo pasa por el barril.</h2>
          </div>

          <p className="head__aside">
            Fuego real, humo de leña y horas de paciencia.
            Así se construye el sabor que nos identifica,
            corte por corte.
          </p>
        </header>

        <div className="esp__grid">
          {ESPECIALIDADES.map((e) => (
            <article key={e.titulo} className="esp__card">
              <div className="esp__media">
                <Img
                  src={e.img.startsWith('esp-') ? img(e.img) : e.img}
                  alt={e.titulo}
                />
                <div className="esp__shade" />
                <h3>{e.titulo}</h3>
              </div>

              <div className="esp__body">
                <p>{e.texto}</p>

                <a
                  className="link-orange"
                  target="_blank"
                  rel="noreferrer"
                  href={wa(
                    `Hola, quiero pedir ${e.pedido} de ${NOMBRE}. ¿Me compartes disponibilidad y precio por libra?`
                  )}
                >
                  Pedir por WhatsApp <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

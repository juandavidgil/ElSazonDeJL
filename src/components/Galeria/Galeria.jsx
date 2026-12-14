
import Img from '../Img.jsx'
import { GALERIA } from '../../data.js'
import './Galeria.css'

export default function Galeria() {
  return (
    <section id="galeria" className="section section--deep">
      <div className="container">
        <header className="gal__head">
          <p className="eyebrow">Galería gastronómica</p>
          <h2 className="h2">
            Humo, brasas<br />y mesa servida.
          </h2>
        </header>

        <div className="gal__grid">
          {GALERIA.map((f, i) => (
            <figure
              key={`${f.alt}-${i}`}
              className={`gal__item gal__item--${i + 1}`}
            >
              <Img src={f.src} alt={f.alt} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

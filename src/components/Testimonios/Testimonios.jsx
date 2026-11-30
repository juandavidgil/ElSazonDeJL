import { Quote, Star } from 'lucide-react'
import { wa, NOMBRE } from '../../data.js'
import './Testimonios.css'

export default function Testimonios() {
  return (
    <section id="testimonios" className="section section--soft">
      <div className="container">
        <header className="head">
          <div>
            <p className="eyebrow">Lo que dicen en la mesa</p>
            <h2 className="h2">Reseñas de nuestros clientes.</h2>
          </div>
          <p className="head__aside">Publicamos solo reseñas reales, con el permiso de quien nos las comparte.</p>
        </header>

        <div className="test__box">
          <div className="test__text">
            <Quote size={34} />
            <h3>Este espacio está reservado para las reseñas de quienes ya probaron nuestras carnes.</h3>
            <p>Aún no publicamos testimonios. Cuando nuestros clientes nos cuenten su experiencia, aparecerán aquí con su nombre y su plato favorito.</p>
          </div>
          <a className="btn btn--ghost test__btn" target="_blank" rel="noreferrer" href={wa(`Hola, quiero contarles mi experiencia con ${NOMBRE}.`)}>
            <Star size={16} /> Contarnos mi experiencia
          </a>
        </div>
      </div>
    </section>
  )
}

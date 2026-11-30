import { Flame, CookingPot, Droplets, Users, Timer, Soup } from 'lucide-react'
import Img from '../Img.jsx'
import { RAZONES, img } from '../../data.js'
import './Nosotros.css'

const ICONOS = { flame: Flame, pot: CookingPot, drops: Droplets, users: Users }

export default function Nosotros() {
  return (
    <>
      <section className="section razones">
        <div className="container">
          <header className="razones__head">
            <p className="eyebrow">Por qué elegir JL</p>
            <h2 className="h2">Cuatro razones para volver por más.</h2>
          </header>
          <div className="razones__grid">
            {RAZONES.map((r, i) => {
              const Icono = ICONOS[r.icono]
              return (
                <article key={r.titulo} className="razon">
                  <div className="razon__top">
                    <span className="razon__icon"><Icono size={20} /></span>
                    <span className="razon__num">0{i + 1}</span>
                  </div>
                  <h3>{r.titulo}</h3>
                  <p>{r.texto}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section id="historia" className="section section--bordered historia">
        <div className="container historia__grid">
          <div className="historia__media">
            <div className="historia__main"><Img src={img('historia-1')} alt="Adobo aplicado a mano sobre un corte de res" /></div>
            <div className="historia__small"><Img src={img('historia-2')} alt="Barril de cocción con brasas encendidas" /></div>
          </div>
          <div className="historia__text">
            <p className="eyebrow">Nuestra historia</p>
            <h2 className="h2">Nuestra pasión se cocina a fuego lento.</h2>
            <p className="historia__lead">En JL: El Sazón de JL creemos que una buena comida reúne a las personas. Por eso, cada preparación combina pasión por el fuego, adobos especiales y el auténtico sabor de las carnes al barril.</p>
            <p className="historia__p">No hay prisas: el barril marca el ritmo. Mientras el humo trabaja, nosotros cuidamos el punto exacto de cada corte para que llegue a tu mesa jugoso, caliente y con ese aroma que se queda en la memoria.</p>
            <ul className="historia__tags">
              <li><Timer size={16} />Cocción lenta</li>
              <li><Flame size={16} />Humo de leña</li>
              <li><Soup size={16} />Adobos propios</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

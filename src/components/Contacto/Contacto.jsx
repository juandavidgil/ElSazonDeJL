import { useState } from 'react'
import { MessageCircle, Clock, MapPin, Send } from 'lucide-react'
import { WA_PEDIDO, HORARIO, UBICACION, wa, NOMBRE } from '../../data.js'
import './Contacto.css'

export default function Contacto() {
  const [f, setF] = useState({ nombre: '', contacto: '', mensaje: '' })
  const cambiar = (e) => setF({ ...f, [e.target.name]: e.target.value })
  const enviar = (e) => {
    e.preventDefault()
    window.open(wa(`Hola, soy ${f.nombre} (${f.contacto}). Consulta para ${NOMBRE}: ${f.mensaje}`), '_blank', 'noopener')
  }

  return (
    <>
      <section className="section section--bordered cta">
        <div className="container cta__inner">
          <p className="eyebrow">Pedidos por WhatsApp</p>
          <h2 className="h2">¿Se te antojó? <em>¡Enciende tu antojo con JL!</em></h2>
          <p className="cta__text">Escríbenos y te compartimos el menú del día, la disponibilidad y la forma de entrega. Preparamos tu pedido al barril, recién salido del humo.</p>
          <a href={WA_PEDIDO} target="_blank" rel="noreferrer" className="btn btn--primary cta__btn"><MessageCircle size={22} /> Pedir por WhatsApp</a>
          <div className="cta__meta">
            <span><Clock size={16} />{HORARIO}</span>
            <span><MapPin size={16} />{UBICACION}</span>
          </div>
        </div>
      </section>

      <section id="contacto" className="section section--deep">
        <div className="container con__grid">
          <div className="con__info">
            <p className="eyebrow">Consultas</p>
            <h2 className="h2">¿Tienes una pregunta? Escríbenos.</h2>
            <p className="con__lead">Cuéntanos qué necesitas: un pedido especial, una picada para un evento o los tiempos de entrega. Te respondemos por WhatsApp.</p>
            <div className="con__datos">
              <p><b>Horarios:</b> {HORARIO}</p>
              <p><b>Ubicación:</b> {UBICACION}</p>
              <p>Ventas exclusivamente a domicilio · Pedidos por WhatsApp</p>
            </div>
            <a href={WA_PEDIDO} target="_blank" rel="noreferrer" className="link-orange">Prefiero escribir por WhatsApp</a>
          </div>

          <form className="con__form" onSubmit={enviar}>
            <label>Nombre
              <input name="nombre" value={f.nombre} onChange={cambiar} placeholder="Tu nombre" required />
            </label>
            <label>WhatsApp o teléfono
              <input name="contacto" value={f.contacto} onChange={cambiar} placeholder="300 000 0000" required />
            </label>
            <label>¿Qué necesitas?
              <textarea name="mensaje" rows="5" value={f.mensaje} onChange={cambiar} placeholder="Ej: quiero una picada para 10 personas el sábado." required />
            </label>
            <button type="submit" className="btn btn--primary con__submit"><Send size={16} /> Enviar consulta</button>
            <small>Usamos tus datos solo para responderte.</small>
          </form>
        </div>
      </section>
    </>
  )
}

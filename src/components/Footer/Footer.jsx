import { MessageCircle, Mail, Clock, MapPin, Instagram, Facebook } from 'lucide-react'
import { WA_PEDIDO, TELEFONO_VISIBLE, EMAIL, HORARIO, UBICACION } from '../../data.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="logo">
            <span className="logo__mark">JL</span>
            <span className="logo__text"><strong>JL: EL SAZÓN DE JL</strong><small>Carnes al barril</small></span>
          </div>
          <p>El auténtico sabor del barril llega hasta tu puerta.</p>
        </div>

        <div>
          <h4>Pedidos</h4>
          <ul>
            <li><MessageCircle size={16} /><a href={WA_PEDIDO} target="_blank" rel="noreferrer">{TELEFONO_VISIBLE}</a></li>
            <li><Mail size={16} /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li className="footer__plain">Ventas exclusivamente a domicilio · Pedidos por WhatsApp</li>
          </ul>
        </div>

        <div>
          <h4>Horarios y ubicación</h4>
          <ul>
            <li><Clock size={16} /><span>{HORARIO}</span></li>
            <li><MapPin size={16} /><span>{UBICACION}</span></li>
          </ul>
        </div>
{/* 
        <div>
          <h4>Síguenos</h4>
          <div className="footer__social">
            <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="https://facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={18} /></a>
            <a href={WA_PEDIDO} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={18} /></a>
          </div>
        </div> */}
      </div>

      <div className="container footer__bar">
        <span>© 2026 JL: El Sazón de JL. Todos los derechos reservados. || Desarrollado por ApexScale</span>
        <span>Hecho a fuego lento · Colombia</span>
      </div>

      <a href={WA_PEDIDO} target="_blank" rel="noreferrer" className="footer__fab"><MessageCircle size={18} /> Pide por WhatsApp</a>
    </footer>
  )
}

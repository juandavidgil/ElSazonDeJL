import { useEffect, useState } from 'react'
import { Menu as MenuIcon, X } from 'lucide-react'
import { NAV, WA_PEDIDO } from '../../data.js'
import './Navbar.css'

export default function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const [progreso, setProgreso] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgreso(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="navbar">
      <div className="navbar__progress" style={{ width: `${progreso}%` }} />
      <div className="container navbar__inner">
        <a href="#inicio" className="logo" onClick={() => setAbierto(false)}>
          <span className="logo__mark">JL</span>
          <span className="logo__text"><strong>EL SAZÓN DE JL</strong><small>Carnes al barril</small></span>
        </a>

        <nav className="navbar__links" aria-label="Principal">
          {NAV.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>

        <a href={WA_PEDIDO} target="_blank" rel="noreferrer" className="btn btn--primary navbar__cta">Haz tu pedido</a>

        <button className="navbar__burger" aria-label="Abrir menú" aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>
          {abierto ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {abierto && (
        <div className="navbar__mobile">
          {NAV.map((l) => <a key={l.href} href={l.href} onClick={() => setAbierto(false)}>{l.label}</a>)}
          <a href={WA_PEDIDO} target="_blank" rel="noreferrer" className="btn btn--primary">Haz tu pedido por WhatsApp</a>
        </div>
      )}
    </header>
  )
}

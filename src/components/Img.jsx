import { useState } from 'react'

// Muestra la foto; si el archivo aún no existe en /public/images, deja el fondo oscuro.
export default function Img({ src, alt = '', className = '' }) {
  const [ok, setOk] = useState(true)
  if (!ok) return null
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setOk(false)} />
}

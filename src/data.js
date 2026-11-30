export const NOMBRE = 'JL: El Sazón de JL'
export const TELEFONO = '573000000000'
export const TELEFONO_VISIBLE = '+57 300 000 0000'
export const EMAIL = 'pedidos@elsazondejl.com'
export const HORARIO = 'Atención por WhatsApp · lunes a domingo, 10:00 a 20:00'
export const UBICACION = 'Dirección por confirmar · Colombia'
export const HERO_OG =
  'https://media.base44.com/images/public/6b03792dc335a056b33848ba/95bfcf43b_generated_b3294487.png'

// Las fotos van en /public/images. Si tus archivos son .png, cambia solo esta línea.
const EXT = 'jpg'
export const img = (n) => `/images/${n}.${EXT}`

export const wa = (t) => `https://wa.me/${TELEFONO}?text=${encodeURIComponent(t)}`
export const WA_PEDIDO = wa(`Hola, quiero hacer un pedido en ${NOMBRE}. ¿Me compartes el menú y la disponibilidad?`)

export const NAV = [
  { href: '#especialidad', label: 'Especialidad' },
  { href: '#menu', label: 'Menú' },
  { href: '#historia', label: 'Historia' },
  { href: '#galeria', label: 'Galería' },
  { href: '#contacto', label: 'Contacto' },
]

export const ESPECIALIDADES = [
  { titulo: 'Carne al barril', img: 'esp-carne', pedido: 'carne al barril', texto: 'Res con adobo de la casa y horas de humo lento hasta que se deshace en el plato.' },
  { titulo: 'Pollo al barril', img: 'esp-pollo', pedido: 'pollo al barril', texto: 'Piel dorada, carne jugosa y un ahumado profundo que se siente desde el primer bocado.' },
  { titulo: 'Costillas al barril', img: 'esp-costillas', pedido: 'costillas al barril', texto: 'Costillas de cerdo glaseadas, caramelizadas por fuera y tiernas por dentro.' },
  { titulo: 'Cerdo al barril', img: 'esp-cerdo', pedido: 'cerdo al barril', texto: 'Cortes especiales de cerdo con corteza crujiente y todo el jugo conservado.' },
  { titulo: 'Picadas especiales', img: 'esp-picadas', pedido: 'picadas especiales', texto: 'Para compartir: carnes, acompañamientos y salsas de la casa en una sola tabla.' },
  { titulo: 'Adobos de la casa', img: 'esp-adobos', pedido: 'adobos de la casa', texto: 'Nuestra mezcla de especias y reposos largos: el secreto detrás de cada preparación.' },
]

export const CATEGORIAS = ['Todos', 'Res', 'Pollo', 'Costillas', 'Cerdo', 'Picadas', 'Combos']

export const MENU = [
  { nombre: 'Punta de anca al barril', precio: 68000, cat: 'Res', img: 'menu-punta-de-anca', etiqueta: 'Favorito del barril', desc: '500 g de punta de anca ahumada, cortada en láminas y bañada en su propio jugo.' },
  { nombre: 'Muchacho al barril', precio: 62000, cat: 'Res', img: 'menu-muchacho', desc: 'Cocción lenta de 8 horas: corteza oscura, centro rosado y chimichurri de la casa.' },
  { nombre: 'Medio pollo al barril', precio: 38000, cat: 'Pollo', img: 'menu-medio-pollo', desc: 'Medio pollo marinado 12 horas en adobo de la casa y ahumado hasta dorar la piel.' },
  { nombre: 'Media costilla BBQ', precio: 52000, cat: 'Costillas', img: 'menu-media-costilla', etiqueta: 'Promoción de la semana', desc: 'Media rack de costillas de cerdo con glaseado de panela y ají, caramelizadas al barril.' },
  { nombre: 'Chuleta ahumada de cerdo', precio: 42000, cat: 'Cerdo', img: 'menu-chuleta', desc: 'Chuleta gruesa con corteza de especias, jugosa por dentro y ahumada al punto.' },
  { nombre: 'Picada JL para 2', precio: 89000, cat: 'Picadas', img: 'menu-picada-2', desc: 'Res, pollo, costilla, papas criollas, plátano y salsas. Ideal para dos personas.' },
  { nombre: 'Picada JL familiar', precio: 149000, cat: 'Picadas', img: 'menu-picada-familiar', etiqueta: 'Para compartir', desc: 'La tabla grande: cuatro carnes, acompañamientos y salsas para compartir en familia.' },
  { nombre: 'Combo fin de semana', precio: 119000, cat: 'Combos', img: 'menu-combo', etiqueta: 'Combo', desc: 'Res, costilla y pollo con papas, plátano y salsas. Viernes, sábado y domingo.' },
]
export const precio = (n) => `$ ${n.toLocaleString('es-CO')}`

export const RAZONES = [
  { icono: 'flame', titulo: 'Adobos especiales de la casa', texto: 'Mezclas propias de especias, ajíes y hierbas que reposan en la carne por horas antes de tocar el fuego.' },
  { icono: 'pot', titulo: 'Auténtica cocción al barril', texto: 'Humo real de leña y carbón, calor constante y paciencia: nada de atajos ni hornos apurados.' },
  { icono: 'drops', titulo: 'Carnes jugosas y llenas de sabor', texto: 'Sellado que atrapa el jugo y un ahumado parejo que llega hasta el centro de cada corte.' },
  { icono: 'users', titulo: 'Preparaciones para compartir', texto: 'Picadas, combos y tablas pensadas para que la mesa se llene de gente y de conversación.' },
]

export const GALERIA = [
  { src: 'galeria-1', alt: 'La mesa completa, recién servida' },
  { src: 'galeria-2', alt: 'El glaseado que se carameliza al barril' },
  { src: 'galeria-3', alt: 'Barril encendido, humo de leña' },
  { src: 'galeria-4', alt: 'Corte a corte, jugoso por dentro' },
]

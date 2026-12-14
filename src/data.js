import pernil_de_cerdo from './assets/pernil (12).jpeg'
import pechuga_rellena from './assets/pechuga (13).jpeg'
import costilla_de_cerdo from './assets/costilla (6).jpeg'

// PERNIL
import pernil_1 from './assets/pernil (1).jpeg'
import pernil_2 from './assets/pernil (2).jpeg'
import pernil_3 from './assets/pernil (3).jpeg'
import pernil_4 from './assets/pernil (4).jpeg'
import pernil_5 from './assets/pernil (5).jpeg'
import pernil_6 from './assets/pernil (6).jpeg'
import pernil_7 from './assets/pernil (7).jpeg'
import pernil_8 from './assets/pernil (8).jpeg'
import pernil_9 from './assets/pernil (9).jpeg'
import pernil_10 from './assets/pernil (10).jpeg'
import pernil_11 from './assets/pernil (11).jpeg'
import pernil_13 from './assets/pernil (13).jpeg'
import pernil_14 from './assets/pernil (14).jpeg'
import pernil_15 from './assets/pernil (15).jpeg'

// COSTILLAS
import costilla_1 from './assets/costilla (1).jpeg'
import costilla_2 from './assets/costilla (2).jpeg'
import costilla_4 from './assets/costilla (4).jpeg'
import costilla_8 from './assets/costilla (8).jpeg'
import costilla_9 from './assets/costilla (9).jpeg'
import costilla_10 from './assets/costilla (10).jpeg'

import costilla_12 from './assets/costilla (12).jpeg'
import costilla_13 from './assets/costilla (13).jpeg'

// PECHUGAS
import pechuga_1 from './assets/pechuga (1).jpeg'
import pechuga_2 from './assets/pechuga (2).jpeg'
import pechuga_3 from './assets/pechuga (3).jpeg'
import pechuga_4 from './assets/pechuga (4).jpeg'
import pechuga_5 from './assets/pechuga (5).jpeg'
import pechuga_6 from './assets/pechuga (6).jpeg'
import pechuga_7 from './assets/pechuga (7).jpeg'
import pechuga_8 from './assets/pechuga (8).jpeg'
import pechuga_9 from './assets/pechuga (9).jpeg'
import pechuga_10 from './assets/pechuga (10).jpeg'
import pechuga_11 from './assets/pechuga (11).jpeg'
import pechuga_12 from './assets/pechuga (12).jpeg'


export const NOMBRE = 'JL: El Sazón de JL'
export const TELEFONO = '573172100422'
export const TELEFONO_VISIBLE = '+57 317 2100422'
export const EMAIL = 'pedidos@elsazondejl.com'
export const HORARIO = 'Atención por WhatsApp · lunes a domingo, 10:00 a 20:00'
export const UBICACION = 'Dirección por confirmar · Colombia'

export const HERO_OG =
  'https://media.base44.com/images/public/6b03792dc335a056b33848ba/95bfcf43b_generated_b3294487.png'

// Imágenes ubicadas en public/images
const EXT = 'jpg'
export const img = (n) => `/images/${n}.${EXT}`

export const wa = (t) =>
  `https://wa.me/${TELEFONO}?text=${encodeURIComponent(t)}`

export const WA_PEDIDO = wa(
  `Hola, quiero hacer un pedido en ${NOMBRE}. ¿Me compartes el menú y la disponibilidad?`
)

export const NAV = [
  { href: '#especialidad', label: 'Especialidad' },
  { href: '#menu', label: 'Menú' },
  { href: '#historia', label: 'Historia' },
  { href: '#galeria', label: 'Galería' },
  { href: '#contacto', label: 'Contacto' },
]

// Especialidades
export const ESPECIALIDADES = [
  {
    titulo: 'Pernil de cerdo',
    img: pernil_de_cerdo,
    pedido: 'Pernil de cerdo',
    texto: 'Pernil de cerdo preparado con adobos especiales y cocción lenta al barril.',
  },
  {
    titulo: 'Pollo al barril',
    img: 'esp-pollo',
    pedido: 'pollo al barril',
    texto: 'Piel dorada, carne jugosa y un ahumado profundo que se siente desde el primer bocado.',
  },
  {
    titulo: 'Costillas al barril',
    img: costilla_de_cerdo,
    pedido: 'costillas al barril',
    texto: 'Costillas de cerdo glaseadas, caramelizadas por fuera y tiernas por dentro.',
  },

  {
    titulo: 'Adobos de la casa',
    img: 'esp-adobos',
    pedido: 'adobos de la casa',
    texto: 'Nuestra mezcla de especias y reposos largos: el secreto detrás de cada preparación.',
  },
]

export const CATEGORIAS = ['Todos', 'Cerdo', 'Pollo']

// Menú
export const MENU = [
  {
    nombre: 'Pernil de cerdo',
    precio: 25000,
    cat: 'Cerdo',
    img: pernil_de_cerdo,
    etiqueta: 'Especialidad de la casa',
    unidad: 'libra',
    desc: 'Pernil de cerdo preparado con adobos especiales y cocción lenta al barril.',
  },
  {
    nombre: 'Costillas de cerdo',
    precio: 20000,
    cat: 'Cerdo',
    img: costilla_de_cerdo,
    unidad: 'libra',
    desc: 'Costillas de cerdo glaseadas y preparadas al barril, jugosas y llenas de sabor.',
  },
  {
    nombre: 'Pechuga de pollo rellena',
    precio: 20000,
    cat: 'Pollo',
    img: pechuga_rellena,
    etiqueta: 'Especial',
    unidad: 'libra',
    desc: 'Pechuga de pollo rellena, preparada con el toque especial de la casa.',
  },
  {
    nombre: 'Pechuga de pollo asada',
    precio: 14000,
    cat: 'Pollo',
    img: 'esp-pollo',
    unidad: 'libra',
    desc: 'Pechuga de pollo asada, dorada y preparada con nuestros adobos.',
  },
  {
    nombre: 'Pierna pernil de pollo',
    precio: 11000,
    cat: 'Pollo',
    img: 'esp-pollo',
    unidad: 'libra',
    desc: 'Pierna pernil de pollo asada al barril, con piel dorada y carne jugosa.',
  },
]

export const precio = (n) => `$ ${n.toLocaleString('es-CO')}`

// Razones para elegirnos
export const RAZONES = [
  {
    icono: 'flame',
    titulo: 'Adobos especiales de la casa',
    texto: 'Mezclas propias de especias, ajíes y hierbas que reposan en la carne por horas antes de tocar el fuego.',
  },
  {
    icono: 'pot',
    titulo: 'Auténtica cocción al barril',
    texto: 'Humo real de leña y carbón, calor constante y paciencia: nada de atajos ni hornos apurados.',
  },
  {
    icono: 'drops',
    titulo: 'Carnes jugosas y llenas de sabor',
    texto: 'Sellado que atrapa el jugo y un ahumado parejo que llega hasta el centro de cada corte.',
  },
]

// Galería


export const GALERIA = [
  // Pernil de cerdo
  { src: pernil_de_cerdo, alt: 'Pernil de cerdo al barril' },
  { src: pernil_1, alt: 'Pernil de cerdo 1' },
  { src: pernil_2, alt: 'Pernil de cerdo 2' },
  { src: pernil_3, alt: 'Pernil de cerdo 3' },
  { src: pernil_4, alt: 'Pernil de cerdo 4' },
  { src: pernil_5, alt: 'Pernil de cerdo 5' },
  { src: pernil_6, alt: 'Pernil de cerdo 6' },
  { src: pernil_7, alt: 'Pernil de cerdo 7' },
  { src: pernil_8, alt: 'Pernil de cerdo 8' },
  { src: pernil_9, alt: 'Pernil de cerdo 9' },
  { src: pernil_10, alt: 'Pernil de cerdo 10' },
  { src: pernil_11, alt: 'Pernil de cerdo 11' },
  { src: pernil_13, alt: 'Pernil de cerdo 13' },
  { src: pernil_14, alt: 'Pernil de cerdo 14' },
  { src: pernil_15, alt: 'Pernil de cerdo 15' },

  // Costillas
  { src: costilla_de_cerdo, alt: 'Costillas de cerdo 6' },
  { src: costilla_1, alt: 'Costillas de cerdo 1' },
  { src: costilla_2, alt: 'Costillas de cerdo 2' },
  { src: costilla_4, alt: 'Costillas de cerdo 4' },
  { src: costilla_8, alt: 'Costillas de cerdo 8' },
  { src: costilla_9, alt: 'Costillas de cerdo 9' },
  { src: costilla_10, alt: 'Costillas de cerdo 10' },
  { src: costilla_12, alt: 'Costillas de cerdo 12' },
  { src: costilla_13, alt: 'Costillas de cerdo 13' },

  // Pechugas
  { src: pechuga_rellena, alt: 'Pechuga de pollo 13' },
  { src: pechuga_1, alt: 'Pechuga de pollo 1' },
  { src: pechuga_2, alt: 'Pechuga de pollo 2' },
  { src: pechuga_3, alt: 'Pechuga de pollo 3' },
  { src: pechuga_4, alt: 'Pechuga de pollo 4' },
  { src: pechuga_5, alt: 'Pechuga de pollo 5' },
  { src: pechuga_6, alt: 'Pechuga de pollo 6' },
  { src: pechuga_7, alt: 'Pechuga de pollo 7' },
  { src: pechuga_8, alt: 'Pechuga de pollo 8' },
  { src: pechuga_9, alt: 'Pechuga de pollo 9' },
  { src: pechuga_10, alt: 'Pechuga de pollo 10' },
  { src: pechuga_11, alt: 'Pechuga de pollo 11' },
  { src: pechuga_12, alt: 'Pechuga de pollo 12' },
]

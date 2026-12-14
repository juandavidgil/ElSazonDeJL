import Navbar from '../components/Navbar/Navbar.jsx'
import Hero from '../components/Hero/Hero.jsx'
import Especialidades from '../components/Especialidades/Especialidades.jsx'
import Menu from '../components/Menu/Menu.jsx'
import Nosotros from '../components/Nosotros/Nosotros.jsx'
import Galeria from '../components/Galeria/Galeria.jsx'
import Testimonios from '../components/Testimonios/Testimonios.jsx'
import Contacto from '../components/Contacto/Contacto.jsx'
import Footer from '../components/Footer/Footer.jsx'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
     {/*    <Especialidades /> */}
        <Menu />
        <Nosotros />
        <Galeria />
        <Testimonios />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}

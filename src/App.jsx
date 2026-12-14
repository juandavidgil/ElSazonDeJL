import Home from './pages/Home.jsx'
import Carrito from './components/Carrito/Carrito.jsx'
import { CartProvider } from './context/CartContext.jsx'

export default function App() {
  return (
    <CartProvider>
      <Home />
      <Carrito />
    </CartProvider>
  )
}

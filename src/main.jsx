import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import Header from './Header.jsx'
// import Index from './Index.jsx'
// import QuienesSomos from './QuienesSomos.jsx'
// import Galeria from './Galeria.jsx'
// import Reserva from './Reserva.jsx'
// import Footer from './Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    {/*<QuienesSomos />
    <Galeria />
    <Reserva />
    <Footer />*/}
  </StrictMode>,
)

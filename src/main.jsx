import { StrictMode, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import Header from './Header.jsx'
import Inicio from './Inicio.jsx'
import QuienesSomos from './QuienesSomos.jsx'
// import Galeria from './Galeria.jsx'
// import Reserva from './Reserva.jsx'
// import Footer from './Footer.jsx'

function Main() {
    const inicioRef = useRef(null);

    return (
        <>
            <Header inicioRef={inicioRef} />
            <Inicio inicioRef={inicioRef} />
            <QuienesSomos />
            {/*
            <Galeria />
            <Reserva />
            <Footer />*/}
        </>
    );
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Main />
    </StrictMode>,
)
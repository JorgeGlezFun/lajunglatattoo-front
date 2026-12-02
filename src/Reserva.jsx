import './index.css';

import { motion, useScroll, useTransform } from 'motion/react';

import logoMovil from '/home/jorge/Proyectos/lajunglatattoo-front/src/assets/img/logos/la-jungla-logo-bl.png';
function Reserva( ) {

const inputsTexto = `bg-white
                    border-t-1 border-x-1 border-t-black border-x-black
                    border-b-2 border-b-[#d25f26]
                    focus:border-t-1 focus:border-x-1
                    focus:border-t-black focus:border-x-black
                    focus:border-b-2 focus:border-b-[#1b330b]
                    p-1 rounded-t-lg
                    text-black font-light inset-shadow-xl`

    const datosNombre = `flex flex-col`

    return (
        <>
            <section
                
                id="inicio"
                className="
                    relative isolate
                    min-h-screen
                    flex flex-col items-center justify-center
                    font-roboto-slab
                    overflow-hidden
                    select-none
                "
            >
                <h1>Reserva tu cita</h1>
                <form
                    className="flex flex-col text-[#d25f26] font-semibold gap-2"
                >
                    <div
                        className="flex flex-row gap-4"
                    >
                        <div
                            className={datosNombre}
                        >
                            <label>Nombre</label>
                            <input type="text" className={inputsTexto}/>
                        </div>
                        <div
                            className={datosNombre}
                        >
                            <label>Apellidos</label>
                            <input type="text" className={inputsTexto}/>
                        </div>
                    </div>
                    <label>Correo Electrónico</label>
                    <input type="text" className={inputsTexto}/>
                    <label>Teléfono</label>
                    <input type="text" className={inputsTexto}/>
                    <label>Mensaje</label>
                    <textarea type="text" className={inputsTexto}/>
                </form>
                <h1>Donde nos encontramos</h1>
            </section>
        </>
    )
}

export default Reserva
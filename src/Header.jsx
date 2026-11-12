import './index.css';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logoMovil from '/home/jorge/Proyectos/lajunglatattoo-front/src/assets/img/la-jungla-logo-bl.png';

function Header() {
    const [movil, setMovil] = useState(false)
    console.log(movil)
    const enlaces = [
        {
            "titulo": "Inicio",
            "href": "/",
            "duracion": 0
        },
        {
            "titulo": "Quiénes somos",
            "href": "/",
            "duracion": 0.1
        },
        {
            "titulo": "Galería",
            "href": "/",
            "duracion": 0.2
        },
        {
            "titulo": "Eventos",
            "href": "/",
            "duracion": 0.3
        },
        {
            "titulo": "Reservar",
            "href": "/",
            "duracion": 0.4
        }
    ]

    const tamano_burger = "w-5 h-5 m-1 p-0.5 rounded-xs hover:bg-[#d25f26] transition duration-300 ease-in-out"

    const navVariants = {
    abierto: {
        height: "auto",
        transition: {
            duration: 0.4,
            when: "beforeChildren",
        }
        },
        cerrado: {
            height: 0,
            transition: {
                duration: 0.4,
                when: "afterChildren",
            }
        }
    }

    const enlaceVariants = {
        abierto: (delay) => ({
            opacity: 1,
            x: 0,
            p: 4,
            transition: {
                delay,
                duration: 0.25
            }
        }),
        cerrado: (delay) => ({
            opacity: 0,
            x: -15,
            p: 0,
            transition: {
                delay: 0.4 - delay,
                duration: 0.15
            }
        })
    }

    return (
        <>
            {/*Header movil*/}
            <header
                className="lg:hidden bg-[#f8f3e6] font-roboto-slab"
            >
                <nav
                    className="flex justify-between"
                >
                    <div 
                        className="w-7"
                    />
                    <a 
                        className="w-8"
                        href="/"    
                    >
                        <img src={logoMovil} alt="Logo La Jungla Tattoo"/>
                    </a>
                    <button
                        type="button"
                        onClick={() => setMovil(prev => !prev)}
                    >
                        { movil ? <X className={tamano_burger}/> : <Menu className={tamano_burger}/>}
                    </button>
                </nav>
                <AnimatePresence>
                    {movil && (
                        <motion.nav
                            className="flex flex-col w-full overflow-hidden"
                            initial="cerrado"
                            animate="abierto"
                            exit="cerrado"
                            variants={navVariants}
                        >
                            {enlaces.map((enlace) => (
                                <motion.a
                                    key={enlace.titulo}
                                    href={enlace.href}
                                    custom={enlace.duracion}
                                    variants={enlaceVariants}
                                    className="
                                        mb-2 mx-4 py-1 text-[8px] text-[#1b330b] border-b-1 border-[#1b330b]
                                        hover:bg-[#d25f26] transition duration-300 ease-in-out"
                                >
                                    {enlace.titulo}
                                </motion.a>
                            ))}
                        </motion.nav>
                    )}
                </AnimatePresence>
            </header>

            {/*Header ordenador*/}
            <header
                className="
                    hidden 
                    xl:flex xl:flex-col items-center justify-center
                    bg-[#f8f3e6] font-roboto-slab
                    "
            >
                <nav
                    className="flex flex-row gap-2 w-2/3 bg-red-500 justify-between"
                >
                    <a 
                        className="w-16"
                        href="/"    
                    >
                        <img src={logoMovil} alt="Logo La Jungla Tattoo"/>
                    </a>
                    <div
                        className="flex flex-row"
                    >
                        {enlaces.map((enlace) => (
                                <a
                                    href={enlace['href']}
                                    className="flex items-center justify-center w-32 h-auto"
                                >
                                    {enlace['titulo']}
                                </a>
                                )
                            )
                        }
                    </div>
                </nav>
            </header>
        </>
    )
}

export default Header

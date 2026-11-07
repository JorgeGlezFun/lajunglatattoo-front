import './index.css';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function Header() {
    const [movil, setMovil] = useState(false)
    console.log(movil)
    const enlaces = [
        {
            "titulo": "Inicio",
            "href": "/",
        },
        {
            "titulo": "Quiénes somos",
            "href": "/",
        },
        {
            "titulo": "Galería",
            "href": "/",
        },
        {
            "titulo": "Eventos",
            "href": "/",
        },
        {
            "titulo": "Reservar",
            "href": "/",
        }
    ]

    const tamano_burger = "w-4 h-4 m-1 p-0.5 rounded-xs hover:bg-[#d25f26] transition duration-300 ease-in-out"

    return (
        <>
            {/*Header movil*/}
            <header
                className="lg:hidden bg-[#f8f3e6] font-roboto-slab"
            >
                <nav
                    className="flex justify-end"
                >
                    <button
                        type="button"
                        onClick={() => setMovil(prev => !prev)}
                    >
                        { movil ? <X className={tamano_burger}/> : <Menu className={tamano_burger}/>}
                    </button>
                </nav>
                <AnimatePresence>
                    {movil &&
                        <motion.nav
                            className={`${!movil ? "hidden" : "flex flex-col w-full overflow-hidden"}`}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -30 }}
                            transition={{ duration: 0.4 }}
                        >
                            {enlaces.map((enlace) => (
                                    <motion.a
                                        href={enlace['href']}
                                        className="pl-2 p-1 text-[8px] hover:bg-[#d25f26] transition duration-300 ease-in-out"
                                    >
                                        {enlace['titulo']}
                                    </motion.a>
                                    )
                                )
                            }
                        </motion.nav>
                    }
                </AnimatePresence>
            </header>

            {/*Header ordenador*/}
            <header
                className="hidden"
            >
                <nav
                    className="flex flex-col gap-2 w-full bg-red-500"
                >
                    {enlaces.map((enlace) => (
                            <a
                                href={enlace['href']}
                                className=""
                            >
                                {enlace['titulo']}
                            </a>
                            )
                        )
                    }
                </nav>
            </header>
        </>
    )
}

export default Header

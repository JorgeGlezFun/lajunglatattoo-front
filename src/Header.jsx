import './index.css';
import { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import logoMovil from '/home/jorge/Proyectos/lajunglatattoo-front/src/assets/img/logos/la-jungla-logo-bl.png';
// bg-[#f8f3e6]/60
function Header({ inicioRef }) {   
    // Diccionario con los elementos que conforman el header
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

    // Constante con las clases tailwind para los iconos segun el estado del menu hamburguesa
    const tamano_burger = "w-7 h-7 m-1 p-0.5 rounded-xs hover:bg-[#d25f26] transition duration-300 ease-in-out"
    
    // useState del despliegue del menú hamburguesa
    const [movil, setMovil] = useState(false)
    
    // Variantes para la animación de los elementos en header movil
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
    
    
    // useInView que hace que si el elemento entra dentro del 0.1 del rango del componente asignado cambia de estado
    const inicioVisible = useInView(inicioRef, {
        amount: 0.1,
        once: false
    });
    
    console.log(inicioVisible)
    // useState para el estado del movimiento del cursot
    const [cursorActivo, setCursorActivo] = useState(true);

    // constante del
    const headerVisible = inicioVisible || cursorActivo;

    // useEffect encargado de que si se mueve el cursor, se mantiene activo el header, pero si pasan 5 segundos desaparece
    useEffect(() => {
        let timeout;

        const handleMouseMove = () => {
            setCursorActivo(true);

            clearTimeout(timeout);

            if (!inicioVisible) {
                timeout = setTimeout(() => {
                    setCursorActivo(false);
                }, 5000);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Si no estamos en Inicio, comienza la cuenta atrás.
        if (!inicioVisible) {
            timeout = setTimeout(() => {
                setCursorActivo(false);
            }, 5000);
        } else {
            setCursorActivo(true);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            clearTimeout(timeout);
        };
    }, [inicioVisible]);

    return (
        <>
            {/*Header movil*/}
            <header
                className="lg:hidden bg-[#f8f3e6] font-roboto-slab"
            >
                <nav
                    className="flex justify-between py-1"
                >
                    <div 
                        className="w-9"
                    />
                    <a 
                        className="w-10"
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
                            className="flex flex-col w-full py-2 overflow-hidden"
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
                                        mb-2 mx-4 py-1 text-xs text-[#1b330b] border-b border-[#1b330b]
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
            <div className="w-full">
                <motion.header
                    className="
                        fixed top-0 left-0 z-50 w-full h-20
                        hidden 
                        lg:flex lg:flex-col items-center justify-center
                        font-roboto-slab 
                        "
                    initial={{
                            backgroundColor: "rgba(248,243,230,0)"
                    }}
                    animate={{
                        backgroundColor: inicioVisible
                            ? "rgba(0,0,0,0.1)"
                            : "rgba(248,243,230,1)",

                        y: headerVisible ? 0 : "-100%",
                        opacity: headerVisible ? 1 : 0,
                        color: inicioVisible ? "#f8f3e6" : "#1b330b",
                    }}
                    transition={{
                        duration: 0.2,
                        ease: "easeIn"
                    }}
                >
                    <nav
                        className="
                            flex flex-row gap-2 w-2/3 justify-between
                            "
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
                            {enlaces.map((enlace, index) => (
                                <motion.a
                                    key={index}
                                    href={enlace['href']}
                                    className="
                                        flex flex-col items-center justify-center
                                        w-fit h-auto font-medium
                                        gap-1 mx-4 first:ml-0 last:mr-0
                                    "
                                    initial="hidden"
                                    whileHover="visible"
                                    animate={{
                                        color: inicioVisible ? "#f8f3e6" : "#1b330b"
                                    }}
                                    whileFocus={{
                                        color: inicioVisible ? "#1b330b" : "#d25f26"
                                    }}
                                >
                                    {enlace['titulo']}

                                    <motion.span
                                        className="bottom-0 left-0 h-0.5 w-full origin-left"
                                        style={{
                                            backgroundColor: inicioVisible ? "#d25f26" : "#d25f26"
                                        }}
                                        variants={{
                                            hidden: { scaleX: 0 },
                                            visible: {
                                                scaleX: 1,
                                                backgroundColor: inicioVisible ? "#d25f26" : "#d25f26"
                                            }
                                        }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </motion.a>
                                    )
                                )
                            }
                        </div>
                    </nav>
                </motion.header>
            </div>
        </>
    )
}

export default Header

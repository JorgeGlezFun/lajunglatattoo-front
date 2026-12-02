import './index.css';

import { motion, useScroll, useTransform } from 'motion/react';

import logoMovil from '/home/jorge/Proyectos/lajunglatattoo-front/src/assets/img/logos/la-jungla-logo-bl.png';
import parallax1 from '/home/jorge/Proyectos/lajunglatattoo-front/src/assets/img/fotosPatri/parallax-2.jpeg';
import parallax2 from '/home/jorge/Proyectos/lajunglatattoo-front/src/assets/img/fotosPatri/parallax-1.jpeg';
import parallax3 from '/home/jorge/Proyectos/lajunglatattoo-front/src/assets/img/fotosPatri/parallax-3.jpeg';
import parallax4 from '/home/jorge/Proyectos/lajunglatattoo-front/src/assets/img/fotosPatri/parallax-4.jpeg';
import parallax5 from '/home/jorge/Proyectos/lajunglatattoo-front/src/assets/img/fotosPatri/parallax-5.jpeg';
import parallax6 from '/home/jorge/Proyectos/lajunglatattoo-front/src/assets/img/fotosPatri/parallax-6.jpeg';
import jungla from '/home/jorge/Proyectos/lajunglatattoo-front/src/assets/img/fotosPatri/jungla.jpeg';

function Inicio({ inicioRef }) {

    const reservaDesktop = `h-fit w-fit
                            cursor-pointer
                            text-2xl
                            px-10 py-3
                            rounded-lg
                            transition-ease-in-out duration-200
                            bg-[#f8f3e6]
                            hover:text-[#f8f3e6]
                            hover:bg-[#1b330b]
                            hover:outline-none`

    const reservaMovil = `h-fit w-fit,
                        cursor-pointe
                        px-4 py-2
                        text-sm
                        rounded-lg
                        transition-ease-in-out duration-200
                        bg-[#f8f3e6]
                        hover:text-[#f8f3e6]
                        hover:bg-[#1b330b]
                        border-2 border-[#1b330b]
                        mb-2
                        `

    const { scrollYProgress } = useScroll({
        target: inicioRef,
        offset: ['start start', 'end start']
    });

    // Aquí controlaremos posteriormente el movimiento de la imagen de fondo
    const backgroundY = useTransform(
        scrollYProgress,
        [0, 1],
        ['0%', '50%']
    );

    return (
        <>
            <section
                ref={inicioRef}
                id="inicio"
                className="
                    relative isolate
                    min-h-screen
                    flex items-center justify-center
                    font-roboto-slab
                    overflow-hidden
                    select-none
                "
            >

                {/* Fondo parallax */}
                <motion.div
                    className="
                        absolute inset-0 bg-[#f8f3e6]
                        -z-10
                    "
                    style={{
                        y: backgroundY
                    }}
                >
                    <picture>
                        <source 
                        media="(max-width: 1023px)"
                        srcSet={parallax4}
                        />
                        <img src={parallax3} className="w-full h-full object-cover object-center"/>
                    </picture>

                    <div className="absolute inset-0 bg-black/40" />
                </motion.div>


                {/* Contenido front del fondo */}
                {/* Versión desktop */}
                <div className="
                    flex flex-col items-center h-auto gap-10
                    md:flex-row md:gap-8
                    lg:gap-0 lg:mx-8
                    xl:gap-6 xl:mx-6
                    2xl:gap-10 2xl:mx-0
                    ">
                    <div
                        className="
                            hidden
                            lg:flex flex-col h-fit w-fit items-left
                            gap-6
                        "
                    >
                        <h1
                            className="
                                flex flex-col text-[#d25f26] font-bold text-8xl xl:text-9xl
                            "
                        >
                            <motion.span
                                className="text-[#1b330b]"
                                initial={{ opacity: 0, x: -200 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                    duration: 1,
                                    delay: 0.5,
                                    ease: "easeInOut"
                                }}
                            >
                                TU PIEL.
                            </motion.span>

                            <motion.span
                                initial={{ opacity: 0, x: -200 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                    duration: 1,
                                    delay: 1,
                                    ease: "easeInOut"
                                }}
                            >
                                TU HISTORIA.
                            </motion.span>
                        </h1>
                        <div
                            className="
                                flex items-left
                                font-medium text-[#1b330b] gap-4
                            "
                        >
                            <motion.a
                                href="#reserva"
                                className={reservaDesktop}
                                initial={{
                                    opacity: 0,
                                    y: 100,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                transition={{
                                    duration: 1,
                                    delay: 1.5,
                                    ease: "easeInOut",
                                }}
                            >
                                Reserva tu cita
                            </motion.a>
                            <motion.a
                                href="#reserva"
                                className={reservaDesktop}
                                initial={{
                                    opacity: 0,
                                    y: 100,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                transition={{
                                    duration: 1,
                                    delay: 1.75,
                                    ease: "easeInOut",
                                }}
                            >
                                Conócenos
                            </motion.a>
                        </div>
                    </div>
                    <motion.img
                        src={logoMovil}
                        className="w-60 md:w-90 lg:w-100 xl:w-140 3xl:w-160 mt-2 pointer-events-none"
                        initial={{
                            opacity: 0,
                        
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        transition={{
                            duration: 1,
                            ease: "easeInOut"
                        }}
                    />

                    {/* Versión móvil */}
                    <div
                        className="
                            lg:hidden
                            flex flex-col h-fit w-fit items-center lg:items-left
                            gap-6
                        "
                    >
                       <h1 className="flex flex-col text-5xl text-[#d25f26] font-bold md:text-7xl">
                            <motion.span
                                className="text-[#1b330b]"
                                initial={{ opacity: 0, x: -100 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                    duration: 1,
                                    delay: 0.5,
                                    ease: "easeInOut"
                                }}
                            >
                                TU PIEL.
                            </motion.span>

                            <motion.span
                                initial={{ opacity: 0, x: -100 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                    duration: 1,
                                    delay: 1,
                                    ease: "easeInOut"
                                }}
                            >
                                TU
                                <br />
                                HISTORIA.
                            </motion.span>
                        </h1>
                        <div
                            className="
                                flex items-center justify-center lg:items-left
                                font-medium text-[#1b330b] gap-6 lg:gap-4
                            "
                        >
                            <motion.a
                                href="#reserva"
                                className={reservaMovil}
                                initial={{
                                    opacity: 0,
                                    y: 100,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                transition={{
                                    duration: 1,
                                    delay: 1.5,
                                    ease: "easeInOut"
                                }}
                            >
                                Reserva tu cita
                            </motion.a>
                            <motion.a
                                href="#reserva"
                                className={reservaMovil}
                                initial={{
                                    opacity: 0,
                                    y: 100,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                transition={{
                                    duration: 1,
                                    delay: 1.75,
                                    ease: "easeInOut"
                                }}
                            >
                                Conócenos
                            </motion.a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Inicio
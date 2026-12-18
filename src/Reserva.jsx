import './index.css';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

import parallax1 from '/home/jorge/Proyectos/lajunglatattoo-front/src/assets/img/fotosAlan/parallax-1.jpeg';

const TELEFONO = '34671710404'; // Prefijo del país + número, sin "+", espacios ni guiones

const inputsTexto = `
    bg-white text-black font-light select-text
    border-t border-x border-b-2
    border-t-black border-x-black border-b-[#d25f26]
    outline-none px-1 py-0.5
`;

const inputVariants = {
    reposo: {
        y: 0,
        borderBottomColor: '#d25f26',
        boxShadow: '0 0 0 rgba(0,0,0,0)',
    },
    enfocado: {
        y: -2,
        borderBottomColor: '#1b330b',
        boxShadow: '0 4px 12px rgba(27, 51, 11, 0.25)',
    },
};

const inputTransition = { duration: 0.5, ease: 'easeInOut' };

// Props comunes para todos los campos animados
const animacionCampo = {
    variants: inputVariants,
    initial: 'reposo',
    whileFocus: 'enfocado',
    transition: inputTransition,
    className: inputsTexto,
};

function Reserva() {
    const reservaRef = useRef(null);

    // 'start end'  -> la sección empieza a asomar por abajo de la pantalla (progreso 0)
    // 'start start' -> el borde superior de la sección llega arriba de la pantalla (progreso 1)
    // Al ser la última sección de la página, nunca saldrá por arriba,
    // así que el recorrido tiene que terminar cuando su parte superior llega arriba.
    const { scrollYProgress } = useScroll({
        target: reservaRef,
        offset: ['start end', 'start start'],
    });

    // Con h-[150%] y -top-[25%] hay margen hasta ±16% sin que se vea hueco.
    const backgroundY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

    const handleSubmit = (e) => {
        e.preventDefault();

        const datos = new FormData(e.currentTarget);
        const nombre = datos.get('nombre');
        const apellidos = datos.get('apellidos');
        const email = datos.get('email');
        const telefono = datos.get('telefono');
        const mensaje = datos.get('mensaje');

        const texto = [
            'Hola, quiero reservar una cita.',
            '',
            `*Nombre:* ${nombre} ${apellidos}`,
            `*Email:* ${email}`,
            `*Teléfono:* ${telefono}`,
            '',
            '*Mensaje:*',
            mensaje,
            '',
            '¡Muchas gracias!',
        ].join('\n');

        const url = `https://wa.me/${TELEFONO}?text=${encodeURIComponent(texto)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    const datosNombre = 'flex flex-col';

    return (
        <section
            ref={reservaRef}
            id="reserva"
            className="
                relative isolate
                min-h-screen
                flex flex-row items-center justify-center
                font-roboto-slab
                overflow-hidden
                select-none
            "
        >
            <div className="
                    flex flex-col items-center h-auto gap-10
                    md:flex-row md:gap-8
                    lg:gap-0 lg:mx-8
                    xl:gap-6 xl:mx-6
                    2xl:gap-10 2xl:mx-0
                    "
            >
                {/* Fondo con parallax: más alto que la sección para que no queden huecos */}
                <motion.div
                    className="absolute inset-x-0 -top-[25%] h-[150%] bg-[#f8f3e6] -z-10"
                    style={{ y: backgroundY }}
                    >
                    <picture className="block w-full h-full">
                        <source media="(max-width: 1023px)" srcSet={parallax1} />
                        <img
                            src={parallax1}
                            alt=""
                            className="w-full h-full object-cover object-center"
                            />
                    </picture>

                    <div className="absolute inset-0 bg-black/40" />
                </motion.div>

                <h1 className="flex flex-col text-[#d25f26] font-bold text-8xl xl:text-9xl">
                    <motion.span
                        className="text-[#1b330b]"
                        initial={{ opacity: 0, x: -200 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.5, ease: 'easeInOut' }}
                        >
                        CUÉNTANOS
                    </motion.span>

                    <motion.span
                        initial={{ opacity: 0, x: -200 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 1, ease: 'easeInOut' }}
                        >
                        TU IDEA.
                    </motion.span>
                </h1>

                <div>
                    <h1>Reserva tu cita</h1>

                    <form
                        onSubmit={handleSubmit}
                        className="
                        flex flex-col
                        text-[#d25f26] font-semibold gap-2 uppercase
                        bg-white/20 backdrop-blur-md
                        w-72 md:w-fit p-4 border-2 
                        mb-5 md:mb-0
                        "
                        >
                        <div className="flex flex-col md:flex-row gap-2 md:gap-4">
                            <div className={datosNombre}>
                                <label htmlFor="nombre">Nombre</label>
                                <motion.input
                                    id="nombre"
                                    name="nombre"
                                    type="text"
                                    required
                                    {...animacionCampo}
                                    />
                            </div>

                            <div className={datosNombre}>
                                <label htmlFor="apellidos">Apellidos</label>
                                <motion.input
                                    id="apellidos"
                                    name="apellidos"
                                    type="text"
                                    required
                                    {...animacionCampo}
                                    />
                            </div>
                        </div>

                        <label htmlFor="email">Correo Electrónico</label>
                        <motion.input
                            id="email"
                            name="email"
                            type="email"
                            required
                            {...animacionCampo}
                            />

                        <label htmlFor="telefono">Teléfono</label>
                        <motion.input
                            id="telefono"
                            name="telefono"
                            type="tel"
                            required
                            {...animacionCampo}
                            />

                        <label htmlFor="mensaje">Mensaje</label>
                        <motion.textarea
                            id="mensaje"
                            name="mensaje"
                            rows={5}
                            required
                            {...animacionCampo}
                            className={`${inputsTexto} resize-none`}
                            />

                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="mt-2 bg-[#d25f26] text-white py-2 rounded-lg uppercase tracking-wide cursor-pointer"
                            >
                            Enviar
                        </motion.button>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default Reserva;
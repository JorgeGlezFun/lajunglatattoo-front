import './index.css';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

import parallax1 from '/home/jorge/Proyectos/lajunglatattoo-front/src/assets/img/fotosAlan/parallax-1.jpeg';

const TELEFONO = '34671710404'; // Prefijo del país + número, sin "+", espacios ni guiones

const inputsTexto = `
    bg-white text-black font-light select-text
    border-t border-x border-b-4
    border-t-black border-x-black border-b-[#7a9151]
    outline-none px-1 py-0.5 w-full
`;

// Animación de foco de los campos (independiente de la animación de entrada)
const inputVariants = {
    reposo: {
        y: 0,
        borderBottomColor: '#7a9151',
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

/*
    ANIMACIÓN DE ENTRADA DEL TÍTULO
    El contenedor del título lleva initial / whileInView y los hijos solo "variants".
    Cada hijo pasa su retraso con la prop "custom" (así se mantienen los delays de siempre).
*/
const entradaTitulo = {
    oculto: { opacity: 0, x: -200 },
    visible: (delay = 0) => ({
        opacity: 1,
        x: 0,
        transition: { duration: 1, delay, ease: 'easeInOut' },
    }),
};

/*
    ANIMACIÓN DE ENTRADA DEL FORMULARIO
    El <motion.form> es el padre: lleva initial / whileInView y escalona a sus hijos.
    Los hijos (campos y botón) solo necesitan "variants" con los mismos nombres de estado.
*/
const contenedorForm = {
    oculto: {},
    visible: { transition: { delayChildren: 1, staggerChildren: 0.4 } },
};

// Campos: suben desde justo debajo de su sitio.
// '100%' es relativo a la altura del propio campo, no un valor fijo en píxeles.
const animacionForm = {
    oculto: { opacity: 0, y: '100%' },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 1, ease: 'easeInOut' },
    },
};

// Botón: entra desde abajo
const animacionBoton = {
    oculto: { opacity: 0, y: 200 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 1, ease: 'easeInOut' },
    },
};

/*
    Campo del formulario con efecto "máscara".
    - El <div> exterior está QUIETO y lleva overflow-hidden: es el que recorta.
    - El motion.div interior es el que se mueve (y: '100%' -> 0).
    El recorte tiene que estar en un padre que no se mueva; si el overflow-hidden
    va en el elemento animado, se desplaza con su contenido y no recorta nada.
    pb-4 -mb-4 deja sitio para la sombra del foco sin alterar el espaciado.
*/
function Campo({ className = '', children }) {
    return (
        <div className={`overflow-hidden pb-4 -mb-4 ${className}`}>
            <motion.div variants={animacionForm} className="flex flex-col">
                {children}
            </motion.div>
        </div>
    );
}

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

    return (
        <section
            ref={reservaRef}
            id="reserva"
            className="
                relative isolate
                min-h-screen w-full
                flex items-center justify-center
                font-roboto-slab
                overflow-hidden
                select-none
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

                <div className="absolute inset-0 bg-black/50" />
            </motion.div>

            {/* Contenedor del contenido: el ancho crece con la pantalla */}
            <div
                className="
                    flex flex-col items-start gap-6 w-72 my-10
                    md:gap-8 min-[768px]:w-145
                    lg:flex-row lg:gap-8 lg:w-full lg:max-w-4xl lg:mx-10
                    xl:gap-10 xl:max-w-6xl xl:mx-6
                    2xl:gap-12 2xl:max-w-7xl 2xl:mx-0
                "
            >
                {/* Bloque del título: padre de su animación. Arranca al entrar en pantalla */}
                <motion.div
                    initial="oculto"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="flex flex-col items-start justify-start h-full w-full gap-2"
                >
                    <h1
                        className="
                            flex flex-col text-[#7a9151] font-bold
                            text-4xl md:text-6xl xl:text-8xl
                        "
                    >
                        <motion.span variants={entradaTitulo} custom={0.5}>
                            CUÉNTANOS
                        </motion.span>

                        <motion.span variants={entradaTitulo} custom={1}>
                            TU IDEA.
                        </motion.span>
                    </h1>

                    <motion.p
                        variants={entradaTitulo}
                        custom={1.25}
                        className="text-white text-sm font-light"
                    >
                        Rellena el formulario y se abrirá WhatsApp con tu mensaje listo. No se envía nada hasta que tú lo confirmes.
                    </motion.p>
                </motion.div>

                {/* Formulario: padre de la cascada. Empieza "oculto" y pasa a "visible" al entrar en pantalla */}
                <motion.form
                    onSubmit={handleSubmit}
                    variants={contenedorForm}
                    initial="oculto"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="
                        flex flex-col
                        text-[#d25f26] font-semibold gap-2 uppercase
                        w-full overflow-hidden
                        mb-5 md:mb-0
                    "
                >
                    <div className="flex flex-col md:flex-row gap-2 md:gap-4 md:justify-between">
                        <Campo className="w-full">
                            <label htmlFor="nombre">Nombre</label>
                            <motion.input
                                id="nombre"
                                name="nombre"
                                type="text"
                                required
                                {...animacionCampo}
                            />
                        </Campo>

                        <Campo className="w-full">
                            <label htmlFor="apellidos">Apellidos</label>
                            <motion.input
                                id="apellidos"
                                name="apellidos"
                                type="text"
                                required
                                {...animacionCampo}
                            />
                        </Campo>
                    </div>

                    <Campo>
                        <label htmlFor="email">Correo Electrónico</label>
                        <motion.input
                            id="email"
                            name="email"
                            type="email"
                            required
                            {...animacionCampo}
                        />
                    </Campo>

                    <Campo>
                        <label htmlFor="telefono">Teléfono</label>
                        <motion.input
                            id="telefono"
                            name="telefono"
                            type="tel"
                            required
                            {...animacionCampo}
                        />
                    </Campo>

                    <Campo>
                        <label htmlFor="mensaje">Mensaje</label>
                        <motion.textarea
                            id="mensaje"
                            name="mensaje"
                            rows={5}
                            required
                            {...animacionCampo}
                            className={`${inputsTexto} resize-none`}
                        />
                    </Campo>

                    <motion.button
                        type="submit"
                        variants={animacionBoton}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="mt-2 bg-[#d25f26] text-white py-2 rounded-lg uppercase tracking-wide cursor-pointer"
                    >
                        Reservar cita
                    </motion.button>
                </motion.form>
            </div>
        </section>
    );
}

export default Reserva;
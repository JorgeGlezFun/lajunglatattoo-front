import './index.css';

import { useRef } from 'react';
import { MapPin } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';

import logo from './assets/img/logos/la-jungla-logo-bl.png';
import fotoAlan from './assets/img/fotosAlan/convencion_alan.jpg';
import fotoPatri from './assets/img/fotosPatri/convencion_patri.jpg';

// TODO: importar aquí las fotos reales del estudio y ponerlas en "fotosEstudio", por ejemplo:
// import fachada from './assets/img/estudio/fachada.jpeg';

/* ------------------------------------------------------------------ */
/*  DATOS                                                              */
/* ------------------------------------------------------------------ */

// Dirección: se usa para el texto, el mapa y el botón "Cómo llegar"
const DIRECCION_LINEAS = ['Avda. Cangas, 79', '41740 Lebrija'];
const DIRECCION = DIRECCION_LINEAS.join(', ');

// Mapa incrustado sin clave de API (formato clásico de Google Maps)
const URL_MAPA = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3189.551247442933!2d-6.068835020654296!3d36.9249925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0d939f67715b2f%3A0x2fe1b09f9b009cfc!2sLa%20jungla%20tattoo%20studio!5e0!3m2!1ses!2ses!4v1798086384735!5m2!1ses!2ses`;
// Enlace oficial para abrir la ruta en Google Maps
const URL_COMO_LLEGAR = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DIRECCION)}`;

/*
    BLOQUE 1: FOTOS DEL ESTUDIO
    - foto: la imagen importada. Mientras sea null se muestra un hueco con el logo.
    - clase: posición en la cuadrícula (la primera ocupa el doble en escritorio).
*/
const fotosEstudio = [
    { etiqueta: 'Exterior', alt: 'Fachada del estudio', foto: null, clase: 'md:col-span-2 md:row-span-2' },
    { etiqueta: 'Interior', alt: 'Zona de trabajo del estudio', foto: null, clase: '' },
    { etiqueta: 'Interior', alt: 'Zona de recepción del estudio', foto: null, clase: '' },
];

/*
    BLOQUE 2: ARTISTAS
    TODO: sustituir nombres, estilos, años de experiencia y biografías por los reales.
    - color:    color del marco desplazado detrás de la foto.
    - posicion: encuadre de la foto (object-position de Tailwind).
*/
const artistas = [
    {
        nombre: 'Alan',
        estilos: ['Realismo ·', 'Black & Grey'],
        bio: 'Aquí va la presentación de Alan: cómo empezó, qué le mueve y qué puede esperar un cliente cuando se sienta en su camilla. Tres o cuatro líneas bastan.',
        foto: fotoAlan,
        alt: 'Alan tatuando en el estudio',
        color: 'border-[#d25f26]',
        posicion: 'object-[50%_30%]',
    },
    {
        nombre: 'Patri',
        estilos: ['Estilo principal ·', 'Estilo secundario'],
        bio: 'Aquí va la presentación de Patri: su forma de trabajar, lo que más le gusta tatuar y cómo acompaña al cliente desde la idea hasta el resultado final.',
        foto: fotoPatri,
        alt: 'Patri tatuando un antebrazo',
        color: 'border-[#7a9151]',
        posicion: 'object-[60%_50%]',
    },
];

/* ------------------------------------------------------------------ */
/*  ANIMACIONES (fuera del componente)                                 */
/*  Los padres llevan initial / whileInView; los hijos solo "variants" */
/* ------------------------------------------------------------------ */

const contenedor = {
    oculto: {},
    visible: { transition: { delayChildren: 0.2, staggerChildren: 0.2 } },
};

// Entrada horizontal. custom = dirección: -1 desde la izquierda, 1 desde la derecha
const entradaLateral = {
    oculto: (direccion = -1) => ({ opacity: 0, x: direccion * 200 }),
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 1, ease: 'easeInOut' },
    },
};

// Entrada desde abajo (botón y frase de cierre)
const entradaAbajo = {
    oculto: { opacity: 0, y: 60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: 'easeOut' },
    },
};

// Se descubre de abajo hacia arriba (fotos de los artistas)
const revelarVertical = {
    oculto: { clipPath: 'inset(100% 0% 0% 0%)' },
    visible: {
        clipPath: 'inset(0% 0% 0% 0%)',
        transition: { duration: 1.2, ease: 'easeInOut' },
    },
};

// Se descubre de izquierda a derecha (fotos del estudio y mapa)
const revelarLateral = {
    oculto: { clipPath: 'inset(0% 100% 0% 0%)' },
    visible: {
        clipPath: 'inset(0% 0% 0% 0%)',
        transition: { duration: 1.2, ease: 'easeInOut' },
    },
};

// El marco sale desde detrás. custom = desplazamiento en px (con signo)
const salirMarco = {
    oculto: { opacity: 0, x: 0, y: 0 },
    visible: (desplazamiento = 18) => ({
        opacity: 1,
        x: desplazamiento,
        y: Math.abs(desplazamiento),
        transition: { duration: 1, delay: 0.6, ease: 'easeOut' },
    }),
};

/* ------------------------------------------------------------------ */
/*  PIEZAS REUTILIZABLES                                               */
/* ------------------------------------------------------------------ */

// Encabezado de cada bloque: etiqueta pequeña + título en dos líneas
function EncabezadoBloque({ etiqueta, linea1, linea2, claro = false, tamano = 'text-4xl md:text-6xl' }) {
    return (
        <motion.header
            variants={contenedor}
            initial="oculto"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="flex flex-col gap-3"
        >
            <motion.p
                variants={entradaLateral}
                custom={-1}
                className="text-[#d25f26] text-sm font-semibold uppercase tracking-[0.2em]"
            >
                {etiqueta}
            </motion.p>

            <h3 className={`flex flex-col font-bold uppercase ${tamano}`}>
                <motion.span
                    variants={entradaLateral}
                    custom={-1}
                    className={claro ? 'text-[#f8f3e6]' : 'text-[#1b330b]'}
                >
                    {linea1}
                </motion.span>
                <motion.span variants={entradaLateral} custom={-1} className="text-[#d25f26]">
                    {linea2}
                </motion.span>
            </h3>
        </motion.header>
    );
}

/* ------------------------------------------------------------------ */
/*  BLOQUE 1: EL ESTUDIO                                               */
/* ------------------------------------------------------------------ */

function FotoEstudio({ item }) {
    return (
        <motion.figure
            variants={revelarLateral}
            className={`
                group relative overflow-hidden bg-[#1b330b]
                aspect-[4/3] md:aspect-auto ${item.clase}
            `}
        >
            {item.foto ? (
                <img
                    src={item.foto}
                    alt={item.alt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            ) : (
                // Hueco mientras no haya foto real
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <img src={logo} alt="" aria-hidden="true" className="w-24 md:w-32 opacity-20" />
                    <span className="text-xs uppercase tracking-[0.2em] text-[#f8f3e6]/60">
                        Foto pendiente
                    </span>
                </div>
            )}

            <figcaption
                className="
                    absolute bottom-3 left-3 bg-[#f8f3e6] px-3 py-1
                    text-xs font-semibold uppercase tracking-[0.2em] text-[#1b330b]
                "
            >
                {item.etiqueta}
            </figcaption>
        </motion.figure>
    );
}

function BloqueEstudio() {
    return (
        <div id="estudio" className="flex flex-col gap-10">
            <EncabezadoBloque linea1="NUESTRO" linea2="ESPACIO EN LA JUNGLA." />

            <motion.div
                variants={contenedor}
                initial="oculto"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="grid gap-4 md:grid-cols-3 md:grid-rows-2 md:h-[34rem]"
            >
                {fotosEstudio.map((item, indice) => (
                    <FotoEstudio key={indice} item={item} />
                ))}
            </motion.div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  BLOQUE 2: LOS ARTISTAS                                             */
/* ------------------------------------------------------------------ */

function Artista({ artista, invertido }) {
    const fotoRef = useRef(null);

    // Parallax suave de la imagen dentro de su marco
    const { scrollYProgress } = useScroll({
        target: fotoRef,
        offset: ['start end', 'end start'],
    });
    const imagenY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

    // Si la foto va a la derecha, el texto entra desde la izquierda y viceversa
    const direccionTexto = invertido ? -1 : 1;
    const desplazamientoMarco = invertido ? -18 : 18;

    return (
        <motion.article
            variants={contenedor}
            initial="oculto"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="grid items-center gap-12 md:grid-cols-2 md:gap-16"
        >
            {/* Foto con marco desplazado */}
            <div
                ref={fotoRef}
                className={`
                    relative aspect-[4/5] w-full max-w-md mx-auto md:mx-0
                    ${invertido ? 'md:order-2 md:ml-auto' : 'md:mr-auto'}
                `}
            >
                <motion.div
                    variants={salirMarco}
                    custom={desplazamientoMarco}
                    className={`absolute inset-0 border-2 ${artista.color}`}
                />

                <motion.div
                    variants={revelarVertical}
                    className="absolute inset-0 overflow-hidden bg-[#1b330b]"
                >
                    <motion.img
                        src={artista.foto}
                        alt={artista.alt}
                        style={{ y: imagenY }}
                        className={`
                            absolute inset-x-0 -top-[10%] h-[120%] w-full
                            object-cover ${artista.posicion}
                        `}
                    />
                </motion.div>
            </div>

            {/* Texto */}
            <div className={`flex flex-col gap-4 ${invertido ? 'md:order-1' : ''}`}>
                <motion.div
                    variants={entradaLateral}
                    custom={direccionTexto}
                    className="flex flex-wrap gap-2"
                >
                    {artista.estilos.map((estilo) => (
                        <span
                            key={estilo}
                            className="
                                text-xs font-semibold uppercase tracking-[0.15em] text-[#d25f26]
                            "
                        >
                            {estilo}
                        </span>
                    ))}
                </motion.div>

                <motion.h4
                    variants={entradaLateral}
                    custom={direccionTexto}
                    className="text-5xl md:text-6xl font-bold uppercase text-[#1b330b]"
                >
                    {artista.nombre}
                </motion.h4>

                <motion.div
                    variants={entradaLateral}
                    custom={direccionTexto}
                    className="h-0.5 w-20 bg-[#7a9151]"
                />

                <motion.p
                    variants={entradaLateral}
                    custom={direccionTexto}
                    className="text-base md:text-lg font-light leading-relaxed"
                >
                    {artista.bio}
                </motion.p>
            </div>
        </motion.article>
    );
}

function BloqueArtistas() {
    return (
        <div id="artistas" className="flex flex-col gap-16 md:gap-20">
            <EncabezadoBloque linea1="LAS MANOS" linea2="DETRÁS DE NUESTRO ARTE." />

            {/* Zigzag: el segundo lleva la foto a la derecha */}
            <div className="flex flex-col gap-24 md:gap-32">
                {artistas.map((artista, indice) => (
                    <Artista key={artista.nombre} artista={artista} invertido={indice % 2 === 1} />
                ))}
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  BLOQUE 3: DÓNDE NOS ENCONTRAMOS                                    */
/* ------------------------------------------------------------------ */

function BloqueMapa() {
    return (
        <div id="ubicacion">
            <motion.div
                variants={contenedor}
                initial="oculto"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="flex flex-col gap-12 bg-[#1b330b] p-6 text-[#f8f3e6] md:p-12 lg:gap-14"
            >
                {/*
                    El título va a todo el ancho de la tarjeta, por encima de las dos columnas.
                    Así nunca queda aplastado en una columna estrecha ni lo tapa el mapa.
                    El tamaño baja en pantallas pequeñas para que "ENCONTRAMOS." quepa.
                */}
                <EncabezadoBloque
                    claro
                    etiqueta="03 · Dónde estamos"
                    linea1="DÓNDE NOS"
                    linea2="ENCONTRAMOS."
                    tamano="text-2xl min-[400px]:text-3xl sm:text-5xl md:text-6xl"
                />

                {/*
                    grid-cols-1 es importante: sin ello la columna única se ensancha hasta
                    el tamaño de su contenido y el mapa se sale de la pantalla en móvil.
                */}
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:items-center lg:gap-16">
                    {/* Datos */}
                    <div className="flex min-w-0 flex-col gap-8 lg:col-span-2">
                        <motion.div
                            variants={entradaLateral}
                            custom={-1}
                            className="flex items-start gap-4"
                        >
                            <MapPin className="mt-1 h-7 w-7 shrink-0 text-[#d25f26]" aria-hidden="true" />
                            {/* select-text: el resto de la sección no es seleccionable, pero la dirección sí se puede copiar */}
                            <address className="select-text text-xl font-light not-italic leading-relaxed md:text-2xl">
                                {DIRECCION_LINEAS.map((linea) => (
                                    <span key={linea} className="block">
                                        {linea}
                                    </span>
                                ))}
                            </address>
                        </motion.div>

                        <motion.a
                            variants={entradaAbajo}
                            href={URL_COMO_LLEGAR}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="
                                w-fit cursor-pointer rounded-lg
                                bg-[#f8f3e6] px-8 py-3
                                text-lg font-medium text-[#1b330b]
                                transition-colors duration-200
                                hover:bg-[#d25f26] hover:text-[#f8f3e6]
                            "
                        >
                            Cómo llegar
                        </motion.a>
                    </div>

                    {/* Mapa con marco desplazado. min-w-0 deja que la columna se encoja con la pantalla */}
                    <div className="relative min-w-0 lg:col-span-3">
                        <motion.div
                            variants={salirMarco}
                            custom={18}
                            className="absolute inset-0 border-2 border-[#d25f26]"
                        />

                        <motion.div
                            variants={revelarLateral}
                            className="relative h-72 w-full overflow-hidden bg-[#f8f3e6] sm:h-96 md:h-[28rem]"
                        >
                            <iframe
                                src={URL_MAPA}
                                title="Mapa de la ubicación del estudio"
                                className="absolute inset-0 h-full w-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  COMPONENTE PRINCIPAL                                               */
/* ------------------------------------------------------------------ */

function QuienesSomos() {
    return (
        <section
            id="quienesSomos"
            className="
                relative isolate overflow-hidden
                bg-[#f8f3e6] text-[#1b330b]
                font-roboto-slab
                px-6 py-24 md:py-32
                select-none
            "
        >
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-28 md:gap-40">
                {/* Cabecera general */}
                <motion.header
                    variants={contenedor}
                    initial="oculto"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    className="flex flex-col gap-6"
                >
                    <h2 className="flex flex-col text-5xl md:text-7xl xl:text-8xl font-bold">
                        <motion.span variants={entradaLateral} custom={-1} className="text-[#1b330b]">
                            QUIÉNES
                        </motion.span>
                        <motion.span variants={entradaLateral} custom={-1} className="text-[#d25f26]">
                            SOMOS.
                        </motion.span>
                    </h2>

                    {/* TODO: sustituir por la presentación real del estudio */}
                    <motion.p
                        variants={entradaLateral}
                        custom={-1}
                        className="max-w-2xl text-base md:text-lg font-light leading-relaxed"
                    >
                        Aquí va la presentación del estudio: quiénes sois, qué os mueve y qué puede esperar
                        alguien que cruza la puerta. Dos o tres frases bastan.
                    </motion.p>
                </motion.header>

                <BloqueEstudio />
                <BloqueArtistas />
                <BloqueMapa />
            </div>
        </section>
    );
}

export default QuienesSomos;
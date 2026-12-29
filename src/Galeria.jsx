import './index.css';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';

import logo from './assets/img/logos/la-jungla-logo-bl.png';
import fotoAlan1 from './assets/img/fotosAlan/parallax-1.jpeg';
import fotoPatri3 from './assets/img/fotosPatri/parallax-3.jpeg';
import fotoPatri4 from './assets/img/fotosPatri/parallax-4.jpeg';
import fotoPatri6 from './assets/img/fotosPatri/parallax-6.jpeg';

/* ------------------------------------------------------------------ */
/*  DATOS                                                              */
/* ------------------------------------------------------------------ */

/*
    TODO: sustituir por los trabajos reales (de 3 a 5 por artista).
    - foto: imagen importada. Mientras sea null se muestra un hueco con el logo.
    - pie:  texto corto opcional que sale sobre la foto (estilo, zona del cuerpo...).
    El ancho de las fotos se reparte solo según cuántas haya.
    Consejo: fotos verticales de al menos 1200 px de lado largo, en .webp de 150-250 KB.
*/
const artistas = [
    {
        nombre: 'Alan',
        trabajos: [
            { foto: fotoAlan1, alt: 'Alan tatuando en el estudio', pie: 'Estilo · Zona' },
            { foto: null, alt: 'Tatuaje de Alan', pie: 'Estilo · Zona' },
            { foto: null, alt: 'Tatuaje de Alan', pie: 'Estilo · Zona' },
        ],
    },
    {
        nombre: 'Patri',
        trabajos: [
            { foto: fotoPatri3, alt: 'Trabajo de Patri', pie: 'Estilo · Zona' },
            { foto: fotoPatri4, alt: 'Trabajo de Patri', pie: 'Estilo · Zona' },
            { foto: fotoPatri6, alt: 'Patri tatuando una mariposa en un antebrazo', pie: 'Estilo · Zona' },
        ],
    },
];

// Colores de los marcos, que se repiten en ciclo
const COLORES_MARCO = ['border-[#d25f26]', 'border-[#7a9151]', 'border-[#f8f3e6]'];

// Recorrido del parallax (px) de cada foto: distinto en cada una para que se crucen al hacer scroll
const DESPLAZAMIENTOS = [28, -20, 36, -26, 22];

// Columnas según el número de fotos (clases escritas enteras para que Tailwind las detecte)
const COLUMNAS = {
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
    5: 'md:grid-cols-5',
};

/* ------------------------------------------------------------------ */
/*  ANIMACIONES (fuera del componente)                                 */
/*  Los padres llevan initial / whileInView; los hijos solo "variants" */
/* ------------------------------------------------------------------ */

const contenedor = {
    oculto: {},
    visible: { transition: { delayChildren: 0.2, staggerChildren: 0.15 } },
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

// La foto se descubre de abajo hacia arriba
const revelarVertical = {
    oculto: { clipPath: 'inset(100% 0% 0% 0%)' },
    visible: {
        clipPath: 'inset(0% 0% 0% 0%)',
        transition: { duration: 1.2, ease: 'easeInOut' },
    },
};

// El marco aparece un poco después que la foto
const aparecerMarco = {
    oculto: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8, delay: 0.6, ease: 'easeOut' } },
};

/* ------------------------------------------------------------------ */
/*  UTILIDADES                                                         */
/* ------------------------------------------------------------------ */

// true a partir de 768 px: el parallax de las fotos solo se aplica en escritorio
function useEsEscritorio() {
    const consulta = '(min-width: 768px)';
    const [escritorio, setEscritorio] = useState(
        () => typeof window !== 'undefined' && window.matchMedia(consulta).matches
    );

    useEffect(() => {
        const mq = window.matchMedia(consulta);
        const alCambiar = (e) => setEscritorio(e.matches);
        mq.addEventListener('change', alCambiar);
        return () => mq.removeEventListener('change', alCambiar);
    }, []);

    return escritorio;
}

const dosCifras = (n) => String(n).padStart(2, '0');

/* ------------------------------------------------------------------ */
/*  FOTO (tarjeta de la fila)                                          */
/* ------------------------------------------------------------------ */

function Foto({ trabajo, indice, onAbrir, escritorio, nombreArtista }) {
    const tarjetaRef = useRef(null);

    // Cada foto se desplaza a su propia velocidad (y en sentido distinto según el caso)
    const { scrollYProgress } = useScroll({
        target: tarjetaRef,
        offset: ['start end', 'end start'],
    });
    const amplitud = DESPLAZAMIENTOS[indice % DESPLAZAMIENTOS.length];
    const tarjetaY = useTransform(scrollYProgress, [0, 1], [amplitud, -amplitud]);

    const colorMarco = COLORES_MARCO[indice % COLORES_MARCO.length];

    return (
        <li
            ref={tarjetaRef}
            className={`
                tarjeta group/tarjeta
                w-[72%] shrink-0 snap-center pb-5 pr-5
                transition-opacity duration-300
                md:w-auto
                ${indice % 2 === 1 ? 'md:mt-10' : ''}
            `}
        >
            {/* El parallax va en este div y el "levantar al pasar el ratón" en el botón: así no se pisan */}
            <motion.div style={{ y: escritorio ? tarjetaY : 0 }}>
                <motion.button
                    type="button"
                    onClick={() => onAbrir(indice)}
                    whileHover={{ y: -10 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    aria-label={`Ampliar trabajo ${indice + 1} de ${nombreArtista}`}
                    className="relative block aspect-[3/4] w-full cursor-zoom-in text-left"
                >
                    {/* Marco desplazado: se aleja un poco más al pasar el ratón */}
                    <motion.span
                        variants={aparecerMarco}
                        className={`
                            pointer-events-none absolute inset-0 border-2 ${colorMarco}
                            translate-x-3 translate-y-3
                            transition-transform duration-300
                            group-hover/tarjeta:translate-x-5 group-hover/tarjeta:translate-y-5
                        `}
                    />

                    <motion.span
                        variants={revelarVertical}
                        className="absolute inset-0 block overflow-hidden bg-[#122509]"
                    >
                        {trabajo.foto ? (
                            <img
                                src={trabajo.foto}
                                alt={trabajo.alt}
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/tarjeta:scale-105"
                            />
                        ) : (
                            // Hueco mientras no haya foto real
                            <span className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                                <img src={logo} alt="" aria-hidden="true" className="w-20 opacity-20 md:w-24" />
                                <span className="text-xs uppercase tracking-[0.2em] text-[#f8f3e6]/60">
                                    Foto pendiente
                                </span>
                            </span>
                        )}

                        {/* Número de catálogo */}
                        <span
                            className="
                                absolute left-4 top-3 z-10
                                text-5xl font-bold text-[#f8f3e6] md:text-6xl
                                drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]
                            "
                        >
                            {dosCifras(indice + 1)}
                        </span>

                        {trabajo.pie && (
                            <span
                                className="
                                    absolute bottom-3 left-3 bg-[#f8f3e6] px-3 py-1
                                    text-xs font-semibold uppercase tracking-[0.2em] text-[#1b330b]
                                "
                            >
                                {trabajo.pie}
                            </span>
                        )}
                    </motion.span>
                </motion.button>
            </motion.div>
        </li>
    );
}

/* ------------------------------------------------------------------ */
/*  BANDA DE UN ARTISTA                                                */
/* ------------------------------------------------------------------ */

function Banda({ artista, onAbrir, escritorio }) {
    const total = artista.trabajos.length;

    return (
        <motion.div
            variants={contenedor}
            initial="oculto"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="flex flex-col gap-6"
        >
            {/* Nombre en letra hueca + contador */}
            <div className="flex items-end justify-between gap-4 border-b border-[#f8f3e6]/20 pb-4">
                <motion.h3
                    variants={entradaLateral}
                    custom={-1}
                    className="
                        text-6xl font-bold uppercase leading-none text-transparent md:text-8xl
                        [-webkit-text-stroke:1.5px_#f8f3e6] md:[-webkit-text-stroke:2px_#f8f3e6]
                    "
                >
                    {artista.nombre}
                </motion.h3>

                <motion.p
                    variants={entradaLateral}
                    custom={1}
                    className="whitespace-nowrap text-sm font-semibold uppercase tracking-[0.2em] text-[#f8f3e6]/70"
                >
                    <span className="mr-2 text-2xl font-bold text-[#d25f26] md:text-3xl">
                        {dosCifras(total)}
                    </span>
                    trabajos
                </motion.p>
            </div>

            <p className="text-xs uppercase tracking-[0.2em] text-[#f8f3e6]/60 md:hidden">
                Desliza →
            </p>

            {/*
                Móvil: carrusel horizontal con scroll-snap.
                Escritorio (md+): cuadrícula con tantas columnas como fotos, en zigzag.
                Al pasar el ratón sobre una foto, las demás se atenúan.
            */}
            <ul
                className={`
                    -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-6 pt-2
                    [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                    md:mx-0 md:grid md:snap-none md:items-start md:gap-6
                    md:overflow-visible md:px-0 md:pb-14 md:pt-0
                    ${COLUMNAS[total] ?? 'md:grid-cols-3'}
                    [&:has(.tarjeta:hover)_.tarjeta:not(:hover)]:opacity-50
                `}
            >
                {artista.trabajos.map((trabajo, indice) => (
                    <Foto
                        key={indice}
                        trabajo={trabajo}
                        indice={indice}
                        onAbrir={onAbrir}
                        escritorio={escritorio}
                        nombreArtista={artista.nombre}
                    />
                ))}
            </ul>
        </motion.div>
    );
}

/* ------------------------------------------------------------------ */
/*  VISOR A PANTALLA COMPLETA                                          */
/* ------------------------------------------------------------------ */

function Visor({ visor, onCerrar, onCambiar }) {
    const cerrarRef = useRef(null);
    const abierto = visor !== null;

    // Teclado (Esc y flechas), bloqueo del scroll de fondo y foco en el botón de cerrar
    useEffect(() => {
        if (!abierto) return undefined;

        const alPulsar = (e) => {
            if (e.key === 'Escape') onCerrar();
            if (e.key === 'ArrowRight') onCambiar(1);
            if (e.key === 'ArrowLeft') onCambiar(-1);
        };

        const overflowPrevio = document.body.style.overflow;
        document.addEventListener('keydown', alPulsar);
        document.body.style.overflow = 'hidden';
        cerrarRef.current?.focus();

        return () => {
            document.removeEventListener('keydown', alPulsar);
            document.body.style.overflow = overflowPrevio;
        };
    }, [abierto, onCerrar, onCambiar]);

    if (typeof document === 'undefined') return null;

    const artista = visor ? artistas[visor.artista] : null;
    const trabajo = artista ? artista.trabajos[visor.foto] : null;
    const total = artista ? artista.trabajos.length : 0;

    const botonRedondo = `
        rounded-full border border-[#f8f3e6]/40 p-3 text-[#f8f3e6]
        transition-colors duration-200
        hover:border-[#d25f26] hover:bg-[#d25f26]
    `;

    // Portal a <body>: así queda por encima del header, que está fuera de esta sección
    return createPortal(
        <AnimatePresence>
            {visor && (
                <motion.div
                    key="visor"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Trabajos de ${artista.nombre}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onClick={onCerrar}
                    className="
                        fixed inset-0 z-[100] flex select-none flex-col items-center justify-center
                        bg-[#1b330b]/95 p-4 font-roboto-slab text-[#f8f3e6] md:p-10
                    "
                >
                    <button
                        ref={cerrarRef}
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            onCerrar();
                        }}
                        aria-label="Cerrar"
                        className={`absolute right-4 top-4 z-10 md:right-8 md:top-8 ${botonRedondo}`}
                    >
                        <X className="h-6 w-6" aria-hidden="true" />
                    </button>

                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            onCambiar(-1);
                        }}
                        aria-label="Foto anterior"
                        className={`absolute left-2 top-1/2 z-10 -translate-y-1/2 md:left-8 ${botonRedondo}`}
                    >
                        <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                    </button>

                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            onCambiar(1);
                        }}
                        aria-label="Foto siguiente"
                        className={`absolute right-2 top-1/2 z-10 -translate-y-1/2 md:right-8 ${botonRedondo}`}
                    >
                        <ChevronRight className="h-6 w-6" aria-hidden="true" />
                    </button>

                    <AnimatePresence mode="wait">
                        <motion.figure
                            key={`${visor.artista}-${visor.foto}`}
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.97 }}
                            transition={{ duration: 0.25 }}
                            onClick={(e) => e.stopPropagation()}
                            className="flex max-h-full max-w-full flex-col items-center gap-4"
                        >
                            {trabajo.foto ? (
                                <img
                                    src={trabajo.foto}
                                    alt={trabajo.alt}
                                    className="max-h-[75vh] w-auto max-w-full object-contain"
                                />
                            ) : (
                                <div className="flex h-[60vh] w-[45vh] max-w-full flex-col items-center justify-center gap-3 bg-[#122509]">
                                    <img src={logo} alt="" aria-hidden="true" className="w-24 opacity-20" />
                                    <span className="text-xs uppercase tracking-[0.2em] text-[#f8f3e6]/60">
                                        Foto pendiente
                                    </span>
                                </div>
                            )}

                            <figcaption className="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.2em]">
                                <span className="text-[#d25f26]">
                                    {visor.foto + 1} / {total}
                                </span>
                                <span>
                                    {artista.nombre}
                                    {trabajo.pie ? ` · ${trabajo.pie}` : ''}
                                </span>
                            </figcaption>
                        </motion.figure>
                    </AnimatePresence>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}

/* ------------------------------------------------------------------ */
/*  COMPONENTE PRINCIPAL                                               */
/* ------------------------------------------------------------------ */

function Galeria() {
    const [visor, setVisor] = useState(null); // { artista, foto } o null
    const escritorio = useEsEscritorio();

    const cerrar = useCallback(() => setVisor(null), []);
    const cambiar = useCallback((delta) => {
        setVisor((actual) => {
            if (!actual) return actual;
            const total = artistas[actual.artista].trabajos.length;
            return { ...actual, foto: (actual.foto + delta + total) % total };
        });
    }, []);

    return (
        <section
            id="galeria"
            className="
                relative isolate overflow-hidden
                bg-[#1b330b] text-[#f8f3e6]
                font-roboto-slab
                px-6 py-24 md:py-32
                select-none
            "
        >
            {/* Marca de agua: el logo, casi transparente, asomando por una esquina */}
            <img
                src={logo}
                alt=""
                aria-hidden="true"
                className="
                    pointer-events-none absolute -bottom-20 -left-24 -z-10
                    w-md md:w-xl opacity-[0.05] -rotate-12
                "
            />

            <div className="mx-auto flex w-full max-w-7xl flex-col gap-24 md:gap-32">
                {/* Cabecera */}
                <motion.header
                    variants={contenedor}
                    initial="oculto"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    className="flex flex-col gap-4"
                >
                    <motion.p
                        variants={entradaLateral}
                        custom={-1}
                        className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d25f26]"
                    >
                        Galería
                    </motion.p>

                    <h2 className="flex flex-col text-3xl font-bold uppercase min-[400px]:text-4xl sm:text-6xl md:text-7xl xl:text-8xl">
                        <motion.span variants={entradaLateral} custom={-1} className="text-[#f8f3e6]">
                            TRABAJOS
                        </motion.span>
                        <motion.span variants={entradaLateral} custom={-1} className="text-[#d25f26]">
                            DESTACADOS.
                        </motion.span>
                    </h2>

                    {/* TODO: texto de introducción, o quitarlo */}
                    <motion.p
                        variants={entradaLateral}
                        custom={-1}
                        className="max-w-2xl text-base font-light leading-relaxed text-[#f8f3e6]/80 md:text-lg"
                    >
                        Una selección de trabajos de cada artista. Pulsa en cualquier foto para verla en grande.
                    </motion.p>
                </motion.header>

                {/* Una banda por artista */}
                {artistas.map((artista, indiceArtista) => (
                    <Banda
                        key={artista.nombre}
                        artista={artista}
                        escritorio={escritorio}
                        onAbrir={(foto) => setVisor({ artista: indiceArtista, foto })}
                    />
                ))}
            </div>

            <Visor visor={visor} onCerrar={cerrar} onCambiar={cambiar} />
        </section>
    );
}

export default Galeria;
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import votacionesData from "../data/votaciones";
import { Link } from "react-router-dom";


export default function ShowVote() {

/* 
// TODO BACKEND:
Aquí despues traer datos reales desde tu backend o JSON generado por admin

Ejemplo futuro:
const response = await fetch("/api/votaciones");
const data = await response.json();
setVotaciones(data);
*/
 
const [votaciones, setVotaciones] = useState(
  votacionesData.map(v => ({
    id: v.id,
    titulo: v.title,
    descripcion: v.description,
    imagen: v.imagenFondo
  }))
);

const [indexActivo, setIndexActivo] = useState(0);

/*
// TODO BACKEND:
Activar cuando haya backend

useEffect(() => {
  fetch("/api/votaciones")
    .then(res => res.json())
    .then(data => setVotaciones(data));
}, []);
*/

if (!votaciones.length) return null;

return (
<section className="relative h-screen w-full overflow-hidden">

{/* Imagen Fondo */}
<img
  src={votaciones[indexActivo]?.imagen}
  className="absolute w-full h-full object-cover transition duration-700"
/>

{/* Overlay */}
<div className="absolute inset-0 bg-black/60" />

{/* Contenido */}
<div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-20 text-white">

  {/* Texto Principal */}
  <div className="max-w-3xl">
    <h1 className="text-4xl md:text-6xl font-bold">
      {votaciones[indexActivo]?.titulo}
    </h1>

    <p className="mt-6 text-lg md:text-xl text-gray-200">
      {votaciones[indexActivo]?.descripcion}
    </p>
  </div>


  {/* Lista Hover */}
  <div className="mt-16 space-y-7">
    {votaciones.map((item, i) => (
      <div
        key={item.id}
        onMouseEnter={() => setIndexActivo(i)}
        className={`cursor-pointer text-lg md:text-xl transition ${
          i === indexActivo ? "text-purple-400" : "text-white/70"
        }`}
      >
        {item.titulo}
      </div>
    ))}
  </div>
  {/* Barra full width (rompe padding) */}
<div className="mt-20 relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-[#C6A75E] py-3 overflow-hidden my-6">
  <div className="max-w-screen-xl mx-auto px-6 md:px-20">
    <div className="marquee">
      <span className="text-white font-semibold text-lg md:text-xl">
        VOTACIÓN ABIERTA   •   ¡PARTICIPA AHORA!  •  VOTACIÓN ABIERTA  •   ¡PARTICIPA AHORA!  •   VOTACIÓN ABIERTA   •   ¡PARTICIPA AHORA!  •   VOTACIÓN ABIERTA  •   ¡PARTICIPA AHORA!  •   VOTACIÓN ABIERTA  •   ¡PARTICIPA AHORA!  •   VOTACIÓN ABIERTA    •   ¡PARTICIPA AHORA!  • 
      </span>
    </div>
  </div>
</div>

  {/* Botón VOTAR AHORA */}
<div className="mt-5 flex justify-center">
<Link
  to="/votes"
  className="mt-8 bg-purple-500 hover:bg-purple-600 rounded-xl px-8 py-3 flex gap-3 items-center mx-auto transition text-white no-underline"
>
  ¡VOTAR AHORA!
  <FontAwesomeIcon icon={faArrowRight} />
</Link>
</div>

</div>
</section>
);
}

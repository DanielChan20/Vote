import { useState, useEffect } from "react";

export default function ShowVote() {

/* 
// TODO BACKEND:
Aquí despues traer datos reales desde tu backend o JSON generado por admin

Ejemplo futuro:
const response = await fetch("/api/votaciones");
const data = await response.json();
setVotaciones(data);
*/
 
const [votaciones, setVotaciones] = useState([
  {
    id: 1,
    titulo: "Best BL Series of the Year",
    descripcion: "Vota por la mejor serie BL del año",
    imagen: "https://picsum.photos/1920/1080?1"
  },
  {
    id: 2,
    titulo: "Best BL Actor of the Year",
    descripcion: "Reconoce al mejor actor BL del año",
    imagen: "https://picsum.photos/1920/1080?2"
  },
  {
    id: 3,
    titulo: "Best BL Couple of the Year",
    descripcion: "Elige a la Mejor Pareja del Año",
    imagen: "https://picsum.photos/1920/1080?3"
  }
]);

const [indexActivo, setIndexActivo] = useState(0);

/*
// TODO BACKEND:
Activar cuando tengas backend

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
  <div className="mt-16 space-y-4">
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

</div>
</section>
);
}

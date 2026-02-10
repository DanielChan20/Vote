import React from "react";


export default function ConceptSection() {
return (
<section className="bg-white px-4 md:px-10 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
<img
src="https://picsum.photos/600/500"
className="rounded-2xl shadow-xl"
/>


<div>
<h2 className="text-4xl font-semibold">
Del concepto a la <span className="text-purple-500">realidad</span>
</h2>


<p className="text-gray-600 mt-6">
Creamos experiencias memorables alineadas a la estrategia de tu marca.
Nuestro equipo global gestiona cada detalle para lograr eventos
excepcionales.
</p>
</div>
</section>
);
}
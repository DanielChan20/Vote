import React from "react";


export default function Hero() {
return (
<section className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 px-4 md:px-10 py-16 md:py-24 items-center bg-white">
<div className="max-w-xl">
<h1 className="text-3xl md:text-5xl font-semibold leading-tight">
Celebramos el amor, el talento <span className="text-purple-500">y las historias que nos unen </span>
</h1>


<p className="mt-6 text-gray-600">
Promovemos eventos thai en mexico y una plataforma de votación diseñadas para la comunidad BL, 
donde los fans pueden apoyar a sus actores, series y parejas favoritas 
en una experiencia emocionante, segura y transparente.
</p>
</div>


<div className="grid grid-cols-3 gap-2 md:gap-4 rotate-3 md:rotate-6">
<img src="https://picsum.photos/400/400?1" className="rounded-2xl shadow-xl" />
<img src="https://picsum.photos/400/400?2" className="rounded-2xl shadow-xl" />
<img src="https://picsum.photos/400/400?3" className="rounded-2xl shadow-xl" />
</div>
</section>
);
}
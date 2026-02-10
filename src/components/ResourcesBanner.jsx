import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";


export default function ResourcesBanner() {
return (
<section className="bg-[#24124d] text-white px-4 md:px-10 py-16 md:py-20 text-center">
<h2 className="text-4xl font-semibold">
Recursos para planificar tu próximo evento
</h2>


<p className="mt-6 text-purple-200 max-w-2xl mx-auto">
Explora tendencias, estrategias y guías para mejorar tus experiencias
de eventos empresariales.
</p>


<button className="mt-8 bg-purple-500 hover:bg-purple-600 rounded-xl px-8 py-3 flex gap-3 items-center mx-auto transition">
Ver recursos
<FontAwesomeIcon icon={faArrowRight} />
</button>
</section>
);
}
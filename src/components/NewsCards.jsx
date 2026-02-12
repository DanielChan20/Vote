import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";


export default function NewsCards() {
const news = [
{
title: "Producción global de eventos",
text: "Estrategia, logística y ejecución para eventos empresariales de alto impacto.",
},
{
title: "Experiencias tecnológicas",
text: "Integración de soluciones digitales, escenografía y producción audiovisual.",
},
{
title: "Exposiciones y ferias",
text: "Diseño y producción para stands, congresos y eventos internacionales.",
},
];


return (
<section className="mt-12 px-4 md:px-10 pb-16 md:pb-24 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
{news.map((item, i) => (
<div
key={i}
className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition cursor-pointer"
>
<h3 className="font-semibold text-lg">{item.title}</h3>


<p className="text-gray-600 mt-3 text-sm">{item.text}</p>


<div className="mt-4 text-purple-500 flex gap-2 items-center text-sm font-medium">
Ver
<FontAwesomeIcon icon={faArrowRight} />
</div>
</div>
))}
</section>
);
}
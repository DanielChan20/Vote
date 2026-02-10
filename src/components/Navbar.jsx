import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";


export default function Navbar() {
return (
<nav className="bg-[#24124d] text-white px-4 md:px-10 py-4 md:py-5 flex flex-col md:flex-row gap-4 md:gap-0 justify-between items-center">
<div className="font-bold text-xl tracking-wide">Tu Evento</div>


<div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-8 text-sm">
<a className="hover:text-purple-300 cursor-pointer">Lo que hacemos</a>
<a className="hover:text-purple-300 cursor-pointer">Recursos</a>
<a className="hover:text-purple-300 cursor-pointer">Acerca de</a>
<a className="hover:text-purple-300 cursor-pointer">Contacto</a>
</div>


<button className="bg-purple-500 hover:bg-purple-600 rounded-xl px-4 md:px-6 py-2 flex items-center gap-2 transition">
Contáctanos
<FontAwesomeIcon icon={faEnvelope} />
</button>
</nav>
);
}
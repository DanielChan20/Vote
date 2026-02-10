import React from "react";


export default function Footer() {
return (
<footer className="bg-[#0e0e1a] text-gray-400 px-4 md:px-10 py-10 md:py-12 text-sm">
<div className="grid grid-cols-1 md:grid-cols-4 gap-8">
<div>
<div className="text-white font-bold text-lg">TuEvento</div>
<p className="mt-4">Producción global de eventos empresariales.</p>
</div>


<div>
<h4 className="text-white mb-3">Servicios</h4>
<p>Producción</p>
<p>Tecnología</p>
<p>Diseño</p>
</div>


<div>
<h4 className="text-white mb-3">Empresa</h4>
<p>Nosotros</p>
<p>Carreras</p>
<p>Contacto</p>
</div>


<div>
<h4 className="text-white mb-3">Legal</h4>
<p>Privacidad</p>
<p>Términos</p>
</div>
</div>
</footer>
);
}
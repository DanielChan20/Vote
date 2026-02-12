import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="w-screen h-screen bg-gray-50 flex flex-col">

      {/* Contenido principal */}
      <div className="flex-1 overflow-auto px-4 md:px-10 lg:px-20 py-8 md:py-12">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <FontAwesomeIcon icon={faHouse} className="text-purple-500" />
          <Link to="/" className="hover:text-purple-500">Home</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">About</span>
        </div>

        {/* Sección principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-white rounded-2xl shadow-xl p-6 md:p-10">

          {/* Columna de texto */}
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Acerca de Nosotros
            </h2>
            <p className="text-gray-600 mb-4 text-sm md:text-base">
              Somos Encore Asian Events, expertos en producción de eventos culturales y tecnológicos en Tailandia. 
              Nuestro objetivo es crear experiencias memorables que conecten a las marcas con su público de manera única.
            </p>
            <p className="text-gray-600 text-sm md:text-base">
              Desde 2015 hemos organizado más de 300 eventos, desde exposiciones internacionales hasta festivales gastronómicos. 
              Nuestro equipo combina creatividad, tecnología y logística de alto nivel para garantizar que cada evento sea un éxito.
            </p>
          </div>

          {/* Columna de imagen */}
          <div className="flex justify-center md:justify-end">
            <img 
              src="https://picsum.photos/500/500?instagram" 
              alt="Instagram / Eventos" 
              className="rounded-xl shadow-lg w-full max-w-md object-cover"
            />
          </div>

        </div>

        {/* Línea separadora */}
        <hr className="my-10 border-gray-300" />

        {/* Footer legal */}
        <div className="text-center text-xs text-gray-500 space-y-1">
          <p>&copy; 2026 Encore Asian Events. Todos los derechos reservados.</p>
          <p>
            Al usar este sitio, aceptas nuestros Términos y Política de Privacidad. 
            La información proporcionada será utilizada únicamente para fines relacionados con los eventos y votaciones.
          </p>
          <p>
            Prohibida la reproducción total o parcial de los contenidos sin autorización previa. 
            Para consultas legales, contacta a nuestro equipo de soporte.
          </p>
        </div>

      </div>
    </div>
  );
}

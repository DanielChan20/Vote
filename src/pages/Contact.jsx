import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <div className="w-screen h-screen bg-gray-50 flex flex-col">

      {/* Contenido principal con padding */}
      <div className="flex-1 overflow-auto px-4 md:px-10 lg:px-16 py-12">

        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-6">
          <FontAwesomeIcon icon={faHouse} className="text-purple-500" />
          <Link to="/" className="hover:text-purple-500">Home</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">Contacto</span>
        </div>

        {/* Contenedor central */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">

          {/* Texto de contacto */}
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Contáctanos</h2>
            <p className="text-gray-600 mb-6 text-sm md:text-base">
              Si tienes dudas, sugerencias o quieres más información sobre nuestros eventos, 
              puedes comunicarte con nosotros a través de WhatsApp o correo electrónico.
            </p>

            {/* Botones de contacto */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* WhatsApp */}
              <a
                href="https://wa.me/5211234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white rounded-xl px-6 py-3 flex items-center gap-2 transition"
              >
                <FontAwesomeIcon icon={faWhatsapp} />
                WhatsApp
              </a>

              {/* Correo electrónico */}
              <a
                href="mailto:info@tuevento.com"
                className="bg-purple-500 hover:bg-purple-600 text-white rounded-xl px-6 py-3 flex items-center gap-2 transition"
              >
                <FontAwesomeIcon icon={faEnvelope} />
                Correo
              </a>
            </div>
          </div>

          {/* Imagen lateral */}
          <div className="flex-1 flex justify-center md:justify-end">
            <img
              src="https://picsum.photos/400/400?contact"
              alt="Contacto"
              className="rounded-xl shadow-lg object-cover w-full max-w-sm"
            />
          </div>

        </div>

      </div>
    </div>
  );
}

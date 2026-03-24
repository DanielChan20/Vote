import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

export default function About() {
  const { language } = useLanguage();
  const t = translations[language].about;

  return (
    <div className="w-screen min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 overflow-auto px-4 md:px-10 lg:px-20 py-8 md:py-12">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <FontAwesomeIcon icon={faHouse} className="text-[#0E224A]" />
          <Link to="/" className="hover:text-[#0E224A] transition">Home</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">{t.breadcrumb}</span>
        </div>

        {/* Contenido principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-white rounded-2xl shadow-xl p-6 md:p-10">
          
          {/* Texto */}
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              {t.title}
            </h2>
            <p className="text-gray-600 mb-4 text-sm md:text-base">
              {t.p1}
            </p>
            <p className="text-gray-600 text-sm md:text-base">
              {t.p2}
            </p>
          </div>

          {/* Imagen */}
          <div className="flex justify-center md:justify-end">
            <img
              src="https://picsum.photos/500/500?thailand"
              alt="Eventos en Tailandia"
              className="rounded-xl shadow-lg w-full max-w-md object-cover"
            />
          </div>
        </div>

        {/* Línea */}
        <hr className="my-10 border-gray-300" />

        {/* Footer */}
        <div className="text-center text-xs text-gray-500 space-y-1">
          <p>{t.footer1}</p>
          <p>{t.footer2}</p>
          <p>{t.footer3}</p>
        </div>
      </div>
    </div>
  );
}
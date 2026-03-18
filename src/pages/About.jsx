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
    <div className="w-screen min-h-screen bg-dark flex flex-col">
      <div className="flex-1 overflow-auto px-4 md:px-10 lg:px-20 py-8 md:py-12">
        <div className="flex items-center gap-2 text-sm text-gray-300 mb-6">
          <FontAwesomeIcon icon={faHouse} className="text-gold" />
          <Link to="/" className="hover:text-gold transition">Home</Link>
          <span>/</span>
          <span className="text-white font-medium">{t.breadcrumb}</span>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center rounded-2xl shadow-xl p-6 md:p-10"
          style={{
            background: "radial-gradient(circle at center, #8A6A2F, #0A0A0A 90%)",
          }}
        >
          <div className="flex flex-col justify-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold text-uppercase-cinzel mb-6">
              {t.title}
            </h2>
            <p className="text-gray-200 mb-4 text-sm md:text-base">
              {t.p1}
            </p>
            <p className="text-gray-200 text-sm md:text-base">
              {t.p2}
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <img
              src="https://picsum.photos/500/500?thailand"
              alt="Eventos en Tailandia"
              className="rounded-xl shadow-lg w-full max-w-md object-cover"
            />
          </div>
        </div>

        <hr className="my-10 border-gold/30" />

        <div className="text-center text-xs text-gray-400 space-y-1">
          <p>{t.footer1}</p>
          <p>{t.footer2}</p>
          <p>{t.footer3}</p>
        </div>
      </div>
    </div>
  );
}
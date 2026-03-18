import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

export default function Contact() {
  const { language } = useLanguage();
  const t = translations[language].contact;

  return (
    <div className="w-screen min-h-screen bg-dark flex flex-col">
      <div className="flex-1 overflow-auto px-4 md:px-10 lg:px-16 py-12">
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-300 mb-6">
          <FontAwesomeIcon icon={faHouse} className="text-gold" />
          <Link to="/" className="hover:text-gold transition">Home</Link>
          <span>/</span>
          <span className="text-white font-medium">{t.breadcrumb}</span>
        </div>

        <div
          className="max-w-4xl mx-auto rounded-2xl shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8"
          style={{
            background: "radial-gradient(circle at center, #8A6A2F, #0A0A0A 90%)",
          }}
        >
          <div className="flex-1 text-white">
            <h2 className="text-3xl md:text-4xl font-bold text-uppercase-cinzel mb-4">
              {t.title}
            </h2>
            <p className="text-gray-200 mb-6 text-sm md:text-base">
              {t.text}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/5211234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#8A6A2F] hover:bg-[#C99A3A] text-white rounded-xl px-6 py-3 flex items-center gap-2 transition"
              >
                <FontAwesomeIcon icon={faWhatsapp} />
                {t.whatsapp}
              </a>
              <a
                href="mailto:info@tuevento.com"
                className="bg-[#8A6A2F] hover:bg-[#C99A3A] text-white rounded-xl px-6 py-3 flex items-center gap-2 transition"
              >
                <FontAwesomeIcon icon={faEnvelope} />
                {t.email}
              </a>
            </div>
          </div>

          <div className="flex-1 flex justify-center md:justify-end">
            <img
              src="https://picsum.photos/400/400?thailand"
              alt="Contacto"
              className="rounded-xl shadow-lg object-cover w-full max-w-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
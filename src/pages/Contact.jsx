import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faXTwitter, faTiktok } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

export default function Contact() {
  const { language } = useLanguage();
  const t = translations[language].contact;

  return (
    <div className="w-screen min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 overflow-auto px-4 md:px-10 lg:px-16 py-12">

        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-6">
          <FontAwesomeIcon icon={faHouse} className="text-[#0E224A]" />
          <Link to="/" className="hover:text-[#0E224A] transition">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">
            {t.breadcrumb}
          </span>
        </div>

        {/* Contenedor central */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">

          {/* Texto */}
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t.title}
            </h2>

            <p className="text-gray-600 mb-6 text-sm md:text-base">
              {t.text}
            </p>

            {/* Contacto */}
            <div className="flex flex-col gap-4">

              {/* Email */}
              <a
                href="mailto:starthaistudio@gmail.com"
                className="bg-[#0E224A] hover:bg-[#0b1a38] text-white rounded-xl px-6 py-3 flex items-center gap-2 transition w-fit"
              >
                <FontAwesomeIcon icon={faEnvelope} />
                starthaistudio@gmail.com
              </a>

              {/* Redes sociales estilo WhatsApp */}
              <div className="flex flex-col sm:flex-row gap-4">

                {/* Instagram */}
                <a
                  href="https://instagram.com/starthaistudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-pink-500 hover:bg-pink-600 text-white rounded-xl px-6 py-3 flex items-center gap-2 transition"
                >
                  <FontAwesomeIcon icon={faInstagram} />
                  Instagram
                </a>

                {/* X */}
                <a
                  href="https://x.com/starthaistudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black hover:bg-gray-800 text-white rounded-xl px-6 py-3 flex items-center gap-2 transition"
                >
                  <FontAwesomeIcon icon={faXTwitter} />
                  X
                </a>

                {/* TikTok */}
                <a
                  href="https://tiktok.com/@starthaistudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-900 hover:bg-black text-white rounded-xl px-6 py-3 flex items-center gap-2 transition"
                >
                  <FontAwesomeIcon icon={faTiktok} />
                  TikTok
                </a>

              </div>

            </div>
          </div>

          {/* Imagen - Logo-con-fondo.png */}
          <div className="flex-1 flex justify-center md:justify-end">
            <img
              src="/images/Logo-con-fondo.png"
              alt="Contacto"
              className="rounded-xl shadow-lg object-cover w-full max-w-sm"
            />
          </div>

        </div>
      </div>
    </div>
  );
}
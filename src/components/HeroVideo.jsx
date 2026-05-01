import React from "react";
import { useLanguage } from "../contexts/LanguageContext";

export default function HeroVideo() {
  const { language } = useLanguage();

  // ID del video de YouTube
  const videoId = "2Q8jnagxOVo";
  // Parámetros: autoplay=1 (auto reproduce), loop=1 (bucle), mute=1 (necesario para autoplay), playlist=videoId (requerido para loop)
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&mute=1&playlist=${videoId}&rel=0&modestbranding=1&controls=1&showinfo=0`;

  return (
    <section className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 px-4 md:px-10 py-8 md:py-12 items-center">

        <div className="flex flex-col items-center justify-center text-center space-y-6 md:space-y-8">
          {/* Etiqueta */}
          <p className="text-xs uppercase tracking-widest text-gray-400 font-medium">
            {language === "es" ? "Conoce a nuestro Embajador oficial 2026" : "Official Ambassador 2026"}
          </p>

          {/* Nombre - LINK A INSTAGRAM */}
          <a
            href="https://www.instagram.com/tppiyawat"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl md:text-5xl lg:text-6xl font-semibold text-gray-900 hover:text-[#0E224A] transition-colors duration-300 inline-block w-fit mx-auto leading-tight"
          >
            TOP PIYAWAT
          </a>

          {/* Redes - Botón de Instagram */}
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/tppiyawat"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-[#0E224A] hover:text-white hover:border-[#0E224A] transition duration-300 group"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 group-hover:scale-110 transition-transform"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M7.75 2C4.678 2 2 4.678 2 7.75v8.5C2 19.322 4.678 22 7.75 22h8.5C19.322 22 22 19.322 22 16.25v-8.5C22 4.678 19.322 2 16.25 2h-8.5zm0 2h8.5C18.216 4 20 5.784 20 7.75v8.5c0 1.966-1.784 3.75-3.75 3.75h-8.5C5.784 20 4 18.216 4 16.25v-8.5C4 5.784 5.784 4 7.75 4zm8.75 1.5a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z"/>
              </svg>
              <span className="text-sm font-medium">@tppiyawat</span>
            </a>
          </div>

          {/* Descripción  */}
          <p className="text-gray-500 text-base max-w-sm leading-relaxed mx-auto">
            {language === "es"
              ? "Actor tailandés y embajador oficial de los premios ISTA 2026, representando la conexión cultural entre Asia y Latinoamérica."
              : "Thai actor and official ambassador of the ISTA 2026 awards, representing the cultural connection between Asia and Latin America."}
          </p>
        </div>

        {/* Derecha*/}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl bg-black transform transition-transform hover:scale-[1.02] duration-500">
          <div className="relative" style={{ aspectRatio: "16/9" }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src={embedUrl}
              title="Embajador Top Piyawat | ISTA 2026"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
          
          <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-[10px] text-white/70 font-mono pointer-events-none">
            ISTA 2026
          </div>
        </div>
      </div>
    </section>
  );
}
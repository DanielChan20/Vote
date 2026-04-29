import React from "react";
import { useLanguage } from "../contexts/LanguageContext";

export default function HeroVideo() {
  const { language } = useLanguage();

  return (
    <section className="bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 md:px-10 pt-16 md:pt-24 pb-16 md:pb-24 items-center">
        {/* Izquierda: texto embajador */}
        <div className="flex flex-col gap-4">
          {/* Etiqueta */}
          <p className="text-xs uppercase tracking-widest text-gray-400 font-medium">
            {language === "es" ? "Conoce a nuestro Embajador oficial 2026" : "Official Ambassador 2026"}
          </p>

          {/* Nombre */}
          <h3 className="text-3xl md:text-4xl font-semibold text-gray-900">
            Top Piyawat
          </h3>

          {/* Redes */}
          <div className="flex items-center gap-4 mt-2">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/tppiyawat"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-[#0E224A] hover:text-white hover:border-[#0E224A] transition duration-300 group"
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

          {/* Descripción */}
          <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
            {language === "es"
              ? "Actor tailandés y embajador oficial de los premios ISTA 2026, representando la conexión cultural entre Asia y Latinoamérica."
              : "Thai actor and official ambassador of the ISTA 2026 awards, representing the cultural connection between Asia and Latin America."}
          </p>
        </div>

        {/* Derecha: placeholder de video */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xl bg-gray-100" style={{ aspectRatio: "16/9" }}>
          <img
            src="/images/limosina.jpg"
            alt="Video Embajador - Próximamente"
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-3">
            <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <span className="text-white text-sm font-medium tracking-wide uppercase">
              {language === "es" ? "Video próximamente" : "Video coming soon"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
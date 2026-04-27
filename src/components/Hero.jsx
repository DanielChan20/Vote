import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

export default function Hero() {
  const { language } = useLanguage();
  const t = translations[language].hero;

  return (
    <section className="bg-white">
      {/* Grid principal: texto + imágenes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 px-4 md:px-10 py-16 md:py-24 items-center">
        {/* Texto */}
        <div className="max-w-xl">
          <h1 className="text-3xl md:text-5xl font-semibold leading-tight text-gray-900">
            {t.title1}{" "}
            <span className="text-[#0E224A]">
              {t.title2}
            </span>
          </h1>

          <p className="mt-6 text-gray-600">
            {t.text}
          </p>
        </div>

        {/* Imágenes */}
        <div className="grid grid-cols-3 gap-2 md:gap-4 rotate-3 md:rotate-6">
          <div className="aspect-square overflow-hidden rounded-2xl shadow-xl">
            <img
              src="/images/limosina.jpg"
              alt="Limosina"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-2xl shadow-xl">
            <img
              src="/images/idol star table.png"
              alt="Idol Star Table"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-2xl shadow-xl">
            <img
              src="/images/personas_votando.jpg"
              alt="Personas votando"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
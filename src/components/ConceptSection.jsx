import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

export default function ConceptSection() {
  const { language } = useLanguage();
  const t = translations[language].concept;

  return (
    <section className="px-4 md:px-10 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A] to-[#8A6A2F]">
      <img
        src="/images/idol star table.png"
        alt="Concepto"
        className="rounded-2xl shadow-xl w-full h-auto object-cover"
      />
      <div>
        <h2 className="text-4xl font-semibold text-uppercase-cinzel">
          {t.title} <span className="text-gold">{t.highlight}</span>
        </h2>
        <p className="text-gray-200 mt-6">
          {t.text}
        </p>
      </div>
    </section>
  );
}
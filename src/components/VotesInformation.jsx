import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";
import VotingMechanicsModal from "./VotingMechanicsModal";
import TermsModal from "./TermsModal";

export default function VotesInformation() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = translations[language].concept;
  const [showMechanics, setShowMechanics] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  return (
    <>
      <section className="bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A] to-[#8A6A2F]">

        <div className="px-4 md:px-10 pt-16 md:pt-24 pb-16 md:pb-24 flex flex-col items-center text-center max-w-3xl mx-auto gap-10">

          {/* 1. Título */}
          <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-wide leading-tight">
            {t.title}{" "}
            <span className="text-[#C9A24A]">{t.highlight}</span>
          </h2>

          {/* 2. Texto */}
          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            {t.text}
          </p>

          {/* 3. Imagen */}
          <img
            src="/images/Logo-ISTA-NVO-02.png"
            alt="ISTA 2026"
            className="rounded-2xl shadow-xl w-full max-w-sm md:max-w-md h-auto object-cover"
          />

          {/* 4. Título ISTA + subtítulo */}
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-4xl md:text-5xl font-semibold text-white tracking-wide">
              ISTA 2026
            </h3>
            <p className="text-gray-300 text-lg md:text-xl">
              Tu voto. Tu Estrella. Tu Momento.
            </p>
          </div>

          {/* 5. Botones */}
          <div className="flex flex-col items-center gap-4 w-full">
            <button
              onClick={() => navigate("/votes")}
              className="bg-[#C9A24A] hover:bg-[#b8933f] text-black font-semibold px-8 py-3 rounded-xl transition duration-300 shadow-lg w-full sm:w-auto"
            >
              Categorías
            </button>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={() => setShowMechanics(true)}
                className="border border-white text-white hover:bg-white hover:text-black font-medium px-8 py-3 rounded-xl transition duration-300 w-full sm:w-auto"
              >
                Mecánica de votación
              </button>

              <button
                onClick={() => setShowTerms(true)}
                className="border border-white text-white hover:bg-white hover:text-black font-medium px-8 py-3 rounded-xl transition duration-300 w-full sm:w-auto"
              >
                Términos y condiciones
              </button>
            </div>
          </div>

        </div>
      </section>

      <VotingMechanicsModal
        isOpen={showMechanics}
        onClose={() => setShowMechanics(false)}
        language={language}
      />

      <TermsModal
        isOpen={showTerms}
        onClose={() => setShowTerms(false)}
        onOpenMechanics={() => setShowMechanics(true)}
        language={language}
      />
    </>
  );
}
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
      <section className="bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A] to-[#8A6A2F] py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-10">
          {/* Layout de dos columnas */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 max-w-6xl mx-auto">
            
            {/* Columna Izquierda - Contenido textual */}
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-wide leading-tight mb-6">
                {t.title}{" "}
                <span className="text-[#C9A24A]">{t.highlight}</span>
              </h2>

              <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
                {t.text}
              </p>

              <div className="mb-8">
                <h3 className="text-4xl md:text-5xl font-semibold text-white tracking-wide">
                  ISTA 2026
                </h3>
                <p className="text-gray-300 text-lg md:text-xl mt-2">
                  {t.istaTagline}
                </p>
              </div>

              {/* Botones dentro de la columna izquierda - TAMAÑO NORMAL */}
              <div className="flex flex-col items-center lg:items-center gap-4">
                <button
                  onClick={() => navigate("/votes")}
                  className="bg-[#C9A24A] hover:bg-[#b8933f] text-black font-semibold px-8 py-3 rounded-xl transition duration-300 shadow-lg"
                >
                  {t.categoriesButton}
                </button>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setShowMechanics(true)}
                    className="border border-white text-white hover:bg-white hover:text-black font-medium px-8 py-3 rounded-xl transition duration-300"
                  >
                    {t.mechanicsButton}
                  </button>

                  <button
                    onClick={() => setShowTerms(true)}
                    className="border border-white text-white hover:bg-white hover:text-black font-medium px-8 py-3 rounded-xl transition duration-300"
                  >
                    {t.termsButton}
                  </button>
                </div>
              </div>
            </div>

            {/* Columna Derecha - Imagen */}
            <div className="flex-1 flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="absolute inset-0 bg-[#C9A24A] rounded-2xl blur-2xl opacity-20 group-hover:opacity-40 transition duration-500"></div>
                
                <img
                  src="/images/Logo-ISTA-NVO-02.png"
                  alt="ISTA 2026"
                  className="relative rounded-2xl shadow-2xl w-full max-w-sm md:max-w-md h-auto object-cover transform transition duration-500 group-hover:scale-105"
                />
                
                <div className="absolute -top-3 -left-3 w-8 h-8 border-t-4 border-l-4 border-[#C9A24A] rounded-tl-lg"></div>
                <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-4 border-r-4 border-[#C9A24A] rounded-br-lg"></div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-12">
            <button
              onClick={() => navigate("/votes")}
              className="bg-[#C9A24A] hover:bg-[#b8933f] text-black font-semibold px-10 py-4 rounded-xl transition duration-300 shadow-lg"
            >
              {t.voteNowButton}
            </button>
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
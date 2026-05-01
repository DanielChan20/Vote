import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language].footer;
  const nav = translations[language].navbar;

  const location = useLocation();
const isVotesPage = location.pathname.startsWith("/votar") || location.pathname === "/votes";
  return (
    <footer
      className={`px-4 md:px-10 py-10 md:py-12 text-sm transition duration-300 ${
        isVotesPage
          ? "bg-[#C9A24A] text-black"
          : "bg-[#0e0e1a] text-gray-400"
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Branding */}
        <div>
          <div className={`${isVotesPage ? "text-black" : "text-white"} font-bold text-lg`}>
            Star Thai Studio
          </div>
          <p className="mt-4">{t.description}</p>
        </div>

        {/* Espacio vacío */}
        <div>
          <h4 className={`${isVotesPage ? "text-black" : "text-white"} mb-3`}>&nbsp;</h4>
        </div>

        {/* Empresa */}
        <div>
          <h4 className={`${isVotesPage ? "text-black" : "text-white"} mb-3`}>
            {t.company_title}
          </h4>

          <p>
            <Link
              to="/about"
              className={`transition-colors ${
                isVotesPage
                  ? "text-black hover:text-[#0E224A]"
                  : "text-gray-400 hover:text-[#C9A24A]"
              }`}
            >
              {nav.about}
            </Link>
          </p>

       {/*   <p>
            <Link
              to="/whatwedo"
              className={`transition-colors ${
                isVotesPage
                  ? "text-black hover:text-[#0E224A]"
                  : "text-gray-400 hover:text-[#C9A24A]"
              }`}
            >
              {nav.whatwedo}
            </Link>
          </p>  */}

          <p>
            <Link
              to="/contact"
              className={`transition-colors ${
                isVotesPage
                  ? "text-black hover:text-[#0E224A]"
                  : "text-gray-400 hover:text-[#C9A24A]"
              }`}
            >
              {nav.contact}
            </Link>
          </p>
        </div>

        {/* Legal */}
        <div>
          <h4 className={`${isVotesPage ? "text-black" : "text-white"} mb-3`}>
            {t.legal_title}
          </h4>

          <p>
            <Link
              to="/about"
              className={`transition-colors ${
                isVotesPage
                  ? "text-black hover:text-[#0E224A]"
                  : "text-gray-400 hover:text-[#C9A24A]"
              }`}
            >
              {t.privacy}
            </Link>
          </p>

          <p>
            <Link
              to="/about"
              className={`transition-colors ${
                isVotesPage
                  ? "text-black hover:text-[#0E224A]"
                  : "text-gray-400 hover:text-[#C9A24A]"
              }`}
            >
              {t.terms}
            </Link>
          </p>
        </div>

      </div>
    </footer>
  );
}
import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language].footer;
  const nav = translations[language].navbar;

  return (
    <footer className="bg-[#0e0e1a] text-gray-400 px-4 md:px-10 py-10 md:py-12 text-sm">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Branding: nombre fijo, descripción traducible */}
        <div>
          <div className="text-white font-bold text-lg">Star Thai Studio</div>
          <p className="mt-4">{t.description}</p>
        </div>

        {/* Espacio vacío para Servicios */}
        <div>
          <h4 className="text-white mb-3">&nbsp;</h4>
        </div>

        {/* Empresa */}
        <div>
          <h4 className="text-white mb-3">{t.company_title}</h4>
          <p>
            <Link
              to="/about"
              className="text-gray-400 hover:text-blue-500 transition-colors font-normal"
            >
              {nav.about}
            </Link>
          </p>
          <p>
            <Link
              to="/whatwedo"
              className="text-gray-400 hover:text-blue-500 transition-colors font-normal"
            >
              {nav.whatwedo}
            </Link>
          </p>
          <p>
            <Link
              to="/contact"
              className="text-gray-400 hover:text-blue-500 transition-colors font-normal"
            >
              {nav.contact}
            </Link>
          </p>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-white mb-3">{t.legal_title}</h4>
          <p>
            <Link
              to="/about"
              className="text-gray-400 hover:text-blue-500 transition-colors font-normal"
            >
              {t.privacy}
            </Link>
          </p>
          <p>
            <Link
              to="/about"
              className="text-gray-400 hover:text-blue-500 transition-colors font-normal"
            >
              {t.terms}
            </Link>
          </p>
        </div>

      </div>
    </footer>
  );
}
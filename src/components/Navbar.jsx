import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVoteYea, faBars, faX, faGlobe } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

export default function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language].navbar;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const isVotesPage =
    location.pathname.startsWith("/votar") || location.pathname === "/votes";

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLang = () => setIsLangOpen(!isLangOpen);

  const changeLang = () => {
    toggleLanguage();
    setIsLangOpen(false);
  };

  return (
    <nav
      className={`px-4 md:px-10 py-4 md:py-5 flex justify-between items-center relative z-50 transition duration-300 ${
        isVotesPage ? "bg-[#C9A24A] text-black" : "bg-[#0E224A] text-white"
      }`}
    >
      {/* LOGO */}
      <Link to="/" className="flex items-center">
        <img
          src="/images/logo-star-thai-V03-3.png"
          alt="Star Thai Logo"
          className="h-16 md:h-20 object-contain"
        />
      </Link>

      {/* Desktop */}
      <div className="hidden md:flex items-center gap-6 text-sm">
        <Link to="/whatwedo" className={`transition duration-300 ${
          isVotesPage ? "text-black hover:text-[#0E224A]" : "text-white hover:text-[#E6C77A]"
        }`}>
          {t.whatwedo}
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm">
          
        { /* <Link to="/whatwedo" className={`transition duration-300 ${
            isVotesPage ? "text-black hover:text-[#0E224A]" : "text-white hover:text-[#E6C77A]"
          }`}>
            {t.whatwedo}
          </Link>*/}

         {/* <Link to="/events" className={`transition duration-300 ${
            isVotesPage ? "text-black hover:text-[#0E224A]" : "text-white hover:text-[#E6C77A]"
          }`}>
            {t.events}
          </Link> */}

        <Link to="/contact" className={`transition duration-300 ${
          isVotesPage ? "text-black hover:text-[#0E224A]" : "text-white hover:text-[#E6C77A]"
        }`}>
          {t.contact}
        </Link>

        {/* Botón VOTAR */}
        <button
          onClick={() => navigate("/votes")}
          className={`border rounded-xl px-4 md:px-6 py-2 flex items-center gap-2 transition duration-300 ${
            isVotesPage
              ? "border-black text-black hover:bg-black hover:text-[#C9A24A]"
              : "border-[#C9A24A] text-[#C9A24A] hover:bg-[#C9A24A] hover:text-black"
          }`}
        >
          {t.vote}
          <FontAwesomeIcon icon={faVoteYea} />
        </button>

        {/* Indicador votación abierta */}
        <span className={`text-sm opacity-70 ${isVotesPage ? "text-black" : "text-white"}`}>
          🟢 Votación abierta
        </span>

        {/* Idioma */}
        <div className="relative">
          <button
            onClick={toggleLang}
            className={`flex items-center gap-1 border rounded-xl px-4 py-2 transition duration-300 ${
              isVotesPage
                ? "text-black border-black hover:text-[#0E224A]"
                : "text-white border-white hover:text-[#E6C77A]"
            }`}
          >
            <FontAwesomeIcon icon={faGlobe} />
            {language === "es" ? "ES" : "EN"}
          </button>

          {isLangOpen && (
            <ul className="absolute right-0 mt-2 bg-white text-[#0E224A] rounded-xl shadow-lg overflow-hidden">
              <li>
                <button className="w-full px-4 py-2 hover:bg-gray-100" onClick={changeLang}>
                  ES
                </button>
              </li>
              <li>
                <button className="w-full px-4 py-2 hover:bg-gray-100" onClick={changeLang}>
                  EN
                </button>
              </li>
            </ul>
          )}
        </div>
      </div>

      {/* Mobile toggle */}
      <div className="md:hidden">
        <button onClick={toggleMenu}>
          <FontAwesomeIcon
            icon={isMenuOpen ? faX : faBars}
            size="lg"
            className={isVotesPage ? "text-black" : "text-white"}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-16 right-4 w-56 rounded-xl backdrop-blur-md transition-transform ${
          isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0 pointer-events-none"
        } ${isVotesPage ? "bg-[#C9A24A]/95 text-black" : "bg-[#0E224A]/95 text-white"}`}
      >
        <ul className="flex flex-col gap-4 p-4">
          <li><Link to="/whatwedo" onClick={toggleMenu}>{t.whatwedo}</Link></li>
          <li><Link to="/events" onClick={toggleMenu}>{t.events}</Link></li>
          <li><Link to="/about" onClick={toggleMenu}>{t.about}</Link></li>
          <li><Link to="/contact" onClick={toggleMenu}>{t.contact}</Link></li>

          <li>
            <button
              onClick={() => { navigate("/votes"); toggleMenu(); }}
              className={`border rounded-xl px-4 py-2 flex items-center gap-2 w-full justify-center ${
                isVotesPage
                  ? "border-black text-black hover:bg-black hover:text-[#C9A24A]"
                  : "border-[#C9A24A] text-[#C9A24A] hover:bg-[#C9A24A] hover:text-black"
              }`}
            >
              {t.vote} <FontAwesomeIcon icon={faVoteYea} />
            </button>
          </li>

          <li className={`text-sm opacity-70 text-center ${isVotesPage ? "text-black" : "text-white"}`}>
            🟢 Votación abierta
          </li>
        </ul>
      </div>
    </nav>
  );
}
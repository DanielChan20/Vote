import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVoteYea, faBars, faX, faGlobe, faUser } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import LoginModal from "./LoginModal"; // Asegúrate de que la ruta sea correcta

export default function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language].navbar;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [lang, setLang] = useState("ES");
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false); // Estado para el modal
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLang = () => setIsLangOpen(!isLangOpen);
  const changeLang = () => {
    toggleLanguage();
    setIsLangOpen(false);
  };

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  return (
    <>
      <nav className="bg-[#0E224A] text-white px-4 md:px-10 py-4 md:py-5 flex justify-between items-center relative z-50">
        
        <Link to="/" className="font-bold text-xl tracking-wide text-white hover:text-[#E6C77A] transition duration-300">
          Star Thai Studio
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm">
          
          <Link to="/whatwedo" className="text-white hover:text-[#E6C77A] transition duration-300">
            {t.whatwedo}
          </Link>

          <Link to="/events" className="text-white hover:text-[#E6C77A] transition duration-300">
            {t.events}
          </Link>

          <Link to="/about" className="text-white hover:text-[#E6C77A] transition duration-300">
            {t.about}
          </Link>

          <Link to="/contact" className="text-white hover:text-[#E6C77A] transition duration-300">
            {t.contact}
          </Link>

          {/* Botón VOTAR */}
          <button
            onClick={() => navigate("/votes")}
            className="bg-[#E7C875] hover:bg-[#d6b25f] text-black font-semibold rounded-xl px-4 md:px-6 py-2 flex items-center gap-2 transition duration-300"
          >
            {t.vote}
            <FontAwesomeIcon icon={faVoteYea} />
          </button>

          {/* Botón Login */}
          <button
            onClick={openLoginModal}
            className="bg-transparent border border-white hover:bg-white hover:text-[#0E224A] rounded-xl px-4 md:px-6 py-2 flex items-center gap-2 transition duration-300"
          >
            <FontAwesomeIcon icon={faUser} />
            {t.login}
          </button>

          {/* Idioma */}
          <div className="relative">
            <button
              onClick={toggleLang}
              className="flex items-center gap-1 text-white hover:text-[#E6C77A] border border-white hover:border-[#E6C77A] rounded-xl px-4 py-2 transition duration-300"
            >
              <FontAwesomeIcon icon={faGlobe} />
              {language === 'es' ? 'ES' : 'EN'}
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

        {/* Mobile Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="focus:outline-none transition">
            <FontAwesomeIcon
              icon={isMenuOpen ? faX : faBars}
              size="lg"
              className="text-white hover:text-[#E6C77A] transition duration-300"
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden fixed top-16 right-4 w-56 bg-[#0E224A]/95 backdrop-blur-md rounded-xl transition-transform transform ${
            isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0 pointer-events-none"
          }`}
        >
          <ul className="flex flex-col gap-4 p-4 text-white">
            
            <li>
              <Link to="/whatwedo" className="text-white hover:text-[#E6C77A] transition duration-300 block" onClick={toggleMenu}>
                {t.whatwedo}
              </Link>
            </li>

            <li>
              <Link to="/events" className="text-white hover:text-[#E6C77A] transition duration-300 block" onClick={toggleMenu}>
                {t.events}
              </Link>
            </li>

            <li>
              <Link to="/about" className="text-white hover:text-[#E6C77A] transition duration-300 block" onClick={toggleMenu}>
                {t.about}
              </Link>
            </li>

            <li>
              <Link to="/contact" className="text-white hover:text-[#E6C77A] transition duration-300 block" onClick={toggleMenu}>
                {t.contact}
              </Link>
            </li>

            <li>
              <button
                onClick={() => { navigate("/votes"); toggleMenu(); }}
                className="bg-[#E7C875] hover:bg-[#d6b25f] text-black font-semibold rounded-xl px-4 py-2 flex items-center gap-2 w-full justify-center transition duration-300"
              >
                {t.vote} <FontAwesomeIcon icon={faVoteYea} />
              </button>
            </li>

            <li>
              <button
                onClick={() => { openLoginModal(); toggleMenu(); }}
                className="bg-transparent border border-white hover:bg-white hover:text-[#0E224A] rounded-xl px-4 py-2 flex items-center gap-2 w-full justify-center transition duration-300"
              >
                <FontAwesomeIcon icon={faUser} /> {t.login}
              </button>
            </li>

            <li className="relative">
              <button
                onClick={toggleLang}
                className="flex items-center gap-1 w-full justify-center text-white hover:text-[#E6C77A] border border-white hover:border-[#E6C77A] rounded-xl px-4 py-2 transition duration-300"
              >
                <FontAwesomeIcon icon={faGlobe} /> {language === 'es' ? 'ES' : 'EN'}
              </button>

              {isLangOpen && (
                <ul className="absolute right-0 mt-2 bg-white text-[#0E224A] rounded-xl shadow-lg overflow-hidden">
                  <li>
                    <button className="w-full px-4 py-2 hover:bg-gray-100" onClick={() => { changeLang(); toggleMenu(); }}>
                      ES
                    </button>
                  </li>
                  <li>
                    <button className="w-full px-4 py-2 hover:bg-gray-100" onClick={() => { changeLang(); toggleMenu(); }}>
                      EN
                    </button>
                  </li>
                </ul>
              )}
            </li>

          </ul>
        </div>
      </nav>

      <LoginModal isOpen={isLoginModalOpen} onClose={closeLoginModal} />
    </>
  );
}
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVoteYea, faBars, faX, faGlobe, faUser } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import LoginModal from "./LoginModal"; // Asegúrate de que la ruta sea correcta

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [lang, setLang] = useState("ES");
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false); // Estado para el modal
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLang = () => setIsLangOpen(!isLangOpen);
  const changeLang = (l) => {
    setLang(l);
    setIsLangOpen(false);
  };

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  return (
    <>
      <nav className="bg-[#24124d] text-white px-4 md:px-10 py-4 md:py-5 flex justify-between items-center relative z-50">
        {/* Logo */}
        <Link to="/" className="font-bold text-xl tracking-wide">Star Thai Studio</Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm">
          <Link to="/whatwedo" className="hover:text-purple-300 transition">Lo que hacemos</Link>
          <Link to="/events" className="hover:text-purple-300 transition">Eventos</Link>
          <Link to="/about" className="hover:text-purple-300 transition">Acerca de</Link>
          <Link to="/contact" className="hover:text-purple-300 transition">Contacto</Link>

          {/* Botón VOTAR */}
          <button
            onClick={() => navigate("/votes")}
            className="bg-purple-500 hover:bg-purple-600 rounded-xl px-4 md:px-6 py-2 flex items-center gap-2 transition"
          >
            VOTAR
            <FontAwesomeIcon icon={faVoteYea} />
          </button>

          {/* Botón Iniciar sesión */}
          <button
            onClick={openLoginModal}
            className="bg-transparent border border-white hover:bg-white hover:text-[#24124d] rounded-xl px-4 md:px-6 py-2 flex items-center gap-2 transition"
          >
            <FontAwesomeIcon icon={faUser} />
            Log In
          </button>

          {/* Selector de idioma */}
          <div className="relative">
            <button
              onClick={toggleLang}
              className="flex items-center gap-1 bg-transparent border border-white hover:bg-white hover:text-[#24124d] rounded-xl px-4 py-2 transition"
            >
              <FontAwesomeIcon icon={faGlobe} />
              {lang}
            </button>
            {isLangOpen && (
              <ul className="absolute right-0 mt-2 bg-white text-[#24124d] rounded-xl shadow-lg overflow-hidden">
                <li>
                  <button className="w-full px-4 py-2 hover:bg-gray-100" onClick={() => changeLang("ES")}>ES</button>
                </li>
                <li>
                  <button className="w-full px-4 py-2 hover:bg-gray-100" onClick={() => changeLang("EN")}>EN</button>
                </li>
              </ul>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="focus:outline-none transition">
            <FontAwesomeIcon
              icon={isMenuOpen ? faX : faBars}
              size="lg"
              className="text-[#0a1e4f] hover:text-red-600 transition"
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden fixed top-16 right-4 w-56 bg-[#24124d]/95 backdrop-blur-md rounded-xl transition-transform transform ${
            isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0 pointer-events-none"
          }`}
        >
          <ul className="flex flex-col gap-4 p-4 text-white">
            <li>
              <Link to="/whatwedo" className="hover:text-purple-300 transition block" onClick={toggleMenu}>Lo que hacemos</Link>
            </li>
            <li>
              <Link to="/events" className="hover:text-purple-300 transition block" onClick={toggleMenu}>Eventos</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-purple-300 transition block" onClick={toggleMenu}>Acerca de</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-purple-300 transition block" onClick={toggleMenu}>Contacto</Link>
            </li>
            <li>
              <button
                onClick={() => { navigate("/votes"); toggleMenu(); }}
                className="bg-purple-500 hover:bg-purple-600 rounded-xl px-4 py-2 flex items-center gap-2 w-full justify-center transition"
              >
                VOTAR <FontAwesomeIcon icon={faVoteYea} />
              </button>
            </li>
            <li>
              <button
                onClick={() => { openLoginModal(); toggleMenu(); }}
                className="bg-transparent border border-white hover:bg-white hover:text-[#24124d] rounded-xl px-4 py-2 flex items-center gap-2 w-full justify-center transition"
              >
                <FontAwesomeIcon icon={faUser} /> Log In
              </button>
            </li>
            <li className="relative">
              <button
                onClick={toggleLang}
                className="flex items-center gap-1 w-full justify-center bg-transparent border border-white hover:bg-white hover:text-[#24124d] rounded-xl px-4 py-2 transition"
              >
                <FontAwesomeIcon icon={faGlobe} /> {lang}
              </button>
              {isLangOpen && (
                <ul className="absolute right-0 mt-2 bg-white text-[#24124d] rounded-xl shadow-lg overflow-hidden">
                  <li>
                    <button className="w-full px-4 py-2 hover:bg-gray-100" onClick={() => changeLang("ES")}>ES</button>
                  </li>
                  <li>
                    <button className="w-full px-4 py-2 hover:bg-gray-100" onClick={() => changeLang("EN")}>EN</button>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        </div>
      </nav>

      {/* Modal de Login */}
      <LoginModal isOpen={isLoginModalOpen} onClose={closeLoginModal} />
    </>
  );
}
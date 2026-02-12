import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0e0e1a] text-gray-400 px-4 md:px-10 py-10 md:py-12 text-sm">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Branding */}
        <div>
          <div className="text-white font-bold text-lg">TuEvento</div>
          <p className="mt-4">Producción global de eventos empresariales.</p>
        </div>

        {/* Espacio vacío para Servicios */}
        <div>
          <h4 className="text-white mb-3">&nbsp;</h4>
        </div>

        {/* Empresa */}
        <div>
          <h4 className="text-white mb-3">Empresa</h4>
          <p>
            <Link
              to="/about"
              className="text-gray-400 hover:text-blue-500 transition-colors font-normal"
            >
              Nosotros
            </Link>
          </p>
          <p>
            <Link
              to="/whatwedo"
              className="text-gray-400 hover:text-blue-500 transition-colors font-normal"
            >
              Lo que hacemos
            </Link>
          </p>
          <p>
            <Link
              to="/contact"
              className="text-gray-400 hover:text-blue-500 transition-colors font-normal"
            >
              Contacto
            </Link>
          </p>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-white mb-3">Legal</h4>
          <p>
            <Link
              to="/about"
              className="text-gray-400 hover:text-blue-500 transition-colors font-normal"
            >
              Privacidad
            </Link>
          </p>
          <p>
            <Link
              to="/about"
              className="text-gray-400 hover:text-blue-500 transition-colors font-normal"
            >
              Términos
            </Link>
          </p>
        </div>

      </div>
    </footer>
  );
}

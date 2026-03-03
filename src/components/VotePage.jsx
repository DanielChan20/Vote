import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import votacionesData from "../data/votaciones";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function VotePage() {
  const { id } = useParams();
  const [votacion, setVotacion] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const encontrada = votacionesData.find(v => v.id === parseInt(id));
    setVotacion(encontrada || null);
    setCargando(false);
  }, [id]);

  if (cargando) return <div className="text-center p-10 text-white">Cargando...</div>;
  if (!votacion) return <div className="text-center p-10 text-white">Votación no encontrada</div>;

  return (
    <>
      <section className="relative min-h-screen w-full overflow-hidden">
        <img
          src={votacion.imagenFondo}
          alt="Fondo"
          className="absolute w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute top-0 left-0 w-full z-20">
          <Navbar /> 
        </div>

        <div className="relative z-10 flex flex-col justify-start px-6 md:px-20 text-white pt-24 md:pt-32 pb-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-200 mb-6">
            <FontAwesomeIcon icon={faHouse} className="text-purple-300" />
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/votes" className="hover:text-white">Votaciones</Link>
            <span>/</span>
            <span className="text-white font-medium">{votacion.title}</span>
          </div>

          {/* Título y descripción */}
          <div className="max-w-3xl mb-10">
            <h1 className="text-4xl md:text-6xl font-bold">{votacion.title}</h1>
            <p className="mt-6 text-lg md:text-xl text-gray-200">{votacion.description}</p>
          </div>

          {/* Barra dorada ticker */}
          <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-[#C6A75E] py-3 overflow-hidden my-6">
            <div className="max-w-screen-xl mx-auto px-6 md:px-20">
              <div className="marquee">
                <span className="text-white font-semibold text-lg md:text-xl">
                  VOTACIÓN ABIERTA • ¡PARTICIPA AHORA! • VOTACIÓN ABIERTA • ¡PARTICIPA AHORA! • VOTACIÓN ABIERTA • ¡PARTICIPA AHORA! • 
                </span>
              </div>
            </div>
          </div>

          {/* Grid de participantes */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
            {votacion.participants.map((p, idx) => (
              <div
                key={idx}
                className="w-64 sm:w-72 md:w-80 aspect-[2/3] relative group overflow-hidden rounded-2xl shadow-2xl hover:shadow-3xl transition-shadow"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition-colors" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <h3 className="text-xl font-bold text-center mb-4 drop-shadow-lg">{p.name}</h3>
                  <button
                    onClick={() => alert(`Votaste por ${p.name}`)}
                    className="w-full bg-purple-600 hover:bg-purple-700 rounded-xl py-3 flex gap-2 items-center justify-center transition"
                  >
                    VOTAR <FontAwesomeIcon icon={faArrowRight} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
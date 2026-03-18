import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faArrowRight, faCheck, faBan } from "@fortawesome/free-solid-svg-icons";
import votacionesData from "../data/votaciones";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import VoteModal from "../components/VoteModal";

export default function VotePage() {
  const { id } = useParams();
  const [votacion, setVotacion] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [votoActual, setVotoActual] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [participanteSeleccionado, setParticipanteSeleccionado] = useState(null);
  const [indiceSeleccionado, setIndiceSeleccionado] = useState(null);
  const [modoQuitar, setModoQuitar] = useState(false);

  useEffect(() => {
    const encontrada = votacionesData.find(v => v.id === parseInt(id));
    setVotacion(encontrada || null);
    setCargando(false);
  }, [id]);

  const abrirModalVotar = (participante, idx) => {
    setParticipanteSeleccionado(participante);
    setIndiceSeleccionado(idx);
    setModoQuitar(false);
    setModalOpen(true);
  };

  const abrirModalQuitar = (participante, idx) => {
    setParticipanteSeleccionado(participante);
    setIndiceSeleccionado(idx);
    setModoQuitar(true);
    setModalOpen(true);
  };

  const confirmarAccion = () => {
    if (modoQuitar) {
      // Quitar voto
      setVotoActual(null);
    } else {
      // Poner voto
      setVotoActual(indiceSeleccionado);
    }
    setModalOpen(false);
  };

  if (cargando) return <div className="text-center p-10 text-white">Cargando...</div>;
  if (!votacion) return <div className="text-center p-10 text-white">Votación no encontrada</div>;

  return (
    <>
      <section className="relative min-h-screen w-full overflow-hidden">
        {/* Fondo con degradado */}
        <div className="absolute inset-0" style={{
          background: "radial-gradient(circle at center, #8A6A2F, #0A0A0A 90%)",
        }} />
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute top-0 left-0 w-full z-20">
          <Navbar /> 
        </div>

        <div className="relative z-10 flex flex-col justify-start px-6 md:px-20 text-white pt-24 md:pt-32 pb-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-200 mb-6">
            <FontAwesomeIcon icon={faHouse} className="text-gold" />
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/votes" className="hover:text-white">Votaciones</Link>
            <span>/</span>
            <span className="text-white font-medium">{votacion.title_es || votacion.title}</span>
          </div>

          {/* Título y descripción */}
          <div className="max-w-3xl mb-10">
            <h1 className="text-4xl md:text-6xl font-bold">{votacion.title_es || votacion.title}</h1>
            <p className="mt-6 text-lg md:text-xl text-gray-200">{votacion.description_es || votacion.description}</p>
          </div>

          {/* Barra dorada ticker */}
          <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-[#E3B24C] py-3 overflow-hidden my-6">
            <div className="max-w-screen-xl mx-auto px-6 md:px-20">
              <div className="marquee">
                <span className="text-[#0A0A0A] font-semibold text-lg md:text-xl">
                  VOTACIÓN ABIERTA • ¡PARTICIPA AHORA! • VOTACIÓN ABIERTA • ¡PARTICIPA AHORA! • VOTACIÓN ABIERTA • ¡PARTICIPA AHORA! • 
                </span>
              </div>
            </div>
          </div>

          {/* Grid de participantes */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
            {votacion.participants.map((p, idx) => {
              const yaVotado = votoActual === idx;
              const hayVotoActivo = votoActual !== null;
              
              return (
                <div
                  key={idx}
                  className="w-64 sm:w-72 md:w-80 aspect-[2/3] relative group overflow-hidden rounded-2xl shadow-2xl hover:shadow-3xl transition-shadow"
                >
                  <img
                    src={p.image}
                    alt={p.name_es || p.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition-colors" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                    <h3 className="text-xl font-bold text-center mb-4 drop-shadow-lg">
                      {p.name_es || p.name}
                    </h3>
                    
                  {yaVotado ? (
  <button
    onClick={() => abrirModalQuitar(p, idx)}
    className="w-full bg-emerald-500 hover:bg-emerald-600 rounded-xl py-3 flex gap-2 items-center justify-center transition cursor-pointer shadow-lg shadow-emerald-500/30"
  >
    <FontAwesomeIcon icon={faCheck} className="text-white" />
    <span className="font-semibold text-white">VOTADO</span>
  </button>
) : (
  <button
  onClick={() => {
    if (!hayVotoActivo) {
      abrirModalVotar(p, idx);
    }
  }}
  className={`w-full rounded-xl py-3 flex gap-2 items-center justify-center transition ${
    hayVotoActivo 
      ? "bg-gray-600 cursor-not-allowed cursor-no-permitido opacity-70" 
      : "bg-[#8A6A2F] hover:bg-[#C99A3A] cursor-pointer"
  }`}
  title={hayVotoActivo ? "Ya has votado por otro participante" : "Votar por este participante"}
>
    {hayVotoActivo ? (
      <>
        <FontAwesomeIcon icon={faBan} />
        NO DISPONIBLE
      </>
    ) : (
      <>
        VOTAR <FontAwesomeIcon icon={faArrowRight} />
      </>
    )}
  </button>
)}
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Mensaje informativo */}
          {votoActual !== null && (
            <div className="mt-8 text-center text-gray-300 bg-black/40 py-3 px-4 rounded-lg max-w-md mx-auto">
              <FontAwesomeIcon icon={faBan} className="text-gold mr-2" />
              Ya has emitido un voto. Haz clic en "VOTADO" para cambiarlo.
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      <VoteModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={confirmarAccion}
        participantName={participanteSeleccionado?.name_es || participanteSeleccionado?.name || ""}
        isVoting={modoQuitar}
      />

      <Footer />
    </>
  );
}
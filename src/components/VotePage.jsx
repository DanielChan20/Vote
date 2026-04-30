import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faArrowRight, faCheck, faBan } from "@fortawesome/free-solid-svg-icons";
import { 
  getCategoriesWithCandidates, 
  voteCandidate, 
  getUserId, 
  getTodayVotesByCategory,
  getVotesCountByCategory // ✅ NUEVO
} from "../lib/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import VoteModal from "../components/VoteModal";

const IMAGE_BASE = "/images/votaciones/bl-series/";

export default function VotePage() {
  const { id } = useParams();
  const [votacion, setVotacion] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [votosActuales, setVotosActuales] = useState([]);
  const [voteCounts, setVoteCounts] = useState({}); // ✅ NUEVO
  const [modalOpen, setModalOpen] = useState(false);
  const [participanteSeleccionado, setParticipanteSeleccionado] = useState(null);
  const [indiceSeleccionado, setIndiceSeleccionado] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getCategoriesWithCandidates();
        const encontrada = data.find(v => v.id === parseInt(id));
        setVotacion(encontrada || null);

        const userId = getUserId();

        if (encontrada && userId) {
          // ✅ votos del usuario hoy
          const votosHoy = await getTodayVotesByCategory(userId, encontrada.id);
          setVotosActuales(votosHoy.map(v => v.candidate_id));

          // ✅ conteo global
          const counts = await getVotesCountByCategory(encontrada.id);
          setVoteCounts(counts);
        }

      } catch (e) {
        console.error("Error cargando votación:", e);
        setVotacion(null);
      } finally {
        setCargando(false);
      }
    };

    loadData();
  }, [id]);

  const abrirModalVotar = (participante, idx) => {
    setParticipanteSeleccionado(participante);
    setIndiceSeleccionado(idx);
    setModalOpen(true);
  };

  const confirmarAccion = async () => {
    const userId = getUserId();

    const todayVotes = await getTodayVotesByCategory(userId, votacion.id);

    if (todayVotes.length >= 3) {
      alert("Ya alcanzaste el límite de 3 votos en esta categoría hoy");
      setModalOpen(false);
      return;
    }

    const result = await voteCandidate({
      candidate_id: participanteSeleccionado.id,
      category_id: votacion.id,
      user_id: userId
    });

    if (!result) {
      alert("Error al guardar el voto");
      return;
    }

    // ✅ actualizar votos del usuario
    setVotosActuales(prev => [...prev, participanteSeleccionado.id]);

    // ✅ refrescar conteo global
    const counts = await getVotesCountByCategory(votacion.id);
    setVoteCounts(counts);

    setModalOpen(false);
  };

  if (cargando) return <div className="text-center p-10 text-white">Cargando...</div>;
  if (!votacion) return <div className="text-center p-10 text-white">Votación no encontrada</div>;

  const totalVotosHoy = votosActuales.length;
  const limiteAlcanzado = totalVotosHoy >= 3;

  // ✅ total global para porcentajes
  const totalGlobalVotes = Object.values(voteCounts).reduce((a, b) => a + b, 0);

  return (
    <>
      <section className="relative min-h-screen w-full overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(circle at center, #8A6A2F, #0A0A0A 90%)" }}
        />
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
            <span className="text-white font-medium">{votacion.title_es}</span>
          </div>

          {/* Título */}
          <div className="max-w-3xl mb-10">
            <h1 className="text-4xl md:text-6xl font-bold">{votacion.title_es}</h1>
            <p className="mt-6 text-lg md:text-xl text-gray-200">{votacion.description_es}</p>
          </div>

          {/* Contador */}
          <div className="mb-6 flex items-center gap-3">
            <div className="bg-black/40 rounded-xl px-5 py-3 flex items-center gap-3">
              <FontAwesomeIcon icon={faCheck} className="text-[#E3B24C]" />
              <span className="text-white font-medium">
                Votos usados hoy:{" "}
                <span className={`font-bold ${limiteAlcanzado ? "text-red-400" : "text-[#E3B24C]"}`}>
                  {totalVotosHoy} / 3
                </span>
              </span>
            </div>
            {limiteAlcanzado && (
              <span className="text-red-400 text-sm font-medium">
                Límite alcanzado. Vuelve mañana.
              </span>
            )}
          </div>

          {/* GRID */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
            {(votacion.candidates || []).map((p, idx) => {

              const votosDeEste = votosActuales.filter(cid => cid === p.id).length;

              // ✅ global
              const votosGlobales = voteCounts[p.id] || 0;
              const porcentaje = totalGlobalVotes > 0 
                ? ((votosGlobales / totalGlobalVotes) * 100).toFixed(1)
                : 0;

              return (
                <div key={idx} className="w-64 sm:w-72 md:w-80 aspect-[2/3] relative group overflow-hidden rounded-2xl shadow-2xl">
                  
                  <img
                    src={p.image ? IMAGE_BASE + p.image : ""}
                    alt={p.name_es}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-black/40" />

                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                    
                    <h3 className="text-xl font-bold text-center mb-2">
                      {p.name_es}
                    </h3>

                    {/* ✅ NUEVO: votos globales */}
                    <div className="flex flex-col items-center mb-2">
                      <span className="text-sm font-semibold text-[#E3B24C]">
                        {votosGlobales} votos
                      </span>

                      <div className="w-full bg-black/40 rounded-full h-2 mt-1">
                        <div
                          className="bg-[#E3B24C] h-2 rounded-full transition-all"
                          style={{ width: `${porcentaje}%` }}
                        />
                      </div>

                      <span className="text-xs text-gray-300 mt-1">
                        {porcentaje}%
                      </span>
                    </div>

                    {/* votos del usuario */}
                    {votosDeEste > 0 && (
                      <span className="text-xs text-emerald-300 text-center mb-2">
                        Tú: {votosDeEste}
                      </span>
                    )}

                    <button
                      onClick={() => !limiteAlcanzado && abrirModalVotar(p, idx)}
                      disabled={limiteAlcanzado}
                      className={`w-full rounded-xl py-3 flex gap-2 items-center justify-center transition ${
                        limiteAlcanzado
                          ? "bg-gray-600"
                          : "bg-[#8A6A2F] hover:bg-[#C99A3A]"
                      }`}
                    >
                      {limiteAlcanzado ? (
                        <><FontAwesomeIcon icon={faBan} /> LÍMITE</>
                      ) : (
                        <>VOTAR <FontAwesomeIcon icon={faArrowRight} /></>
                      )}
                    </button>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      <VoteModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={confirmarAccion}
        participantName={participanteSeleccionado?.name_es || ""}
        isVoting={false}
      />

      <Footer />
    </>
  );
}
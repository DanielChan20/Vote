import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faArrowRight, faCheck, faBan } from "@fortawesome/free-solid-svg-icons";
import {
  getCategoriesWithCandidates,
  voteCandidate,
  getTodayVotesByCategory,
  getVotesCountByCategory,
  getUserId
} from "../lib/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import VoteModal from "../components/VoteModal";

// ✅ MAPA DE CARPETAS POR CATEGORÍA (igual que Votes.jsx)
const CATEGORY_FOLDERS = {
  11: "best-bl-couple",
  12: "best-gl-couple",
  4: "best-lakorn",
  3: "best-ost",
  1: "bl-series",
  2: "gl-series",
  5: "rising-artist",
  10: "suspense-action",
  6: "thai-group",
  7: "thai-singer",
  8: "thai-song",
  9: "visual-production"
};

export default function VotePage() {
  const { id } = useParams();
  const [votacion, setVotacion] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [votosActuales, setVotosActuales] = useState([]);
  const [voteCounts, setVoteCounts] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [participanteSeleccionado, setParticipanteSeleccionado] = useState(null);

  // ✅ Carpeta dinámica según la categoría actual
  const folder = CATEGORY_FOLDERS[parseInt(id)] || "bl-series";
  const IMAGE_BASE = `/images/votaciones/${folder}/`;

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getCategoriesWithCandidates();
        const encontrada = data.find(v => v.id === parseInt(id));
        setVotacion(encontrada || null);

        if (encontrada) {
          const userId = getUserId();

          const votosHoy = await getTodayVotesByCategory(userId, encontrada.id);
          setVotosActuales(votosHoy.map(v => v.candidate_id));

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

  const abrirModalVotar = (participante) => {
    setParticipanteSeleccionado(participante);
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

    setVotosActuales(prev => [...prev, participanteSeleccionado.id]);

    const counts = await getVotesCountByCategory(votacion.id);
    setVoteCounts(counts);

    setModalOpen(false);
  };

  if (cargando) return <div className="text-center p-10 text-white">Cargando...</div>;
  if (!votacion) return <div className="text-center p-10 text-white">Votación no encontrada</div>;

  const totalVotosHoy = votosActuales.length;
  const limiteAlcanzado = totalVotosHoy >= 3;
  const totalGlobalVotes = Object.values(voteCounts).reduce((a, b) => a + b, 0);

  const candidatosOrdenados = [...(votacion.candidates || [])].sort((a, b) => {
    const votosA = voteCounts[a.id] || 0;
    const votosB = voteCounts[b.id] || 0;
    return votosB - votosA;
  });

  const now = new Date();
  const endDate = new Date("2026-05-16T23:59:00");
  const twoWeeksBefore = new Date(endDate);
  twoWeeksBefore.setDate(endDate.getDate() - 14);
  const isFinalPhase = now >= twoWeeksBefore;

  const candidatosMostrados = isFinalPhase
    ? candidatosOrdenados.slice(0, 5)
    : candidatosOrdenados;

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

        <div className="relative z-10 flex flex-col px-6 md:px-20 text-white pt-24 md:pt-32 pb-12">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-200 mb-6">
            <FontAwesomeIcon icon={faHouse} className="text-gold" />
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/votes" className="hover:text-white">Votaciones</Link>
            <span>/</span>
            <span className="text-white font-medium">{votacion.title_es}</span>
          </div>

          {/* Título y descripción */}
          <div className="max-w-3xl mb-10">
            <h1 className="text-4xl md:text-6xl font-bold">{votacion.title_es}</h1>
            <p className="mt-6 text-lg md:text-xl text-gray-200">{votacion.description_es}</p>
          </div>

          {/* Badge fase final */}
          {isFinalPhase && (
            <div className="mb-6">
              <span className="bg-[#E3B24C] text-black text-sm font-bold px-4 py-2 rounded-full uppercase tracking-wide">
                ⭐ Fase Final — Top 5
              </span>
            </div>
          )}

          {/* Contador de votos */}
          <div className="mb-6 flex items-center gap-3 flex-wrap">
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

          {/* Barra marquee */}
          <div className="relative w-screen left-1/2 -ml-[50vw] bg-[#E3B24C] py-3 overflow-hidden my-6">
            <div className="max-w-screen-xl mx-auto px-6 md:px-20">
              <div className="marquee">
                <span className="text-[#0A0A0A] font-semibold text-lg md:text-xl">
                  VOTACIÓN ABIERTA • ¡PARTICIPA AHORA! • VOTACIÓN ABIERTA • ¡PARTICIPA AHORA! • VOTACIÓN ABIERTA • ¡PARTICIPA AHORA! •
                </span>
              </div>
            </div>
          </div>

          {/* Grid de candidatos */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
            {candidatosMostrados.map((p, idx) => {
              const votosDeEste = votosActuales.filter(cid => cid === p.id).length;
              const votosGlobales = voteCounts[p.id] || 0;
              const porcentaje = totalGlobalVotes > 0
                ? ((votosGlobales / totalGlobalVotes) * 100).toFixed(1)
                : 0;

              return (
                <div
                  key={p.id}
                  className="w-64 sm:w-72 md:w-80 aspect-[2/3] relative group overflow-hidden rounded-2xl shadow-2xl hover:shadow-3xl transition-shadow"
                >
                  <img
                    // ✅ Misma lógica que Votes.jsx: carpeta dinámica + encodeURIComponent
                    src={
                      p.image
                        ? IMAGE_BASE + encodeURIComponent(p.image)
                        : ""
                    }
                    alt={p.name_es}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />

                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">

                    {isFinalPhase && (
                      <span className="text-xs text-yellow-400 text-center mb-1 font-bold">
                        #{idx + 1}
                      </span>
                    )}

                    <h3 className="text-xl font-bold text-center mb-2 drop-shadow-lg">
                      {p.name_es}
                    </h3>

                    {/* Votos globales + barra */}
                    <div className="flex flex-col items-center mb-2">
                      <span className="text-sm font-semibold text-[#E3B24C]">
                        {votosGlobales} {votosGlobales === 1 ? "voto" : "votos"}
                      </span>
                      <div className="w-full bg-black/40 rounded-full h-2 mt-1">
                        <div
                          className="bg-[#E3B24C] h-2 rounded-full transition-all duration-500"
                          style={{ width: `${porcentaje}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-300 mt-1">{porcentaje}%</span>
                    </div>

                    {/* Votos del usuario en este candidato */}
                    {votosDeEste > 0 && (
                      <span className="text-xs text-emerald-300 text-center mb-2">
                        Tú: {votosDeEste} {votosDeEste === 1 ? "voto dado" : "votos dados"}
                      </span>
                    )}

                    {/* Botón */}
                    <button
                      onClick={() => abrirModalVotar(p)}
                      disabled={limiteAlcanzado}
                      className={`w-full rounded-xl py-3 flex gap-2 items-center justify-center transition font-semibold ${
                        limiteAlcanzado
                          ? "bg-gray-600 cursor-not-allowed opacity-60"
                          : votosDeEste > 0
                          ? "bg-emerald-600 hover:bg-emerald-700 cursor-pointer"
                          : "bg-[#8A6A2F] hover:bg-[#C99A3A] cursor-pointer"
                      }`}
                      title={limiteAlcanzado ? "Límite de 3 votos alcanzado hoy" : "Votar por este candidato"}
                    >
                      {limiteAlcanzado ? (
                        <><FontAwesomeIcon icon={faBan} /> LÍMITE ALCANZADO</>
                      ) : votosDeEste > 0 ? (
                        <><FontAwesomeIcon icon={faCheck} /> VOTAR ({votosDeEste})</>
                      ) : (
                        <>VOTAR <FontAwesomeIcon icon={faArrowRight} /></>
                      )}
                    </button>

                  </div>
                </div>
              );
            })}
          </div>

          {/* Mensaje informativo */}
          {totalVotosHoy > 0 && (
            <div className="mt-8 text-center text-gray-300 bg-black/40 py-3 px-4 rounded-lg max-w-md mx-auto">
              {limiteAlcanzado
                ? "Has usado todos tus votos de hoy en esta categoría. Vuelve mañana."
                : `Has usado ${totalVotosHoy} de 3 votos hoy en esta categoría.`}
            </div>
          )}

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
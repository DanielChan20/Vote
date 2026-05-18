import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faArrowRight, faCheck, faBan } from "@fortawesome/free-solid-svg-icons";
import {
  getCategoriesWithCandidates,
  voteCandidate,
  getVotesCountByCategory,
  getUserId
} from "../lib/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import VoteModal from "../components/VoteModal";
import { useLanguage } from "../contexts/LanguageContext";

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

const translations = {
  es: {
    loading: "Cargando...",
    notFound: "Votación no encontrada",
    home: "Home",
    votes: "Votaciones",
    finalPhase: "FASE FINAL - TOP 5",
    /*     votesUsedLastDay: "Votos usados hoy:", */
    votesUsedLastDay: "Gracias por apoyar a sus favoritos y llenar esta edición de emoción. Las votaciones han finalizado oficialmente.",
    limitReached: "Límite alcanzado.",
    /*  marquee: "VOTACIÓN ABIERTA • ¡PARTICIPA AHORA! •",
    vote: "VOTAR", */
    marquee: "VOTACIÓN CERRADA • ¡GRACIAS POR PARTICIPAR! •",
    vote: "VOTACIÓN FINALIZADA",
    limitReachedBtn: "LÍMITE ALCANZADO",
    /* eliminated: "YA NO PUEDE RECIBIR VOTOS",
    eliminatedSection: "Estos candidatos ya no pueden recibir votos", */
    eliminated: "VOTACIÓN FINALIZADA",
    eliminatedSection: "Agradecemos a todos los increíbles nominados que formaron parte de esta votación.",
    finalistsSection: "TOP 5 FINALISTAS",
    you: "Tú:",
    voteSingular: "voto",
    votePlural: "votos",
    voteGivenSingular: "voto dado",
    voteGivenPlural: "votos dados",
    voteFor: "Votar por este candidato",
    limitReachedTitle: "Límite de 3 votos alcanzado hoy",
    limitReachedDay: "Solo puedes votar 3 veces por día en esta categoría",
    limitReachedIp: "Demasiados votos desde esta red. Intenta más tarde.",
    errorVote: "Error al guardar el voto",
    infoAllUsed: "Has usado todos tus votos de hoy en esta categoría. Vuelve mañana.",
    infoPartial: "Has usado {count} de 3 votos hoy."
  },
  en: {
    loading: "Loading...",
    notFound: "Voting not found",
    home: "Home",
    votes: "Votes",
    finalPhase: "FINAL PHASE - TOP 5",
    /*     votesUsedLastDay: "Votes used today:", */
    votesUsedLastDay: "Thank you for all the support and excitement during these votings. Voting has officially closed.",
    limitReached: "Limit reached.",
    /* marquee: "VOTING OPEN • PARTICIPATE NOW! •",
    vote: "VOTE", */
    marquee: "VOTING CLOSED • THANK YOU FOR PARTICIPATING! •",
    vote: "VOTING CLOSED",
    limitReachedBtn: "LIMIT REACHED",
    /* eliminated: "VOTING IS CLOSED",
    eliminatedSection: "These candidates can no longer receive votes", */
    eliminated: "VOTING CLOSED",
    eliminatedSection: "We thank all the incredible nominees who were part of this voting.",
    finalistsSection: "TOP 5 FINALISTS",
    you: "You:",
    voteSingular: "vote",
    votePlural: "votes",
    voteGivenSingular: "vote given",
    voteGivenPlural: "votes given",
    voteFor: "Vote for this candidate",
    limitReachedTitle: "Limit of 3 votes reached today",
    limitReachedDay: "You can only vote 3 times per day in this category",
    limitReachedIp: "Too many votes from this network. Please try again later.",
    errorVote: "Error saving vote",
    infoAllUsed: "You have used all your votes for today in this category. Come back tomorrow.",
    infoPartial: "You have used {count} of 3 votes today in this category."
  }
};

export default function VotePage() {
  const { id } = useParams();
  const { language } = useLanguage();
  const t = translations[language];

  const [votacion, setVotacion] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [votosActuales, setVotosActuales] = useState([]);
  const [voteCounts, setVoteCounts] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [participanteSeleccionado, setParticipanteSeleccionado] = useState(null);
  const [limiteAlcanzado, setLimiteAlcanzado] = useState(false);

  const folder = CATEGORY_FOLDERS[parseInt(id)] || "bl-series";
  const IMAGE_BASE = `/images/votaciones/${folder}/`;

  const getVotesLastDay = async (user_id, category_id) => {
    const { supabase } = await import("../lib/supabase");
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const { data, error } = await supabase
      .from("votes")
      .select("*")
      .eq("user_id", user_id)
      .eq("category_id", category_id)
      .gte("created_at", oneDayAgo.toISOString());

    if (error) return [];
    return data || [];
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getCategoriesWithCandidates();
        const encontrada = data.find(v => v.id === parseInt(id));
        setVotacion(encontrada || null);

        if (encontrada) {
          const userId = getUserId();

          const votosDia = await getVotesLastDay(userId, encontrada.id);
          setVotosActuales(votosDia.map(v => v.candidate_id));
          setLimiteAlcanzado(votosDia.length >= 3);

          const counts = await getVotesCountByCategory(encontrada.id);
          setVoteCounts(counts);
        }
      } catch (e) {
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

    const result = await voteCandidate({
      candidate_id: participanteSeleccionado.id,
      category_id: votacion.id,
      user_id: userId
    });

    // Límite por usuario (día)
    if (result?.limit) {
      alert(t.limitReachedDay);
      setLimiteAlcanzado(true);
      setModalOpen(false);
      return;
    } 

    // Límite por IP (demasiados votos desde la misma red)
    if (result?.limit_ip) {
      alert(t.limitReachedIp);
      setModalOpen(false);
      return;
    } 

    if (!result) {
      alert(t.errorVote);
      return;
    }

    const nuevosVotos = [...votosActuales, participanteSeleccionado.id];
    setVotosActuales(nuevosVotos);
    setLimiteAlcanzado(nuevosVotos.length >= 3);

    const counts = await getVotesCountByCategory(votacion.id);
    setVoteCounts(counts);

    setModalOpen(false);
  };

  if (cargando) return <div className="text-center p-10 text-white">{t.loading}</div>;
  if (!votacion) return <div className="text-center p-10 text-white">{t.notFound}</div>;

  const totalVotosDia = votosActuales.length;
  const totalGlobalVotes = Object.values(voteCounts).reduce((a, b) => a + b, 0);

  const candidatosOrdenados = [...(votacion.candidates || [])].sort((a, b) => {
    const votosA = voteCounts[a.id] || 0;
    const votosB = voteCounts[b.id] || 0;
    return votosB - votosA;
  });

  const finalistas = candidatosOrdenados.filter(c => c.is_finalist);
  const eliminados = candidatosOrdenados.filter(c => !c.is_finalist);

  const titulo = language === "es" ? votacion.title_es : votacion.title_en;
  const descripcion = language === "es" ? votacion.description_es : votacion.description_en;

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
            <Link to="/" className="hover:text-white">{t.home}</Link>
            <span>/</span>
            <Link to="/votes" className="hover:text-white">{t.votes}</Link>
            <span>/</span>
            <span className="text-white font-medium">{titulo}</span>
          </div>

          {/* Título y descripción */}
          <div className="max-w-3xl mb-10">
            <h1 className="text-4xl md:text-6xl font-bold">{titulo}</h1>
            <p className="mt-6 text-lg md:text-xl text-gray-200">{descripcion}</p>
          </div>

          {/* Contador de votos */}
          <div className="mb-6 flex items-center gap-3 flex-wrap">
            <div className="bg-black/40 rounded-xl px-5 py-3 flex items-center gap-3">
              <FontAwesomeIcon icon={faCheck} className="text-[#E3B24C]" />
              <span className="text-white font-medium">
                {/* {t.votesUsedLastDay}{" "}
                <span className={`font-bold ${limiteAlcanzado ? "text-red-400" : "text-[#E3B24C]"}`}>
                  {totalVotosDia} / 3
                </span> */}
                {t.votesUsedLastDay}
                
              </span>
            </div>
          { /* {limiteAlcanzado && (
              <span className="text-red-400 text-sm font-medium">
                {t.limitReached}
              </span>  
            )} */}
          </div>

          {/* Barra marquee */}
          <div className="relative w-screen left-1/2 -ml-[50vw] bg-gray-500 py-3 overflow-hidden my-6">
            <div className="max-w-screen-xl mx-auto px-6 md:px-20">
              <div className="marquee">
                <span className="text-[#FFFFF] font-semibold text-lg md:text-xl whitespace-nowrap">
                  {t.marquee} {t.marquee} {t.marquee}
                </span>
              </div>
            </div>
          </div>

          {/* ========================= */}
          {/*  TOP 5 FINALISTAS */}
          {/* ========================= */}
          <div className="mt-12 mb-8 text-center">
            <h2 className="text-4xl md:text-6xl font-extrabold text-[#E3B24C] tracking-wide uppercase drop-shadow-lg">
              {t.finalistsSection}
            </h2>
            <p className="text-gray-300 mt-3 text-lg">
              {t.finalPhase}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 justify-items-center">
            {finalistas.map((p, idx) => {
              const votosDeEste = votosActuales.filter(cid => cid === p.id).length;
              const votosGlobales = voteCounts[p.id] || 0;
              const porcentaje = totalGlobalVotes > 0
                ? ((votosGlobales / totalGlobalVotes) * 100).toFixed(1)
                : 0;
              const nombreCandidato = language === "es" ? p.name_es : p.name_en;

              return (
                <div
                  key={p.id}
                  className="w-64 sm:w-72 md:w-80 aspect-[2/3] relative group overflow-hidden rounded-2xl shadow-2xl border-2 border-[#E3B24C] hover:scale-105 transition-all duration-300"
                >
                  <img
                    src={p.image ? IMAGE_BASE + encodeURIComponent(p.image) : ""}
                    alt={nombreCandidato}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />

                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                    <h3 className="text-xl font-bold text-center mb-2 drop-shadow-lg">
                      {nombreCandidato}
                    </h3>

                    <div className="flex flex-col items-center mb-2">
                      <span className="text-xl font-bold text-[#E3B24C] drop-shadow-md">
                        {porcentaje}%
                      </span>
                      <div className="w-full bg-black/40 rounded-full h-2 mt-2">
                        <div
                          className="bg-[#E3B24C] h-2 rounded-full transition-all duration-500"
                          style={{ width: `${porcentaje}%` }}
                        />
                      </div>
                    </div>

                    {votosDeEste > 0 && (
                      <span className="text-xs text-emerald-300 text-center mb-2">
                        {t.you} {votosDeEste}{" "}
                        {votosDeEste === 1 ? t.voteGivenSingular : t.voteGivenPlural}
                      </span>
                    )}

                    {/*<button
                      onClick={() => { if (!limiteAlcanzado) abrirModalVotar(p); }}
                      disabled={limiteAlcanzado}
                      className={`w-full rounded-xl py-3 flex gap-2 items-center justify-center transition font-semibold ${
                        limiteAlcanzado
                          ? "bg-gray-600 cursor-not-allowed opacity-60"
                          : votosDeEste > 0
                          ? "bg-emerald-600 hover:bg-emerald-700 cursor-pointer"
                          : "bg-[#8A6A2F] hover:bg-[#C99A3A] cursor-pointer"
                      }`}
                    >
                      {limiteAlcanzado ? (
                        <><FontAwesomeIcon icon={faBan} /> {t.limitReachedBtn}</>
                      ) : votosDeEste > 0 ? (
                        <><FontAwesomeIcon icon={faCheck} /> {t.vote} ({votosDeEste})</>
                      ) : (
                        <>{t.vote} <FontAwesomeIcon icon={faArrowRight} /></>
                      )}
                    </button> */}

                <button
  disabled
  className="w-full rounded-xl py-3 bg-gray-600 opacity-60 cursor-not-allowed font-semibold"
>
  {t.eliminated}
</button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ========================= */}
          {/*  ELIMINADOS */}
          {/* ========================= */}
          {eliminados.length > 0 && (
            <>
              <div className="mt-24 mb-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-red-500 uppercase tracking-wide">
                  {t.eliminatedSection}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center opacity-80">
                {eliminados.map((p) => {
                  const votosGlobales = voteCounts[p.id] || 0;
                  const porcentaje = totalGlobalVotes > 0
                    ? ((votosGlobales / totalGlobalVotes) * 100).toFixed(1)
                    : 0;
                  const nombreCandidato = language === "es" ? p.name_es : p.name_en;

                  return (
                    <div
                      key={p.id}
                      className="w-64 sm:w-72 md:w-80 aspect-[2/3] relative overflow-hidden rounded-2xl shadow-2xl grayscale"
                    >
                      <img
                        src={p.image ? IMAGE_BASE + encodeURIComponent(p.image) : ""}
                        alt={nombreCandidato}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/75" />

                      <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                        <h3 className="text-xl font-bold text-center mb-2">
                          {nombreCandidato}
                        </h3>

                        <div className="flex flex-col items-center mb-4">
                          <span className="text-sm font-semibold text-gray-400">
                            {porcentaje}%
                          </span>
                        </div>

                        <button
                          disabled
                          className="w-full rounded-xl py-3 bg-red-900 opacity-60 cursor-not-allowed font-semibold"
                        >
                          {t.eliminated}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* Mensaje informativo */}
          {totalVotosDia > 0 && (
            <div className="mt-8 text-center text-gray-300 bg-black/40 py-3 px-4 rounded-lg max-w-md mx-auto">
              {limiteAlcanzado
                ? t.infoAllUsed
                : t.infoPartial.replace("{count}", totalVotosDia)}
            </div>
          )}

        </div>
      </section>

      <VoteModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={confirmarAccion}
        participantName={language === "es" ? participanteSeleccionado?.name_es : participanteSeleccionado?.name_en || ""}
        isVoting={false}
      />

      <Footer />
    </>
  );
}
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faCheck } from "@fortawesome/free-solid-svg-icons";
//  Importamos los datos locales
import votacionesData from "../data/votaciones";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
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
    votesUsedLastDay: "Gracias por apoyar a sus favoritos y llenar esta edición de emoción. Las votaciones han finalizado oficialmente.",
    limitReached: "Límite alcanzado.",
    marquee: "VOTACIÓN CERRADA • ¡GRACIAS POR PARTICIPAR! •",
    vote: "VOTACIÓN FINALIZADA",
    limitReachedBtn: "LÍMITE ALCANZADO",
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
    // (Mantén las traducciones en inglés si las usas, o déjalas igual)
    loading: "Loading...",
    notFound: "Voting not found",
    home: "Home",
    votes: "Votes",
    finalPhase: "FINAL PHASE - TOP 5",
    votesUsedLastDay: "Thank you for all the support and excitement during these votings. Voting has officially closed.",
    limitReached: "Limit reached.",
    marquee: "VOTING CLOSED • THANK YOU FOR PARTICIPATING! •",
    vote: "VOTING CLOSED",
    limitReachedBtn: "LIMIT REACHED",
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

 

  useEffect(() => {
    // Cargar datos desde el archivo local
    const categoria = votacionesData.find(v => v.id === parseInt(id));
    if (categoria) {
      // Convertir "participants" a "candidates" para mantener compatibilidad con el JSX
      const candidates = categoria.participants.map(p => ({
        id: p.id,
        name_es: p.name_es,
        name_en: p.name_en,
        image: p.image,
        votes: p.votes || 0,
        // Para determinar finalistas, ordenamos por votos y los primeros 5 serán finalistas
        is_finalist: false // lo calcularemos luego
      }));
      // Ordenar por votos descendente
      candidates.sort((a, b) => b.votes - a.votes);
      // Los primeros 5 son finalistas
      candidates.forEach((c, idx) => {
        c.is_finalist = idx < 5;
      });
      setVotacion({
        ...categoria,
        candidates: candidates
      });
    }
    setCargando(false);
  }, [id]);

  if (cargando) return <div className="text-center p-10 text-white">{t.loading}</div>;
  if (!votacion) return <div className="text-center p-10 text-white">{t.notFound}</div>;

  const totalGlobalVotes = votacion.candidates.reduce((sum, p) => sum + p.votes, 0);

  const winner = votacion.candidates[0];
  const finalistas = votacion.candidates.filter(c => c.is_finalist);
  const eliminados = votacion.candidates.filter(c => !c.is_finalist);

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
          <div className="max-w-3xl mb-14">
            <h1 className="text-4xl md:text-6xl font-bold">{titulo}</h1>
             
          {/* <p className="mt-6 text-lg md:text-xl text-gray-200">{descripcion}</p> */}
          </div>
 {/* 🏆 GANADOR - IMAGEN ENORME */}
{votacion.winner && (
  <div className="w-full mb-12">
    <div className="relative w-full max-w-full mx-auto">
      <img
        src={votacion.winner}
        alt="Ganador"
        className="w-full rounded-2xl shadow-2xl object-contain"
        style={{ maxHeight: "150vh" }}
      />
    </div>
  </div>
)}
         

          {/* Contador de votos (mensaje de cierre) */}
          <div className="mb-6 flex items-center gap-3 flex-wrap">
            <div className="bg-black/40 rounded-xl px-5 py-3 flex items-center gap-3">
              <FontAwesomeIcon icon={faCheck} className="text-[#E3B24C]" />
              <span className="text-white font-medium">
                {t.votesUsedLastDay}
              </span>
            </div>
          </div>

          {/* Barra marquee (gris) */}
          <div className="relative w-screen left-1/2 -ml-[50vw] bg-gray-500 py-3 overflow-hidden my-6">
            <div className="max-w-screen-xl mx-auto px-6 md:px-20">
              <div className="marquee">
                <span className="text-white font-semibold text-lg md:text-xl whitespace-nowrap">
                  {t.marquee} {t.marquee} {t.marquee}
                </span>
              </div>
            </div>
          </div>

          {/* TOP 5 FINALISTAS */}
          <div className="mt-12 mb-8 text-center">
            <h2 className="text-4xl md:text-6xl font-extrabold text-[#E3B24C] tracking-wide uppercase drop-shadow-lg">
              {t.finalistsSection}
            </h2>
            <p className="text-gray-300 mt-3 text-lg">
              {t.finalPhase}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 justify-items-center">
            {finalistas.map((p, idx) => {
              const votosGlobales = p.votes;
              const porcentaje = totalGlobalVotes > 0
                ? ((votosGlobales / totalGlobalVotes) * 100).toFixed(1)
                : 0;
              const nombreCandidato = language === "es" ? p.name_es : p.name_en;

              return (
                <div
                  key={p.id}
                  className="w-40 sm:w-40 md:w-80 aspect-[2/3] relative group overflow-hidden rounded-2xl shadow-2xl border-2 border-[#E3B24C] hover:scale-105 transition-all duration-300"
                >
                  <img
                    src={p.image}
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

                    {/* Botón deshabilitado (ya no se vota) */}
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

          {/* ELIMINADOS */}
          {eliminados.length > 0 && (
            <>
              <div className="mt-24 mb-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-red-500 uppercase tracking-wide">
                  {t.eliminatedSection}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center opacity-80">
                {eliminados.map((p) => {
                  const votosGlobales = p.votes;
                  const porcentaje = totalGlobalVotes > 0
                    ? ((votosGlobales / totalGlobalVotes) * 100).toFixed(1)
                    : 0;
                  const nombreCandidato = language === "es" ? p.name_es : p.name_en;

                  return (
                    <div
                      key={p.id}
                      className="w-40 sm:w-40 md:w-44 aspect-[2/3] relative overflow-hidden rounded-2xl shadow-2xl grayscale"
                    >
                      <img
  src={p.image}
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
                          className="w-full rounded-xl py-3 bg-gray-600 opacity-60 cursor-not-allowed font-semibold"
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
        </div>
      </section>
      <Footer />
    </>
  );
}
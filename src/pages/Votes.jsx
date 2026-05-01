import { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { getCategoriesWithCandidates } from "../lib/api";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

// ✅ MAPA DE CARPETAS POR CATEGORÍA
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

function VoteCard({ vote }) {
  const { language } = useLanguage();

  // ✅ CARPETA DINÁMICA SEGÚN CATEGORÍA
  const folder = CATEGORY_FOLDERS[vote.id] || "bl-series";
  const IMAGE_BASE = `/images/votaciones/${folder}/`;

  const title = language === "es" ? vote.title_es : vote.title_en;
  const description = language === "es" ? vote.description_es : vote.description_en;

  return (
    <div
      className="rounded-xl shadow-md p-6 mb-6 transition hover:shadow-lg"
      style={{ background: "radial-gradient(circle at center, #8A6A2F, #0A0A0A 90%)" }}
    >
      <Link to={`/votar/${vote.id}`}>
        <h3 className="text-xl font-semibold mb-2 text-center md:text-left hover:text-gold transition-colors text-white">
          {title}
        </h3>
      </Link>

      {description && (
        <p className="text-gray-200 text-sm md:text-base mb-4 text-center md:text-left">
          {description}
        </p>
      )}

      <div className="flex flex-wrap justify-center gap-6">
        {(vote.candidates || []).map((participant, idx) => {
          const participantName =
            language === "es" ? participant.name_es : participant.name_en;

          return (
            <Link
              key={idx}
              to={`/votar/${vote.id}`}
              className="w-36 sm:w-40 md:w-44 lg:w-48 aspect-[2/3] relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow block"
            >
              <img
                // ✅ FIX PARA ESPACIOS EN NOMBRES DE IMÁGENES
                src={
                  participant.image
                    ? IMAGE_BASE + encodeURIComponent(participant.image)
                    : ""
                }
                alt={participantName}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/60 transition-colors" />

              <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
                <span className="text-sm md:text-base font-bold text-center drop-shadow-md">
                  {participantName}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function Votes({ initialScroll = false }) {
  const { language } = useLanguage();
  const t = translations[language].votes;

  const [votes, setVotes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const voteSectionRef = useRef(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getCategoriesWithCandidates();
        setVotes(data || []);
      } catch (e) {
        console.error("Error cargando votaciones:", e);
        setVotes([]);
      } finally {
        setCargando(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (initialScroll && voteSectionRef.current) {
      voteSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [initialScroll]);

  return (
    <div className="w-screen min-h-screen bg-dark flex flex-col">
      <div className="relative h-[70vh] min-h-[300px] w-full">
        <img
          src="https://picsum.photos/1920/1080?vote-thai"
          alt="Votaciones"
          className="absolute w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 flex flex-col justify-center items-start h-full px-6 md:px-20 text-white">
          <div className="flex items-center gap-2 text-sm text-gray-200 mb-4">
            <FontAwesomeIcon icon={faHouse} className="text-gold" />
            <Link to="/" className="hover:text-gold transition">Home</Link>
            <span>/</span>
            <span className="text-white font-medium">{t.breadcrumb}</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-uppercase-cinzel mb-4">
            {t.title}
          </h1>

          <p className="text-xl md:text-2xl text-gray-200">{t.subtitle}</p>
        </div>
      </div>

      <div ref={voteSectionRef} className="flex-1 px-4 md:px-10 lg:px-20 py-10">
        {cargando ? (
          <p className="text-gray-400 text-center">Cargando votaciones...</p>
        ) : votes.length > 0 ? (
          votes.map((vote) => <VoteCard key={vote.id} vote={vote} />)
        ) : (
          <p className="text-gray-400 text-center">{t.noVotes}</p>
        )}
      </div>
    </div>
  );
}
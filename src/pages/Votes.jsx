import { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { getCategoriesWithCandidates } from "../lib/api";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

// MAPA DE CARPETAS POR CATEGORÍA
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

//  Función para obtener la URL de la imagen
const getImageUrl = (categoryId, imageName) => {
  if (!imageName) return null;
//Con supabase
//   const folder = CATEGORY_FOLDERS[categoryId] || "bl-series";
//  return `/images/votaciones/${folder}/${encodeURIComponent(imageName)}`;
};

function VoteCard({ vote }) {
  const { language } = useLanguage();
  const participantes = vote?.candidates || [];
  const folder = CATEGORY_FOLDERS[vote?.id] || "bl-series";
  const IMAGE_BASE = `/images/votaciones/${folder}/`;

  const title = language === "es" ? vote?.title_es : vote?.title_en;
  const description = language === "es" ? vote?.description_es : vote?.description_en;

  return (
    <div
      className="rounded-xl shadow-md p-6 mb-6 transition hover:shadow-lg relative overflow-hidden"
      style={{ background: "radial-gradient(circle at center, #8A6A2F, #0A0A0A 90%)" }}
    >
      <div className="relative z-10">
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
          {participantes.map((participant, idx) => {
            const participantName =
              language === "es" ? participant.name_es : participant.name_en;

            return (
              <Link
                key={idx}
                to={`/votar/${vote.id}`}
                className="w-36 sm:w-40 md:w-44 lg:w-48 aspect-[2/3] relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow block"
              >
            {/* 
               <img
                  src={IMAGE_BASE + encodeURIComponent(participant.image)}
                  alt={participantName}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/400x600?text=No+Image";
                  }}
                />
                */}
              <img
  src={participant.image}
  alt={participantName}
  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
  onError={(e) => {
    e.target.style.display = 'none';
  }}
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
    </div>
  );
}

export default function Votes({ initialScroll = false }) {
  const { language } = useLanguage();
  const t = translations[language].votes;

  const [votes, setVotes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [imagenFondo, setImagenFondo] = useState("");
  const [todosLosCandidatos, setTodosLosCandidatos] = useState([]);
  const intervaloRef = useRef(null);
  const voteSectionRef = useRef(null);

  //  Cargar datos y extraer TODOS los candidatos de TODAS las categorías
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getCategoriesWithCandidates();
        setVotes(data || []);
        
        //  Extraer todos los candidatos de todas las categorías
        const allCandidates = [];
        (data || []).forEach(category => {
          (category.candidates || []).forEach(candidate => {
            allCandidates.push({
              id: candidate.id,
              name_es: candidate.name_es,
              name_en: candidate.name_en,
              image: candidate.image,
              category_id: category.id
            });
          });
        });
        
        setTodosLosCandidatos(allCandidates);
        
        //  Seleccionar una imagen aleatoria al inicio
        if (allCandidates.length > 0) {
          const randomIndex = Math.floor(Math.random() * allCandidates.length);
          const randomCandidate = allCandidates[randomIndex];
        // Con supabase
        //  setImagenFondo(getImageUrl(randomCandidate.category_id, randomCandidate.image));
        setImagenFondo(randomCandidate.image);

        }
        
      } catch (e) {
        console.error("Error cargando votaciones:", e);
        setVotes([]);
      } finally {
        setCargando(false);
      }
    };

    loadData();
  }, []);

  //  Cambiar imagen de fondo cada 5 segundos con candidatos ALEATORIOS
  useEffect(() => {
    if (todosLosCandidatos.length === 0) return;

    intervaloRef.current = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * todosLosCandidatos.length);
      const randomCandidate = todosLosCandidatos[randomIndex];
   //Supabase
   //    const nuevaImagen = getImageUrl(randomCandidate.category_id, randomCandidate.image);
    //  setImagenFondo(nuevaImagen);
    setImagenFondo(randomCandidate.image);
    }, 5000);

    return () => {
      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
      }
    };
  }, [todosLosCandidatos]);

  useEffect(() => {
    if (initialScroll && voteSectionRef.current) {
      voteSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [initialScroll]);

  return (
    <div className="w-screen min-h-screen bg-dark flex flex-col">
      {/* HERO CON IMAGEN DE FONDO QUE CAMBIA ALEATORIAMENTE */}
      <div className="relative h-[70vh] min-h-[300px] w-full overflow-hidden">
        {/* Imagen de fondo con transición suave */}
        <img
          src={imagenFondo || "https://picsum.photos/1920/1080?vote-thai"}
          alt="Votaciones fondo"
          className="absolute w-full h-full object-cover transition-opacity duration-1000"
          onError={(e) => {
            e.target.src = "https://picsum.photos/1920/1080?vote-thai";
          }}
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

      {/* LISTA DE VOTACIONES */}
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
import { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faVoteYea } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";
import { getCategoriesWithCandidates } from "../lib/api";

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

export default function ShowVote() {
  const { language } = useLanguage();
  const t = translations[language].showVote;

  const [votaciones, setVotaciones] = useState([]);
  const [indexActivo, setIndexActivo] = useState(0);
  const [participanteIndex, setParticipanteIndex] = useState(0);
  const [cargando, setCargando] = useState(true);
  const intervalRef = useRef(null);
  const isChangingRef = useRef(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getCategoriesWithCandidates();
        setVotaciones(data || []);
      } catch (error) {
        console.error("Error cargando votaciones:", error);
        setVotaciones([]);
      } finally {
        setCargando(false);
      }
    };
    loadData();
  }, []);

  const votacionActual = votaciones[indexActivo];
  const participantes = votacionActual?.candidates || [];

  // ✅ Función para obtener la ruta CORRECTA de la imagen
  const getImageUrl = (categoryId, imageName) => {
    if (!imageName) return "/images/default-bg.jpg";
    
    const folder = CATEGORY_FOLDERS[categoryId] || "bl-series";
    // Si ya tiene la ruta completa, la devuelve; si no, la construye
    if (imageName.startsWith("/images/")) return imageName;
    return `/images/votaciones/${folder}/${encodeURIComponent(imageName)}`;
  };

  const cambiarCategoria = (nuevoIndex) => {
    if (isChangingRef.current) return;
    if (nuevoIndex === indexActivo) return;
    
    isChangingRef.current = true;
    setIndexActivo(nuevoIndex);
    
    setTimeout(() => {
      isChangingRef.current = false;
    }, 300);
  };

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    if (participantes.length > 1) {
      intervalRef.current = setInterval(() => {
        setParticipanteIndex((prev) => (prev + 1) % participantes.length);
      }, 5000);
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [indexActivo, participantes.length]);

  useEffect(() => {
    setParticipanteIndex(0);
  }, [indexActivo]);

  if (cargando) {
    return (
      <section className="relative min-h-screen w-full overflow-hidden bg-black">
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-white text-xl">Cargando votaciones...</p>
        </div>
      </section>
    );
  }

  if (!votaciones.length) return null;

  const titulo = language === 'es' ? votacionActual.title_es : votacionActual.title_en;
  const descripcion = language === 'es' ? votacionActual.description_es : votacionActual.description_en;
  
  const participanteActual = participantes[participanteIndex];
  const imagenFondo = participanteActual 
    ? getImageUrl(votacionActual.id, participanteActual.image)
    : "/images/default-bg.jpg";

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <img
        src={imagenFondo}
        className="absolute top-0 left-0 w-full h-full object-cover transition duration-700 -z-10"
        alt="Participante"
        onError={(e) => {
          e.target.src = "/images/default-bg.jpg";
        }}
      />
      <div className="absolute inset-0 bg-black/60 -z-10" />

      <div className="relative z-10 flex flex-col justify-center min-h-screen px-4 md:px-20 py-20">
        <div className="w-full max-w-4xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold break-words leading-tight text-center md:text-left text-white">
            {titulo}
          </h1>
          <p className="mt-4 text-base md:text-lg text-gray-200 text-center md:text-left">
            {descripcion}
          </p>
        </div>

        <div className="mt-12 space-y-4 max-w-2xl mx-auto md:mx-0">
          {votaciones.map((item, i) => {
            const itemTitulo = language === 'es' ? item.title_es : item.title_en;
            return (
              <div
                key={item.id}
                onMouseEnter={() => cambiarCategoria(i)}
                className={`cursor-pointer text-base md:text-lg transition text-center md:text-left ${
                  i === indexActivo ? "text-[#E3B24C] font-semibold" : "text-white/70 hover:text-white/90"
                }`}
              >
                {itemTitulo}
              </div>
            );
          })}
        </div>

{/* <div className="mt-12 relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-[#E3B24C] py-4 md:py-5 overflow-hidden shadow-lg"> */}
        <div className="mt-12 relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-gray-500 py-4 md:py-5 overflow-hidden shadow-lg">
          <div className="max-w-screen-xl mx-auto px-4">
            <div className="marquee">
              {/*<span className="text-[#0A0A0A] font-black text-xl md:text-2xl uppercase tracking-wider inline-block whitespace-nowrap"> */}
              <span className="text-[#FFFFF] font-black text-xl md:text-2xl uppercase tracking-wider inline-block whitespace-nowrap">
                 {t.marquee}  {t.marquee}  {t.marquee}  {t.marquee}  {t.marquee}  {t.marquee}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            to="/votes"
            className="bg-[#C9A24A] hover:bg-[#b8933f] text-black font-semibold px-10 py-4 rounded-xl transition duration-300 shadow-lg"
          >
            {t.button}
          </Link>
        </div>
      </div>
    </section>
  );
}
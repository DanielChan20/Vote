import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faVoteYea } from "@fortawesome/free-solid-svg-icons";
import votacionesData from "../data/votaciones";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

export default function ShowVote() {
  const { language } = useLanguage();
  const t = translations[language].showVote;

  const [votaciones, setVotaciones] = useState(votacionesData);
  const [indexActivo, setIndexActivo] = useState(0);
  const [participanteIndex, setParticipanteIndex] = useState(0);

  const votacionActual = votaciones[indexActivo];
  const participantes = votacionActual?.participants || [];

  // Reiniciar el índice del participante cuando cambia la votación activa
  useEffect(() => {
    setParticipanteIndex(0);
  }, [indexActivo]);

  // Rotación automática de imágenes de participantes cada 5 segundos
  useEffect(() => {
    if (participantes.length === 0) return;
    const interval = setInterval(() => {
      setParticipanteIndex((prev) => (prev + 1) % participantes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [participantes.length, indexActivo]); // Reinicia el intervalo si cambia la votación

  if (!votaciones.length) return null;

  const titulo = language === 'es' ? votacionActual.title_es : votacionActual.title_en;
  const descripcion = language === 'es' ? votacionActual.description_es : votacionActual.description_en;
  const imagenFondo = participantes[participanteIndex]?.image || votacionActual.imagenFondo;

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Imagen de fondo: participante actual */}
      <img
        src={imagenFondo}
        className="absolute w-full h-full object-cover transition duration-1000"
        alt="Participante"
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-20 text-white">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold">{titulo}</h1>
          <p className="mt-6 text-lg md:text-xl text-gray-200">{descripcion}</p>
        </div>

        <div className="mt-16 space-y-7">
          {votaciones.map((item, i) => {
            const itemTitulo = language === 'es' ? item.title_es : item.title_en;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setIndexActivo(i)}
                className={`cursor-pointer text-lg md:text-xl transition ${
                  i === indexActivo ? "text-gold" : "text-white/70"
                }`}
              >
                {itemTitulo}
              </div>
            );
          })}
        </div>

        <div className="mt-20 relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-[#E3B24C] py-3 overflow-hidden my-6">
          <div className="max-w-screen-xl mx-auto px-6 md:px-20">
            <div className="marquee">
              <span className="text-[#0A0A0A] font-semibold text-lg md:text-xl">
                {t.marquee.repeat(8)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-center">
          <Link
            to="/votes"
            className="mt-8 bg-[#8A6A2F] hover:bg-[#C99A3A] rounded-xl px-8 py-3 flex gap-3 items-center mx-auto transition text-white font-medium no-underline"
          >
            <FontAwesomeIcon icon={faVoteYea} />
            {t.button}
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
      </div>
    </section>
  );
}
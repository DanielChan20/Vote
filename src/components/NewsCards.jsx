import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCalendarAlt } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import eventos from "../data/eventos";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

export default function NewsCards() {
  const { language } = useLanguage();
  const t = translations[language].newsCards;
  const featuredEvents = eventos.slice(0, 3);

  return (
    <section className="mt-12 px-4 md:px-10 pb-16 md:pb-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-semibold text-uppercase-cinzel text-white">
          {t.title}
        </h2>
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
          {t.text}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {featuredEvents.map((evento) => {
          const title = language === 'es' ? evento.title_es : evento.title_en;
          const description = language === 'es' ? evento.description_es : evento.description_en;

          return (
            <div
              key={evento.id}
              className="rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer"
              style={{
                background: "radial-gradient(circle at center, #8A6A2F, #0A0A0A 90%)",
              }}
            >
              <div className="flex flex-row h-full">
                <div className="w-1/3 aspect-square overflow-hidden">
                  <img
                    src={evento.image || "/images/limosina.jpg"}
                    alt={title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-2/3 p-4 flex flex-col justify-between text-white">
                  <div>
                    <h3 className="font-bold text-lg mb-1">{title}</h3>
                    <p className="text-sm text-gray-200 line-clamp-2">{description}</p>
                    <p className="text-gold text-sm mt-2 font-medium">{evento.date}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center mt-12">
        <Link
          to="/events"
          className="inline-flex items-center gap-3 bg-[#8A6A2F] hover:bg-[#C99A3A] text-white font-medium px-8 py-3 rounded-xl transition"
        >
          <FontAwesomeIcon icon={faCalendarAlt} />
          {t.button}
          <FontAwesomeIcon icon={faArrowRight} size="sm" />
        </Link>
      </div>
    </section>
  );
}
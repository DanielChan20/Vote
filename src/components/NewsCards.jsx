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
    <section className="mt-12 px-4 md:px-10 pb-16 md:pb-24 bg-gray-50">

      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
          {t.title}
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          {t.text}
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">

        {featuredEvents.map((evento) => {
          const title = language === 'es' ? evento.title_es : evento.title_en;
          const description = language === 'es' ? evento.description_es : evento.description_en;

          return (
            <div
              key={evento.id}
              className="rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer bg-white"
            >
              <div className="flex flex-row h-full">

                {/* Imagen */}
                <div className="w-1/3 aspect-square overflow-hidden">
                  <img
                    src={evento.image || "/images/limosina.jpg"}
                    alt={title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Contenido */}
                <div className="w-2/3 p-4 flex flex-col justify-between">

                  <div>
                    <h3 className="font-bold text-lg mb-1 text-gray-900">
                      {title}
                    </h3>

                    <p className="text-sm text-gray-600 line-clamp-2">
                      {description}
                    </p>

                    <p className="text-[#0E224A] text-sm mt-2 font-medium">
                      {evento.date}
                    </p>
                  </div>

                </div>

              </div>
            </div>
          );
        })}

      </div>

      {/* Botón */}
      <div className="text-center mt-12">
        <Link
          to="/events"
          className="inline-flex items-center gap-3 bg-[#0E224A] hover:bg-[#0b1a38] text-white font-medium px-8 py-3 rounded-xl transition"
        >
          <FontAwesomeIcon icon={faCalendarAlt} />
          {t.button}
          <FontAwesomeIcon icon={faArrowRight} size="sm" />
        </Link>
      </div>

    </section>
  );
}
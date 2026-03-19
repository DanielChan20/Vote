import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import eventos from "../data/eventos";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

function EventCard({ event }) {
  const { language } = useLanguage();
  const title = language === 'es' ? event.title_es : event.title_en;
  const description = language === 'es' ? event.description_es : event.description_en;

  const imagen = event.image || `https://source.unsplash.com/featured/400x300/?thailand,culture,${event.id}`;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer flex flex-col">
      
      <div className="w-full h-48 overflow-hidden">
        <img
          src={imagen}
          alt={`Evento Thai: ${title}`}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://picsum.photos/400/300?random=${event.id}`;
          }}
        />
      </div>

      <div className="p-5 flex flex-col">
        <h3 className="font-bold text-xl mb-2 text-gray-900">{title}</h3>
        <p className="text-[#0E224A] text-sm mb-2">{event.date}</p>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{description}</p>
      </div>
    </div>
  );
}

export default function Events() {
  const { language } = useLanguage();
  const t = translations[language].events;
  const nav = translations[language].navbar;

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [filteredEvents, setFilteredEvents] = useState([]);

  const monthName = currentMonth.toLocaleString(
    language === 'es' ? 'es-ES' : 'en-US',
    { month: "long", year: "numeric" }
  );

  const prevMonth = () =>
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));

  const nextMonth = () =>
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));

  useEffect(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth() + 1;

    const filtered = eventos.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.getFullYear() === year && eventDate.getMonth() + 1 === month;
    });

    setFilteredEvents(filtered);
  }, [currentMonth]);

  return (
    <div className="w-screen min-h-screen bg-gray-50 flex flex-col">

      <div className="flex-1 overflow-auto px-4 md:px-10 lg:px-16 py-8 md:py-12">

        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-6">
          <FontAwesomeIcon icon={faHouse} className="text-[#0E224A]" />
          <Link to="/" className="hover:text-[#0E224A] transition">
            {nav.home}
          </Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">
            {t.breadcrumb}
          </span>
        </div>

        {/* Intro */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
            {t.title}
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            {t.description}
          </p>
        </div>

        {/* Selector de mes */}
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          
          <button
            onClick={prevMonth}
            className="px-3 py-1 bg-[#0E224A] hover:bg-[#0b1a38] text-white rounded transition"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>

          <span className="font-semibold text-lg text-gray-800">
            {monthName}
          </span>

          <button
            onClick={nextMonth}
            className="px-3 py-1 bg-[#0E224A] hover:bg-[#0b1a38] text-white rounded transition"
          >
            <FontAwesomeIcon icon={faChevronRight} />
          </button>

        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredEvents.length > 0 ? (
            filteredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center">
              {t.no_events}
            </p>
          )}
        </div>

      </div>
    </div>
  );
}
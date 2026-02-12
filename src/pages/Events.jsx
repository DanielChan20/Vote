import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition cursor-pointer">
      <h3 className="font-semibold text-lg">{event.title}</h3>
      <p className="text-gray-500 text-sm mt-1">{event.date}</p>
      <p className="text-gray-700 mt-2 text-sm">{event.description}</p>
    </div>
  );
}

export default function Events() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [events, setEvents] = useState([]);

  const monthName = currentMonth.toLocaleString("default", { month: "long", year: "numeric" });

  const prevMonth = () => setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  const nextMonth = () => setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));

  useEffect(() => {
    const fetchEvents = async () => {
      const data = [
        { id: 1, title: "Concierto de Música", date: "2026-02-15", description: "Evento de música en Bangkok" },
        { id: 2, title: "Feria de Tecnología", date: "2026-02-20", description: "Exposición de gadgets y software" },
        { id: 3, title: "Festival Gastronómico", date: "2026-02-28", description: "Comida tailandesa y degustaciones" },
      ];
      setEvents(data);
    };
    fetchEvents();
  }, [currentMonth]);

  return (
    // 💥 Aquí: w-screen y h-screen para ocupar TODO
    <div className="w-screen h-screen bg-gray-50 flex flex-col">

      {/* Contenido */}
      <div className="flex-1 overflow-auto px-4 md:px-10 lg:px-16 py-8 md:py-12">

        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-6">
          <FontAwesomeIcon icon={faHouse} className="text-purple-500" />
          <Link to="/" className="hover:text-purple-500">Home</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">Events</span>
        </div>

        {/* Selector de mes */}
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <button
            onClick={prevMonth}
            className="px-3 py-1 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
          <span className="font-semibold text-lg">{monthName}</span>
          <button
            onClick={nextMonth}
            className="px-3 py-1 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
          >
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </div>

        {/* Grid de eventos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {events.length > 0 ? (
            events.map(event => <EventCard key={event.id} event={event} />)
          ) : (
            <p className="text-gray-500 col-span-full text-center">No hay eventos este mes.</p>
          )}
        </div>
      </div>
    </div>
  );
}

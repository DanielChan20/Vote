import { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import votacionesData from "../data/votaciones";


function VoteCard({ vote }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6 transition hover:shadow-lg">
      {/* Título enlace */}
      <Link to={`/votar/${vote.id}`}>
        <h3 className="text-xl font-semibold mb-2 text-center md:text-left hover:text-purple-600 transition-colors">
          {vote.title}
        </h3>
      </Link>
      {/* Descripción desde el JSON */}
      {vote.description && (
        <p className="text-gray-600 text-sm md:text-base mb-4 text-center md:text-left">
          {vote.description}
        </p>
      )}
      {/* Participantes */}
      <div className="flex flex-wrap justify-center gap-6">
        {vote.participants.map((participant, idx) => (
          <Link
            key={idx}
            to={`/votar/${vote.id}`}
            className="w-36 sm:w-40 md:w-44 lg:w-48 aspect-[2/3] relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow block"
          >
            <img
              src={participant.image}
              alt={participant.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/60 transition-colors" />
            <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
              <span className="text-sm md:text-base font-bold text-center drop-shadow-md">
                {participant.name}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Votes({ initialScroll = false }) {
  const [votes, setVotes] = useState([]);
  const voteSectionRef = useRef(null);

  useEffect(() => {
  setVotes(votacionesData);
}, []);

  useEffect(() => {
    if (initialScroll && voteSectionRef.current) {
      voteSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [initialScroll]);

  return (
    <div className="w-screen h-screen flex flex-col bg-gray-50 overflow-auto">
      {/* Imagen de portada */}
      <div className="relative h-[70vh] min-h-[300px] w-full">
        <img
          src="https://picsum.photos/1920/1080?vote"
          alt="Votaciones"
          className="absolute w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col justify-center items-start h-full px-6 md:px-20 text-white">
          <div className="flex items-center gap-2 text-sm text-gray-200 mb-4">
            <FontAwesomeIcon icon={faHouse} className="text-purple-300" />
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-medium">Votar</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4">Votaciones 2026</h1>
          <p className="text-xl md:text-2xl text-gray-200">Elige tu favorito y participa ahora</p>
        </div>
      </div>

      {/* Sección de votaciones */}
      <div ref={voteSectionRef} className="flex-1 px-4 md:px-10 lg:px-20 py-10">
        {votes.length > 0 ? (
          votes.map((vote) => (
            <VoteCard key={vote.id} vote={vote} />
          ))
        ) : (
          <p className="text-gray-500 text-center">No hay votaciones disponibles.</p>
        )}
      </div>
    </div>
  );
}
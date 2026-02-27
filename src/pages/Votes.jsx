import { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

function VoteCard({ vote, onVote }) {
  const [selectedParticipant, setSelectedParticipant] = useState(null);

  const handleVote = (participantIndex) => {
    if (selectedParticipant === participantIndex) {
      setSelectedParticipant(null);
      onVote(vote.id, null);
    } else if (selectedParticipant === null) {
      setSelectedParticipant(participantIndex);
      onVote(vote.id, participantIndex);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6 transition hover:shadow-lg">
      <h3 className="text-xl font-semibold mb-6 text-center md:text-left">{vote.title}</h3>
      {/* Contenedor flex con wrap y centrado */}
      <div className="flex flex-wrap justify-center gap-6">
        {vote.participants.map((participant, idx) => (
          <div
            key={idx}
            className="w-36 sm:w-40 md:w-44 lg:w-48 aspect-[2/3] relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            {/* Imagen de fondo */}
            <img
              src={participant.image}
              alt={participant.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            {/* Overlay sutil, se oscurece en hover */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/60 transition-colors" />

            {/* Contenido superpuesto */}
            <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
              <span className="text-sm md:text-base font-bold text-center mb-3 drop-shadow-md">
                {participant.name}
              </span>
              <button
                onClick={() => handleVote(idx)}
                disabled={selectedParticipant !== null && selectedParticipant !== idx}
                className={`w-full py-2 rounded-lg text-sm font-bold transition ${
                  selectedParticipant === idx
                    ? "bg-green-500 hover:bg-green-600 cursor-pointer"
                    : selectedParticipant !== null
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-purple-600 hover:bg-purple-700"
                }`}
              >
                {selectedParticipant === idx ? "VOTADO" : "VOTAR"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Votes({ initialScroll = false }) {
  const [votes, setVotes] = useState([]);
  const voteSectionRef = useRef(null);

  useEffect(() => {
    const data = [
      {
        id: 1,
        title: "Proyectos Destacados",
        participants: [
          { name: "LALISA MANOBAN", image: "https://media.vogue.mx/photos/643c105c4400c8de1a9a4627/2:3/w_2560%2Cc_limit/lisa-blackpink-coachella-2023.jpg" },
          { name: "Ten - WAYV", image: "https://i.pinimg.com/1200x/1c/7b/ee/1c7beee351d0626919bf7e657dd45407.jpg" }
        ]
      },
      {
        id: 2,
        title: "Invitados Especiales",
        participants: [
          { name: "Dahyun", image: "https://i.pinimg.com/736x/0e/56/99/0e569928874e18a2fe7594d0d04f8cef.jpg" },
          { name: "Tzuyu", image: "https://xkxqjlzvieat874751.gcdn.ntruss.com/2/2025/8052/2805202d810ac09b34933731825bfaf8a82e1c32d553c8a81acb4479b007a20b0_o_st.jpg" }
        ]
      },
      {
        id: 3,
        title: "Evento Favorito",
        participants: [
          { name: "Evento 1", image: "https://picsum.photos/400/400?random=5" },
          { name: "Evento 2", image: "https://picsum.photos/400/400?random=6" }
        ]
      }
    ];
    setVotes(data);
  }, []);

  useEffect(() => {
    if (initialScroll && voteSectionRef.current) {
      voteSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [initialScroll]);

  const handleVote = (id, participantIndex) => {
    console.log(`Votaste por el participante ${participantIndex} en votación ${id}`);
    // Conectar con backend 
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-gray-50 overflow-auto">
      {/* Imagen de portada - más grande */}
      <div className="relative h-[70vh] min-h-[300px] w-full">
        <img
          src="https://picsum.photos/1920/1080?vote"
          alt="Votaciones"
          className="absolute w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col justify-center items-start h-full px-6 md:px-20 text-white">
          {/* Breadcrumb: Home / Votar */}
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
            <VoteCard key={vote.id} vote={vote} onVote={handleVote} />
          ))
        ) : (
          <p className="text-gray-500 text-center">No hay votaciones disponibles.</p>
        )}
      </div>
    </div>
  );
}
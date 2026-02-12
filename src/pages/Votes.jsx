import { useState, useEffect, useRef } from "react";

// Card de votación
function VoteCard({ vote, onVote }) {
  const [voted, setVoted] = useState(false);

  const handleVote = (opcion) => {
    if (!voted) {
      setVoted(true);
      onVote(vote.id, opcion);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6 flex flex-col md:flex-row items-center justify-between transition hover:shadow-lg">
      
      <div className="text-lg md:text-xl font-semibold mb-4 md:mb-0">
        {vote.competitor1} <span className="text-gray-400">vs</span> {vote.competitor2}
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => handleVote("1")}
          className={`px-4 py-2 rounded-xl transition ${
            voted ? "bg-gray-300 cursor-not-allowed" : "bg-purple-500 hover:bg-purple-600 text-white"
          }`}
          disabled={voted}
        >
          Votar {vote.competitor1}
        </button>
        <button
          onClick={() => handleVote("2")}
          className={`px-4 py-2 rounded-xl transition ${
            voted ? "bg-gray-300 cursor-not-allowed" : "bg-purple-500 hover:bg-purple-600 text-white"
          }`}
          disabled={voted}
        >
          Votar {vote.competitor2}
        </button>
      </div>
    </div>
  );
}

export default function Votes({ initialScroll = false }) {
  const [votes, setVotes] = useState([]);
  const voteSectionRef = useRef(null);

  // Simulación de datos (después se reemplaza con backend)
  useEffect(() => {
    const data = [
      { id: 1, competitor1: "Proyecto A", competitor2: "Proyecto B" },
      { id: 2, competitor1: "Profesor X", competitor2: "Profesor Y" },
      { id: 3, competitor1: "Evento 1", competitor2: "Evento 2" },
    ];
    setVotes(data);
  }, []);

  // Scroll automático si viene de ShowVote
  useEffect(() => {
    if (initialScroll && voteSectionRef.current) {
      voteSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [initialScroll]);

  const handleVote = (id, option) => {
    console.log(`Votaste por ${option} en votación ${id}`);
    // Aquí conectas con backend para registrar el voto
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-gray-50 overflow-auto">

      {/* Imagen de portada */}
      <div className="relative h-96 w-full">
        <img
          src="https://picsum.photos/1920/1080?vote"
          alt="Votaciones"
          className="absolute w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col justify-center items-start h-full px-6 md:px-20 text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Votaciones 2026</h1>
          <p className="text-lg md:text-xl text-gray-200">Elige tu favorito y participa ahora</p>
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

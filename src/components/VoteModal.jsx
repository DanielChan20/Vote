import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes, faCheck } from "@fortawesome/free-solid-svg-icons";

export default function VoteModal({ isOpen, onClose, onConfirm, participantName, isVoting }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="rounded-2xl shadow-xl w-full max-w-md relative overflow-hidden"
        style={{
          background: "radial-gradient(circle at center, #8A6A2F, #0A0A0A 90%)",
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-300 hover:text-white transition"
        >
          <FontAwesomeIcon icon={faTimes} size="lg" />
        </button>

        <div className="p-6 md:p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            {isVoting ? "¿Quitar voto?" : "Confirmar voto"}
          </h3>
          
          <p className="text-gray-200 mb-6">
            {isVoting 
              ? `Has votado por ${participantName}. ¿Deseas quitar tu voto?`
              : `¿Estás seguro que deseas votar por ${participantName}?`
            }
          </p>

          <div className="flex gap-4 justify-center">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition"
            >
              Cancelar
            </button>
            <button
              onClick={onConfirm}
              className="px-6 py-2 bg-[#E3B24C] hover:bg-[#C99A3A] text-black font-medium rounded-lg transition flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faCheck} />
              {isVoting ? "Quitar voto" : "Confirmar voto"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
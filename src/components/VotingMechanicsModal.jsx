import React from "react";

export default function VotingMechanicsModal({ isOpen, onClose, language = "es" }) {
  if (!isOpen) return null;

  const content = {
    es: {
      title: "Mecánica de Votación",
      subtitle: "Lee las bases y el cronograma de la premiación.",
      rules: [
          "Se puede votar por varios nominados de una misma categoría, pero solo hasta tres veces al día.",
        "Se darán a conocer a los finalistas el 18 de mayo del 2026 en todas las redes sociales de Star Thai Studio.",
        "Las votaciones se realizarán en el portal oficial a partir del 30 de abril y cerrarán el día 17 de mayo del 2026 a las 11:59 pm.",
        "Dar clic en 'VOTAR' en tu nominado o nominados favoritos.",
        "¡Puedes compartir el link del portal para que más personas lo vean e inviten a votar por sus favoritos!",
      ],
      button: "¡Entendido!",
    },
    en: {
  title: "Voting Mechanics",
  subtitle: "Read the rules and schedule of the awards.",
  rules: [
      "You can vote for multiple nominees within the same category, but only up to three times per day.",
  "Finalists will be announced on May 18, 2026 across all Star Thai Studio social media.",
  "Voting will take place on the official portal starting April 30, 2026 and will close on May 17, 2026 at 11:59 PM.",
"Click on 'VOTE' for your favorite nominee or nominees.",
  "You can share the portal link so more people can see it and vote for their favorites!",
],
  button: "Got it!",
},
  };

  const t = content[language] || content.es;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-[#0E224A]">{t.title}</h2>
            <p className="text-sm text-gray-500 mt-1">{t.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 text-gray-400 hover:text-gray-700 transition mt-0.5"
            aria-label="Cerrar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable rules */}
        <ul className="overflow-y-auto px-6 py-4 flex flex-col gap-3">
          {t.rules.map((rule, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-700 leading-relaxed">
              <span className="text-[#C9A24A] mt-0.5 flex-shrink-0 text-base">✨</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>

        {/* Footer button */}
        <div className="px-6 pb-6 pt-3 border-t border-gray-100">
          <button
            onClick={onClose}
            className="w-full bg-[#C9A24A] hover:bg-[#b8933f] text-black font-semibold py-3 rounded-xl transition duration-300"
          >
            {t.button}
          </button>
        </div>
      </div>
    </div>
  );
}
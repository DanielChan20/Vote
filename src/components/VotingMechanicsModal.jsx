import React from "react";

export default function VotingMechanicsModal({ isOpen, onClose, language = "es" }) {
  if (!isOpen) return null;

  const content = {
    es: {
      title: "Mecánica de Votación",
      subtitle: "Lee las bases y el cronograma de la premiación.",
      rules: [
        "Se permiten 3 votos por usuario cada hora al día.",
        "La votación preliminar se llevará a cabo en el portal oficial del 08 al 27 de abril 2026.",
        "Se darán a conocer a los finalistas el 29 de abril en todas las redes sociales de Star Thai Studio.",
        "Las votaciones finales se realizarán en el portal oficial a partir del 29 de abril y cerrarán el día 16 de mayo de 2026 a las 11:59 pm.",
        "Se realizará un post por categoría mencionando a cada nominado en Instagram, TikTok y X (antes Twitter).",
        "Compartir los posts de los nominados en las redes sociales.",
        "Dar 'Me gusta' al post de tu nominado o nominados favoritos.",
        "Los usuarios podrán comentar en el post del nominado (solo se permite un comentario por perfil o cuenta) y se considerará el que tenga mayor interacción para una 'mención especial a sus fans'.",
        "Para ser válidos, los comentarios deben ser respetuosos y no contener lenguaje ofensivo o inapropiado.",
        "Los usuarios pueden compartir el link del portal para que más personas lo vean e inviten a votar por sus favoritos.",
        "Se puede votar por varios nominados de una misma categoría, pero solo una vez por cada nominado.",
      ],
      button: "¡Entendido!",
    },
    en: {
      title: "Voting Mechanics",
      subtitle: "Read the rules and schedule of the awards.",
      rules: [
        "3 votes per user are allowed every hour per day.",
        "The preliminary vote will take place on the official portal from April 8 to 27, 2026.",
        "Finalists will be announced on April 29 on all Star Thai Studio social media.",
        "Final voting will be held on the official portal from April 29 and will close on May 16, 2026 at 11:59 pm.",
        "A post per category will be published mentioning each nominee on Instagram, TikTok and X (formerly Twitter).",
        "Share nominee posts on social media.",
        "Like your favorite nominee's post.",
        "Users may comment on the nominee's post (only one comment per profile or account). The one with the most interaction will be considered for a 'special mention to their fans'.",
        "Comments must be respectful and must not contain offensive or inappropriate language.",
        "Users can share the portal link so more people can see it and vote for their favorites.",
        "You can vote for multiple nominees in the same category, but only once per nominee.",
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
import React from "react";

export default function TermsModal({ isOpen, onClose, onOpenMechanics, language = "es" }) {
  if (!isOpen) return null;

  const content = {
    es: {
      title: "Términos y Condiciones",
      subtitle: "Idol Star Thai Awards 2026",
      sections: [
        {
          title: "1. Objetivo",
          text: "El objetivo de Idol Star Thai Awards 2026 es reconocer y premiar a los mejores artistas tailandeses mediante una votación pública.",
        },
        {
          title: "2. Participación",
          text: "La participación es gratuita y abierta a todos los usuarios y fans que tengan una cuenta válida y deseen votar.",
        },
        {
          title: "3. Votación",
          text: "Se podrá votar a través del portal oficial:",
          link: { label: "www.starthaistudio.com/ISTA2026", url: "https://www.starthaistudio.com/ISTA2026" },
          mechanics: true,
        },
       
        {
          title: "4. Plazo de votación",
          text: "La votación estará abierta desde el 30 abril al 17 mayo a las 11:59pm (GMT+7)",
          mechanics: true,
        },
        {
          title: "5. Ganadores",
          text: "Los ganadores serán anunciados en nuestras redes sociales oficiales. Serán seleccionados según el número total de votos recibidos en cada categoría.",
        },
        {
          title: "6. Premios",
          text: "Los ganadores de Idol Star Thai Awards 2026 recibirán un galardón virtual y un reconocimiento digital en nuestras redes sociales.",
        },
        {
          title: "7. Responsabilidad",
          text: "Los organizadores de Idol Star Thai Awards 2026 no se responsabilizan por cualquier problema técnico o de conexión que pueda afectar la votación.",
        },
        {
          title: "8. Cambios en los términos y condiciones",
          text: "Los organizadores de Idol Star Thai Awards 2026 se reservan el derecho de modificar o actualizar estos términos y condiciones en cualquier momento sin previo aviso.",
        },
        {
          title: "9. Aceptación de los términos y condiciones",
          text: "Al participar en Idol Star Thai Awards 2026, los usuarios aceptan estos términos y condiciones en su totalidad.",
        },
      ],
      mechanicsLink: "Leer Mecánica de votación",
      button: "Aceptar",
    },
    en: {
      title: "Terms and Conditions",
      subtitle: "Idol Star Thai Awards 2026",
      sections: [
        {
          title: "1. Objective",
          text: "The objective of Idol Star Thai Awards 2026 is to recognize and reward the best Thai artists through a public vote.",
        },
        {
          title: "2. Participation",
          text: "Participation is free and open to all users and fans who have a valid account and wish to vote.",
        },
        {
          title: "3. Voting",
          text: "You can vote through the official portal:",
          link: { label: "www.starthaistudio.com/ISTA2026", url: "https://www.starthaistudio.com/ISTA2026" },
          mechanics: true,
        },
             {
          title: "4. Voting Period",
          text: "Voting will be open from April 30 to May 17 at 11:59 pm (GMT+7).",
          mechanics: true,
        },
        {
          title: "5. Winners",
          text: "Winners will be announced on our official social media. They will be selected based on the total number of votes received in each category.",
        },
        {
          title: "6. Prizes",
          text: "Winners of Idol Star Thai Awards 2026 will receive a virtual award and digital recognition on our social media.",
        },
        {
          title: "7. Liability",
          text: "The organizers of Idol Star Thai Awards 2026 are not responsible for any technical or connection issues that may affect the voting.",
        },
        {
          title: "8. Changes to Terms and Conditions",
          text: "The organizers of Idol Star Thai Awards 2026 reserve the right to modify or update these terms and conditions at any time without prior notice.",
        },
        {
          title: "9. Acceptance of Terms and Conditions",
          text: "By participating in Idol Star Thai Awards 2026, users accept these terms and conditions in their entirety.",
        },
      ],
      mechanicsLink: "Read Voting Mechanics",
      button: "Accept",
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

        {/* Scrollable content */}
        <div className="overflow-y-auto px-6 py-4 flex flex-col gap-5">
          {t.sections.map((section, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              {/* Section title */}
              <h3 className="text-sm font-semibold text-[#0E224A]">{section.title}</h3>

              {/* Optional subtitle */}
              {section.subtitle && (
                <p className="text-xs text-gray-400 italic">{section.subtitle}</p>
              )}

              {/* Main text */}
              {section.text && (
                <p className="text-sm text-gray-700 leading-relaxed">{section.text}</p>
              )}

              {/* Optional external link */}
              {section.link && (
                
                <a
                  href={section.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#C9A24A] underline underline-offset-2 hover:text-[#b8933f] transition w-fit"
                >
                  {section.link.label}
                </a>
              )}

              {/* Bullet list */}
              {section.bullets && (
                <ul className="flex flex-col gap-1.5 mt-0.5">
                  {section.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-700 leading-relaxed">
                      <span className="text-[#C9A24A] mt-0.5 flex-shrink-0">—</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Link to Voting Mechanics modal */}
              {section.mechanics && onOpenMechanics && (
                <button
                  onClick={() => { onClose(); onOpenMechanics(); }}
                  className="text-sm text-[#0E224A] underline underline-offset-2 hover:text-[#C9A24A] transition w-fit text-left mt-0.5"
                >
                  {t.mechanicsLink}
                </button>
              )}
            </div>
          ))}
        </div>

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
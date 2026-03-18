import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import translations from "../translations";

export default function WhatWeDo() {
  const { language } = useLanguage();
  const t = translations[language].whatWeDo;

  const sections = [
    {
      title: "Producción de eventos",
      text: [
        "Planificación integral de eventos empresariales, desde la conceptualización hasta la ejecución.",
        "Coordinamos proveedores, tiempos y logística para garantizar resultados impecables."
      ],
      images: [
        "https://picsum.photos/400/500?thai1",
        "https://picsum.photos/400/500?thai2",
        "https://picsum.photos/400/500?thai3"
      ]
    },
    {
      title: "Experiencias tecnológicas",
      text: [
        "Integramos tecnología audiovisual, escenarios digitales y experiencias inmersivas.",
        "Creamos soluciones innovadoras alineadas con los objetivos de cada marca."
      ],
      images: [
        "https://picsum.photos/400/500?thai4",
        "https://picsum.photos/400/500?thai5",
        "https://picsum.photos/400/500?thai6"
      ]
    },
    {
      title: "Exposiciones y ferias",
      text: [
        "Diseño y producción de stands, congresos y exposiciones internacionales.",
        "Optimizamos el espacio para maximizar visibilidad e interacción."
      ],
      images: [
        "https://picsum.photos/400/500?thai7",
        "https://picsum.photos/400/500?thai8",
        "https://picsum.photos/400/500?thai9"
      ]
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const active = sections[activeIndex] || sections[0];

  return (
    <section className="w-full min-h-screen bg-dark py-16 md:py-24">
      <div className="w-full px-4 md:px-10 lg:px-20">
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-300 mb-10">
          <FontAwesomeIcon icon={faHouse} className="text-gold" />
          <Link to="/" className="hover:text-gold transition">Home</Link>
          <span>/</span>
          <span className="text-white font-medium">{t.breadcrumb}</span>
        </div>

        <div
          className="rounded-2xl shadow-xl p-6 md:p-10"
          style={{
            background: "radial-gradient(circle at center, #8A6A2F, #0A0A0A 90%)",
          }}
        >
          <div className="flex flex-wrap gap-4 md:gap-6 mb-10 text-sm">
            {sections.map((item, i) => (
              <div
                key={i}
                onMouseEnter={() => setActiveIndex(i)}
                className={`cursor-pointer transition ${
                  i === activeIndex
                    ? "text-gold font-medium"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {item.title}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {active?.images?.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${active.title} ${i}`}
                  className="rounded-xl object-cover w-full h-48 md:h-52 lg:h-60"
                />
              ))}
            </div>

            <div>
              <h2 className="text-xl md:text-2xl font-semibold text-uppercase-cinzel text-white mb-6">
                {active?.title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 text-sm md:text-base text-gray-200">
                {active?.text?.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
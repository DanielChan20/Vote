import React from "react";
import { useLanguage } from "../contexts/LanguageContext";

export default function Partners() {
  const { language } = useLanguage();

  const content = {
    es: {
      title: "Nuestra comunidad y aliados",
    },
    en: {
      title: "Our Community & Partners",
    },
  };

  const t = content[language] || content.es;

  const partners = [
    {
      name: "TDay Magazine",
      logo: "/images/logo-tday-magazine.svg",
      url: "https://www.instagram.com/tdaymagazine/",
    },
    {
      name: "Red Global MX Tailandia",
      logo: "/images/logo-red-global-th.png",
      url: "https://www.instagram.com/redglobalmxth/",
    },
  ];

  return (
    <section className="mt-16 px-4 md:px-10 py-16 bg-white">
      
      {/* Título */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
          {t.title}
        </h2>
      </div>

      {/* Logos */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10">
        {partners.map((partner, index) => (
          <a
            key={index}
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition transform hover:scale-110"
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="h-20 md:h-24 object-contain grayscale hover:grayscale-0 transition duration-300"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
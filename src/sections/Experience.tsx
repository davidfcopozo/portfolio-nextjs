import Link from "next/link";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { motion } from "framer-motion";
import experiences from "@/data/experiences.json";

const highlights = {
  en: [
    ["Designed and developed client websites using WordPress, Elementor and custom HTML, PHP, Bootstrap, CSS and JavaScript."],
    [
      "Collaborated with developers, designers and project managers to ship two React Native mobile apps in a simulated product team.",
      "Built with React Native, Redux Toolkit, NativeWind, Node.js, Sequelize and Firebase; designed app flows in Miro and Figma.",
      "Set up the project architecture and starter code for the team.",
    ],
    [
      "Partnered with the client to select and customize a WordPress Elementor theme for his portfolio.",
      "Migrated and styled the site with custom CSS, focusing on smooth performance and a polished presentation.",
    ],
    [
      "Designed and built a conversion-focused website for a moving services company with Next.js, JavaScript, Framer Motion, Sass, Formik and Yup.",
      "Optimized page speed and SEO while keeping the client involved throughout delivery.",
    ],
  ],
  es: [
    ["Diseñé y desarrollé sitios para clientes con WordPress, Elementor y HTML, PHP, Bootstrap, CSS y JavaScript personalizados."],
    [
      "Colaboré con desarrolladores, diseñadores y project managers para crear dos aplicaciones móviles en React Native.",
      "Desarrollé funcionalidades con React Native, Redux Toolkit, NativeWind, Node.js, Sequelize y Firebase; diseñé flujos en Miro y Figma.",
      "Preparé la arquitectura y el código inicial del proyecto para el equipo.",
    ],
    [
      "Trabajé junto al cliente para elegir y personalizar un tema de WordPress y Elementor para su portfolio.",
      "Migré y adapté el sitio con CSS personalizado, cuidando el rendimiento y el acabado visual.",
    ],
    [
      "Diseñé y desarrollé una web para una empresa de mudanzas, orientada a conversiones, con Next.js, JavaScript, Framer Motion, Sass, Formik y Yup.",
      "Optimicé la velocidad y el SEO, manteniendo al cliente informado durante el desarrollo.",
    ],
  ],
};

const dates = [
  { en: "Mar 2025 – Apr 2025", es: "Mar 2025 – Abr 2025" },
  { en: "Jan 2023 – Apr 2023", es: "Ene 2023 – Abr 2023" },
  { en: "Apr 2023", es: "Abr 2023" },
  { en: "Feb 2023", es: "Feb 2023" },
];

const Experience = ({
  id,
  onVisible,
  language,
}: {
  id: string;
  onVisible: (id: string) => void;
  language: "en" | "es";
}) => {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const direction = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!direction) return;

    event.preventDefault();
    const nextIndex = (selected + direction + experiences.length) % experiences.length;
    setSelected(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <motion.section
      className="experience"
      id={id}
      onViewportEnter={() => onVisible(id)}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45 }}
    >
      <div className="section-heading">
        <h2>{language === "en" ? "Experience" : "Experiencia"}</h2>
        <p>
          {language === "en"
            ? "Places I have built web and mobile products."
            : "Equipos y clientes con los que he creado productos web y móviles."}
        </p>
      </div>

      <div className="experience-layout">
        <div className="experience-tabs" role="tablist" aria-label={language === "en" ? "Work experience" : "Experiencia laboral"}>
          {experiences.map((experience, index) => (
            <button
              aria-selected={selected === index}
              className={`experience-tab${selected === index ? " is-selected" : ""}`}
              id={`experience-tab-${index}`}
              key={experience.name.en}
              onClick={() => setSelected(index)}
              onKeyDown={handleTabKeyDown}
              ref={(element) => { tabRefs.current[index] = element; }}
              role="tab"
              tabIndex={selected === index ? 0 : -1}
              type="button"
            >
              {experience.name[language]}
            </button>
          ))}
        </div>

        <motion.article
          animate={{ opacity: 1, y: 0 }}
          aria-labelledby={`experience-tab-${selected}`}
          className="experience-panel"
          id={`experience-panel-${selected}`}
          key={selected}
          role="tabpanel"
          initial={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2 }}
        >
          <header className="experience-panel-heading">
            <h3>
              {experiences[selected].role[language]}
              <span>
                {" @ "}
                <Link href={experiences[selected].url} target="_blank" rel="noopener noreferrer">
                  {experiences[selected].name[language]}
                </Link>
              </span>
            </h3>
            <p>{dates[selected][language]}</p>
          </header>
          <ul>
            {highlights[language][selected].map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </motion.article>
      </div>
    </motion.section>
  );
};

export default Experience;

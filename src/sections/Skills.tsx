import { motion } from "framer-motion";

const skillGroups = [
  {
    title: { en: "Frontend & Mobile", es: "Frontend y móvil" },
    skills: [
      "React / Next.js",
      "React Native",
      "JavaScript",
      "Tailwind CSS",
      "Sass / CSS3",
      "Redux Toolkit",
      "React Query",
    ],
  },
  {
    title: { en: "Backend & Data", es: "Backend y datos" },
    skills: ["Node.js", "Express", "MongoDB", "Firebase", "HTML5 / Bootstrap"],
  },
];

const Skills = ({ language }: { language: "en" | "es" }) => (
  <section className="skills" id="skills">
    <div className="section-heading">
      <h2>{language === "en" ? "Skills & Stack" : "Tecnologías"}</h2>
      <p>
        {language === "en"
          ? "Core technologies I ship with and what I am exploring next."
          : "Tecnologías con las que trabajo y las que estoy explorando."}
      </p>
    </div>

    <div className="skills-grid">
      {skillGroups.map((group, index) => (
        <motion.article
          className="skills-card"
          key={group.title.en}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.08 }}
        >
          <h3>{group.title[language]}</h3>
          <ul className="skill-chips">
            {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </motion.article>
      ))}

      <article className="skills-card skills-card-learning">
        <div>
          <h3>{language === "en" ? "Currently Learning" : "Aprendiendo ahora"}</h3>
          <p>
            {language === "en"
              ? "Expanding backend depth in relational databases and server-side web tooling."
              : "Profundizando en bases de datos relacionales y herramientas de desarrollo backend."}
          </p>
        </div>
        <ul className="skill-chips skill-chips-learning">
          <li>SQL</li>
          <li>PHP</li>
        </ul>
      </article>
    </div>
  </section>
);

export default Skills;

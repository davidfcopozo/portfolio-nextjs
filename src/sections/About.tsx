import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const copy = {
  en: {
    title: "About Me",
    paragraphs: [
      "My name is David, and I am a Fullstack Developer with a passion for learning and building things that live on the internet.",
      "I discovered my passion for web development when I had to fix my girlfriend's website menu bar because we didn't have the budget to hire a developer. That sent me down a rabbit hole of HTML and CSS—and I have been hooked on building for the web ever since.",
    ],
  },
  es: {
    title: "Sobre mí",
    paragraphs: [
      "Me llamo David y soy desarrollador fullstack. Me apasiona aprender y crear cosas que viven en internet.",
      "Descubrí mi pasión por el desarrollo web cuando tuve que arreglar el menú de la página de mi novia porque no teníamos presupuesto para contratar a alguien. Aquello me llevó a explorar HTML y CSS, y desde entonces me encanta crear para la web.",
    ],
  },
};

const About = ({
  id,
  onVisible,
  language,
}: {
  id: string;
  onVisible: (id: string) => void;
  language: "en" | "es";
}) => {
  const { ref } = useInView({
    threshold: 0.4,
    onChange: (inView) => inView && onVisible(id),
  });
  const content = copy[language];

  return (
    <motion.section
      ref={ref}
      className="about"
      id={id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
    >
      <h2>{content.title}</h2>
      <div className="about-copy">
        {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </motion.section>
  );
};

export default About;

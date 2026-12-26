import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import heroSectionData from "@/data/heroSectionData.json";
import { useInView } from "react-intersection-observer";

function Hero({ language }: { language: "en" | "es" }) {
  const { ref } = useInView({
    threshold: 0.5,
    onChange: (inView) => {
      if (inView) {
        document.querySelectorAll(".nav-items-list-item-link").forEach((link) =>
          link.classList.remove("active")
        );
      }
    },
  });

  const copy = {
    primary: language === "en" ? "View Projects" : "Ver proyectos",
    secondary: language === "en" ? "Get in Touch" : "Contactar",
    github: "GitHub",
    linkedin: "LinkedIn",
  };

  return (
    <section ref={ref} className="hero" id="hero">
      <motion.div
        className="hero-inner-container"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut", delay: 0.15 }}
      >
        <p className="hero-kicker">{heroSectionData.greeting[language]}</p>
        <h1 className="hero-title-large">{heroSectionData.name[language]}</h1>
        <h2 className="hero-title-sub">{heroSectionData.location[language]}</h2>
        <p className="hero-text">{heroSectionData.description[language]}</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" href="#projects">
            {copy.primary} <FiArrowDown aria-hidden="true" />
          </Link>
          <Link className="btn btn-outline" href="#contact">
            <FiMail aria-hidden="true" /> {copy.secondary}
          </Link>
        </div>
        <div className="hero-socials" aria-label="Social links">
          <Link href="https://github.com/davidfcopozo" target="_blank" rel="noreferrer">
            <FiGithub aria-hidden="true" /> {copy.github}
          </Link>
          <Link href="https://www.linkedin.com/in/davidfranciscopozo/" target="_blank" rel="noreferrer">
            <FiLinkedin aria-hidden="true" /> {copy.linkedin}
          </Link>
        </div>
      </motion.div>

      <motion.div
        className="hero-img-container"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
      >
        <div className="hero-photo-frame">
          <div className="hero-photo-inner">
            <Image
              src="/profile-pic.webp"
              alt="Picture of David Francisco"
              fill
              priority
              sizes="(max-width: 767px) 80px, (max-width: 1023px) 260px, 384px"
              style={{ objectFit: "contain", objectPosition: "center center" }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;

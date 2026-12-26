import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiExternalLink, FiGithub } from "react-icons/fi";
import { motion } from "framer-motion";
import projects from "@/data/stitchProjectsData.json";

const featuredProjects = projects.filter((project) => project.featured);
const otherProjects = projects.filter((project) => !project.featured);

const Projects = ({ language }: { language: "en" | "es" }) => (
  <section className="projects" id="projects">
    <div className="section-heading">
      <h2>{language === "en" ? "Selected Projects" : "Proyectos destacados"}</h2>
      <p>
        {language === "en"
          ? "Fullstack web apps, mobile builds, and client websites."
          : "Aplicaciones web fullstack, proyectos móviles y sitios para clientes."}
      </p>
    </div>

    <div className="projects-featured-grid">
      {featuredProjects.map((project, index) => (
        <motion.article
          className={`project-card project-card-featured project-card-${index + 1}`}
          key={project.name.en}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: index * 0.08 }}
        >
          <div className="project-card-image">
            <Image
              src={project.image!}
              alt={`${project.name[language]} preview`}
              fill
              sizes="(max-width: 680px) 100vw, (max-width: 1023px) 50vw, 33vw"
            />
          </div>
          <div className="project-card-content">
            <div className="project-card-copy">
              <header className="project-card-heading">
                <h3>{project.name[language]}</h3>
                <span className="project-category">{project.category![language]}</span>
              </header>
              <p>{project.description[language]}</p>
            </div>
            <footer className="project-card-footer">
              <span className="project-technologies">{project.technologies}</span>
              <div className="project-links">
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name[language]} GitHub`}
                  >
                    <FiGithub aria-hidden="true" />
                  </Link>
                )}
                {project.website && (
                  <Link
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name[language]} live demo`}
                  >
                    <FiExternalLink aria-hidden="true" />
                  </Link>
                )}
              </div>
            </footer>
          </div>
        </motion.article>
      ))}
    </div>

    <div className="projects-other-grid">
      {otherProjects.map((project) => (
        <Link
          className="project-compact-card"
          href={project.website!}
          target="_blank"
          rel="noopener noreferrer"
          key={project.name.en}
        >
          <div className="project-card-copy">
            <header className="project-card-heading">
              <h3>{project.name[language]}</h3>
              <FiArrowUpRight aria-hidden="true" />
            </header>
            <p>{project.description[language]}</p>
          </div>
          <span className="project-technologies">{project.technologies}</span>
        </Link>
      ))}
    </div>
  </section>
);

export default Projects;

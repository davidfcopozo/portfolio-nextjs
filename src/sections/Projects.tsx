import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiExternalLink, FiGithub } from "react-icons/fi";
import { motion } from "framer-motion";
import projects from "@/data/projectsData.json";

const featuredProjects = projects.slice(0, 3);
const otherProjects = projects.slice(3);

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
          key={project.projectName.en}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: index * 0.08 }}
        >
          <div className="project-card-image">
            <Image
              src={project.image!}
              alt={`${project.projectName[language]} preview`}
              fill
              sizes="(max-width: 680px) 100vw, (max-width: 1023px) 50vw, 33vw"
            />
          </div>
          <div className="project-card-content">
            <div className="project-card-copy">
              <header className="project-card-heading">
                <h3>{project.projectName[language]}</h3>
                <span className="project-category">{project.projectTech[0]}</span>
              </header>
              <p>{project.projectDescription[language]}</p>
            </div>
            <footer className="project-card-footer">
              <span className="project-technologies">{project.projectTech.join(" · ")}</span>
              <div className="project-links">
                {project.projectExternalLinks.github && (
                  <Link
                    href={project.projectExternalLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.projectName[language]} GitHub`}
                  >
                    <FiGithub aria-hidden="true" />
                  </Link>
                )}
                {project.projectExternalLinks.externalLink && (
                  <Link
                    href={project.projectExternalLinks.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.projectName[language]} live demo`}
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
          href={project.projectExternalLinks.externalLink || project.projectExternalLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          key={project.projectName.en}
        >
          <div className="project-card-copy">
            <header className="project-card-heading">
              <h3>{project.projectName[language]}</h3>
              <FiArrowUpRight aria-hidden="true" />
            </header>
            <p>{project.projectDescription[language]}</p>
          </div>
          <span className="project-technologies">{project.projectTech.join(" · ")}</span>
        </Link>
      ))}
    </div>
  </section>
);

export default Projects;

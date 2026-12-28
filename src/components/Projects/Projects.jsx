
import { useState } from "react";
import "./Projects.css";

import f1hubImage from "../../images/f1hub.png";
import primeviewImage from "../../images/primeview.png";

const projects = [
  {
    id: "f1hub",
    number: "001",
    name: "F1HUB",
    category: "FULL STACK DEVELOPMENT",
    description:
      "Uma plataforma dedicada ao universo da Fórmula 1, desenvolvida para reunir informações e dados do automobilismo em uma experiência digital.",
    technologies: ["React", "Vite", "Java", "Spring Boot", "Jolpica API"],
    image: f1hubImage,
    imageAlt: "Interface do projeto F1Hub",
    status: "IN DEVELOPMENT",
    classification: "FULL STACK",
    accent: "#168cff",
    github: "https://github.com/Israel-cfilho/F1-Hub",
    demo: "https://f1-hub-lac.vercel.app/",
    features: [
      "Integração com a Jolpica API",
      "Consumo e apresentação de dados da Fórmula 1",
      "Interface desenvolvida em React",
      "Backend desenvolvido com Spring Boot",
    ],
  },
  {
    id: "primeview",
    number: "002",
    name: "PRIMEVIEW",
    category: "FRONT-END DEVELOPMENT",
    description:
      "Uma aplicação voltada ao universo cinematográfico, permitindo explorar filmes e consultar informações utilizando dados da API TMDB.",
    technologies: ["React", "JavaScript", "TMDB API"],
    image: primeviewImage,
    imageAlt: "Interface do projeto PrimeView",
    status: "PROJECT DEVELOPMENT",
    classification: "FRONT-END",
    accent: "#a77bff",
    github: "https://github.com/Israel-cfilho/PrimeView",
    demo: "https://primeflix-react.vercel.app/",
    features: [
      "Integração com a API TMDB",
      "Consulta de informações cinematográficas",
      "Interface desenvolvida em React",
      "Experiência de navegação voltada ao cinema",
    ],
  },
];

function ProjectCard({ project, onInspect }) {
  return (
    <article
      className="garage-card"
      style={{ "--project-accent": project.accent }}
    >
      <div className="garage-card-top">
        <span>ISRAEL RACING TECHNOLOGIES</span>
        <span>CAR {project.number}</span>
      </div>

      <div className="garage-image">
        <img src={project.image} alt={project.imageAlt} />

        <div className="garage-image-overlay"></div>

        <span className="garage-image-number">{project.number}</span>

        <span className="garage-image-label">PROJECT VEHICLE</span>
      </div>

      <div className="garage-card-content">
        <div className="garage-project-type">
          <span></span>
          {project.category}
        </div>

        <div className="garage-title-row">
          <h3>{project.name}</h3>
          <span className="garage-project-number">#{project.number}</span>
        </div>

        <p>{project.description}</p>

        <div className="garage-technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <div className="garage-card-bottom">
          <span className="garage-status">
            <span className="status-dot"></span>
            {project.status}
          </span>

          <div className="garage-actions">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="garage-link github-link"
            >
              GITHUB ↗
            </a>

            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="garage-link demo-link"
            >
              ACESSAR ↗
            </a>
          </div>
        </div>

        <button
          type="button"
          className="garage-inspect-button"
          onClick={() => onInspect(project)}
        >
          INSPECIONAR DETALHES <span>↗</span>
        </button>
      </div>
    </article>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="project-modal-backdrop" onClick={onClose}>
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        style={{ "--project-accent": project.accent }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="project-modal-header">
          <span>TECHNICAL INSPECTION // CAR {project.number}</span>

          <button
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Fechar painel"
          >
            ×
          </button>
        </div>

        <div className="project-modal-image">
          <img src={project.image} alt={project.imageAlt} />
        </div>

        <div className="project-modal-content">
          <span className="project-modal-kicker">
            {project.classification} // {project.category}
          </span>

          <h3 id="project-modal-title">{project.name}</h3>

          <p>{project.description}</p>

          <div className="project-modal-section">
            <span>TECHNICAL SPECIFICATIONS</span>

            <div className="project-modal-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>

          <div className="project-modal-section">
            <span>PROJECT FEATURES</span>

            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="project-modal-links">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="garage-link github-link"
            >
              VER NO GITHUB ↗
            </a>

            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="garage-link demo-link"
            >
              ACESSAR PROJETO ↗
            </a>
          </div>

          <div className="project-modal-footer">
            <span>
              <span className="status-dot"></span>
              {project.status}
            </span>

            <span>ISRAEL DEV // ENGINEERING</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="projects" id="projetos">
      <div className="projects-header">
        <span className="projects-section-code">03 // PROJECT GARAGE</span>

        <span className="projects-section-line"></span>

        <span className="projects-section-number">03</span>
      </div>

      <div className="projects-intro">
        <span className="projects-kicker">
          ISRAEL DEV // ENGINEERING DEPARTMENT
        </span>

        <h2>
          MINHA GARAGEM
          <br />
          <span>DE PROJETOS.</span>
        </h2>

        <p>
          Cada projeto representa uma nova experiência, desafios técnicos e
          evolução constante no desenvolvimento de soluções digitais.
        </p>
      </div>

      <div className="garage-heading">
        <div>
          <span>TEAM GARAGE // 2026</span>
          <h3>PROJECT LINEUP</h3>
        </div>

        <span className="garage-counter">02 VEHICLES REGISTERED</span>
      </div>

      <div className="garage-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onInspect={setSelectedProject}
          />
        ))}
      </div>

      <div className="garage-coming">
        <span className="coming-indicator"></span>

        <div>
          <strong>MAIS PROJETOS EM DESENVOLVIMENTO</strong>
          <p>NEW TECHNOLOGIES. NEW CHALLENGES. NEW BUILDS.</p>
        </div>

        <span className="coming-arrow">↗</span>
      </div>

      <div className="projects-footer">
        <span>ISRAEL DEV // PROJECT ARCHIVE</span>
        <span>DESIGNED TO BUILD // ENGINEERED TO EVOLVE</span>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

import { useState } from "react";
import "./Skills.css";

import tireSoft from "../../images/tire-soft.png";
import tireMedium from "../../images/tire-medium.png";
import tireHard from "../../images/tire-hard.png";
import tireIntermediate from "../../images/tire-intermediate.png";

const compounds = [
  {
    id: "soft",
    number: "01",
    compound: "SOFT",
    color: "#f04444",
    image: tireSoft,
    category: "FRONT-END",
    description: "Interfaces modernas e experiências digitais.",
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "Vite"],
    detail: "USER INTERFACE // EXPERIENCE",
  },
  {
    id: "medium",
    number: "02",
    compound: "MEDIUM",
    color: "#f5c542",
    image: tireMedium,
    category: "BACK-END",
    description: "Lógica, APIs e desenvolvimento de aplicações.",
    technologies: ["Java", "Spring Boot", "Node.js"],
    detail: "APPLICATION LOGIC // APIs",
  },
  {
    id: "hard",
    number: "03",
    compound: "HARD",
    color: "#f4f7fc",
    image: tireHard,
    category: "DATABASE",
    description: "Armazenamento e gerenciamento de informações.",
    technologies: ["MySQL", "PostgreSQL", "Firebase"],
    detail: "DATA STORAGE // MANAGEMENT",
  },
  {
    id: "intermediate",
    number: "04",
    compound: "INTERMEDIATE",
    color: "#168cff",
    image: tireIntermediate,
    category: "DEVELOPMENT TOOLS",
    description: "Ferramentas utilizadas no desenvolvimento.",
    technologies: ["Git", "GitHub", "Jira", "Trello", "IntelliJ", "VSCode"],
    detail: "WORKFLOW // ENGINEERING",
  },
];

function Tire({ compound, selected, onClick }) {
  return (
    <button
      type="button"
      className={`tire-option ${selected ? "selected" : ""}`}
      onClick={onClick}
      aria-pressed={selected}
      aria-label={`Selecionar ${compound.compound}: ${compound.category}`}
      style={{ "--compound-color": compound.color }}
    >
      <img
        key={`${compound.id}-${selected}`}
        src={compound.image}
        alt={`Pneu ${compound.compound}`}
        className={`tire-image ${selected ? "tire-active" : ""}`}
      />

      <span className="tire-compound">{compound.compound}</span>
      <span className="tire-category">{compound.category}</span>
      <span className="tire-number">{compound.number}</span>
    </button>
  );
}

export default function Skills() {
  const [active, setActive] = useState(0);
  const current = compounds[active];

  return (
    <section className="skills" id="skills">
      <div className="skills-header">
        <span className="section-code">02 // TECHNICAL TELEMETRY</span>
        <span className="section-line"></span>
        <span className="section-number">02</span>
      </div>

      <div className="skills-intro">
        <span className="skills-kicker">ENGINEERING DEPARTMENT // 2026</span>

        <h2>
          FERRAMENTAS QUE DÃO
          <br />
          <span>VIDA ÀS IDEIAS.</span>
        </h2>

        <p>
          Tecnologias que utilizo nos meus estudos e projetos, sempre buscando
          evoluir e ampliar meus conhecimentos.
        </p>
      </div>

      <div className="tyre-heading">
        <div>
          <span className="tyre-overline">RACE STRATEGY</span>
          <h3>TYRE COMPOUNDS</h3>
        </div>

        <span className="tyre-instruction">SELECT YOUR COMPOUND ↗</span>
      </div>

      <div className="tyre-selector">
        {compounds.map((compound, index) => (
          <Tire
            key={compound.id}
            compound={compound}
            selected={active === index}
            onClick={() => setActive(index)}
          />
        ))}
      </div>

      <div
        key={current.id}
        className="telemetry-panel"
        style={{ "--active-color": current.color }}
      >
        <div className="telemetry-top">
          <div>
            <span className="telemetry-label">SELECTED COMPOUND</span>
            <h3>{current.compound}</h3>
          </div>

          <span className="telemetry-status">SYSTEM ACTIVE</span>
        </div>

        <div className="telemetry-content">
          <div className="telemetry-category">
            <span>CATEGORY / {current.number}</span>
            <h4>{current.category}</h4>
            <p>{current.description}</p>
          </div>

          <div className="telemetry-technologies">
            <span>TECHNICAL EQUIPMENT</span>

            <div className="skill-tags">
              {current.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="telemetry-bottom">
          <span>{current.detail}</span>
          <span>ISRAEL DEV // TECH SYSTEMS</span>
        </div>
      </div>

      <div className="skills-tools">
        <span>ENGINEERING TOOLS</span>

        <div>
          {compounds[3].technologies.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
      </div>

      <div className="skills-footer">
        <span>TECHNICAL SYSTEMS // 2026</span>
        <span>ALWAYS EVOLVING // ALWAYS LEARNING</span>
      </div>
    </section>
  );
}

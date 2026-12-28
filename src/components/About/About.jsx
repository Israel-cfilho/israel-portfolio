
import driverCard from "../../images/israel-driver.png";
import "./About.css";

const technologies = [
  "React",
  "Java",
  "Spring Boot",
  "MySQL",
  "JavaScript",
  "Git",
  "GitHub",
];


export default function About() {
  return (
    <section className="about" id="sobre">
      <div className="about-container">

        {/* SECTION HEADER */}
        <div className="about-header">
          <span>02 // DRIVER PROFILE</span>
          <div className="about-header-line"></div>
          <span>ISRAEL DEV</span>
        </div>

        {/* INTRO */}
        <div className="about-intro">
          <span className="about-kicker">
            BEHIND THE CODE // BEYOND THE LIMITS
          </span>

          <h2>
            CONHEÇA O
            <br />
            <span>DESENVOLVEDOR.</span>
          </h2>

          <p>
            Tecnologia, criatividade e evolução constante.
            Conheça um pouco da minha trajetória no desenvolvimento
            de soluções digitais.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="about-main">

          {/* DRIVER CARD */}
          <div className="about-visual">
            <div className="about-visual-label">
              <span className="about-live-dot"></span>
              DRIVER PROFILE // 001
            </div>

            <div className="about-driver-card">
              <img
                src={driverCard}
                alt="Israel Lima - Full Stack Developer"
              />
            </div>

            <div className="about-image-footer">
              <span>ISRAEL LIMA</span>
              <span>FULL STACK DEVELOPER</span>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="about-content">

            <div className="about-content-heading">
              <span>01 // WHO AM I</span>
              <h3>
                MUITO PRAZER,
                <br />
                SOU ISRAEL LIMA.
              </h3>
            </div>

            <div className="about-description">
              <p>
                Sou formado em Ciência da Computação pela
                Universidade Estadual da Paraíba (UEPB) e tenho
                interesse em transformar ideias em soluções
                através da tecnologia.
              </p>

              <p>
                Minha trajetória no desenvolvimento começou pelo
                Front-end, explorando interfaces, layouts e
                experiências digitais. Com o tempo, meu interesse
                se expandiu para o Back-end, buscando compreender
                como as aplicações funcionam por trás das telas.
              </p>

              <p>
                Atualmente, venho aprofundando meus conhecimentos
                em Java, Spring Boot e MySQL, enquanto continuo
                evoluindo no ecossistema React. Meu objetivo é
                construir aplicações completas, funcionais e
                bem estruturadas.
              </p>
            </div>

            {/* TECHNOLOGIES */}
            <div className="about-tech-section">
              <span className="about-section-label">
                02 // TECHNOLOGY STACK
              </span>

              <div className="about-tech-list">
                {technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>


          </div>
        </div>

        {/* STATS */}
        <div className="about-stats">

          <div className="about-stat">
            <span className="about-stat-number">01</span>
            <div>
              <span className="about-stat-label">EDUCATION</span>
              <h4>CIÊNCIA DA COMPUTAÇÃO</h4>
              <p>UEPB // 2021 - 2026</p>
            </div>
          </div>

          <div className="about-stat">
            <span className="about-stat-number">02</span>
            <div>
              <span className="about-stat-label">DEVELOPMENT</span>
              <h4>FULL STACK</h4>
              <p>FRONT-END & BACK-END</p>
            </div>
          </div>

          <div className="about-stat">
            <span className="about-stat-number">03</span>
            <div>
              <span className="about-stat-label">MINDSET</span>
              <h4>EVOLUÇÃO CONSTANTE</h4>
              <p>ALWAYS LEARNING</p>
            </div>
          </div>

        </div>

        {/* FOOTER */}
        <div className="about-footer">
          <span>ALWAYS EVOLVING AND LEARNING.</span>
          <span>BUILDING THE FUTURE ↗</span>
        </div>

      </div>
    </section>
  );
}

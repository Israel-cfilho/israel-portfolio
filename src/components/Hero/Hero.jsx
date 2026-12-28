import { useEffect, useState } from "react";
import "./Hero.css";
import SpecularButton from "../SpecularButton";

export default function Hero() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className={`hero ${showContent ? "show-content" : ""}`}>
      <video
        className="hero-video desktop-video"
        autoPlay
        muted
        playsInline
        loop
      >
        <source src="/videos/portfolio-car.mp4" type="video/mp4" />
      </video>

      <video
        className="hero-video mobile-video"
        autoPlay
        muted
        playsInline
        loop
      >
        <source src="/videos/portfolio-mobile.mp4" type="video/mp4" />
      </video>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-name">
          <h1>
            ISRAEL <span>LIMA</span>
          </h1>
        </div>

        <div className="hero-line"></div>

        <h2 className="hero-subtitle">FULL STACK DEVELOPER</h2>

        <p className="hero-description">
          Transformando ideias em soluções digitais.
          <br />
          Desenvolvendo o futuro através da tecnologia.
        </p>

        <div className="hero-skills">
          <span>JAVA</span>
          <span>SPRING BOOT</span>
          <span>REACT</span>
          <span>MySQL</span>
        </div>

        <SpecularButton
          size="lg"
          radius={18}
          tint="#168CFF"
          tintOpacity={0.1}
          textColor="#FFFFFF"
          lineColor="#168CFF"
          baseColor="#071A30"
          intensity={1.2}
          idleIntensity={0.45}
          shineSize={10}
          shineFade={34}
          thickness={1.5}
          glow={1.5}
          followMouse
          proximity={250}
          onClick={() => {
            document.getElementById("projetos")?.scrollIntoView({
              behavior: "smooth",
            });
          }}
        >
          EXPLORAR PROJETOS ↗
        </SpecularButton>

        <div className="hero-socials">
          <a href="../../../public/Curriculo.pdf" download className="hero-social-button">
            <span>↓</span> CURRÍCULO
          </a>

          <a
            href="https://www.linkedin.com/in/israel-cfilho/"
            target="_blank"
            rel="noreferrer"
            className="hero-social-button"
          >
            LINKEDIN ↗
          </a>

          <a
            href="https://github.com/Israel-cfilho"
            target="_blank"
            rel="noreferrer"
            className="hero-social-button"
          >
            GITHUB ↗
          </a>
        </div>
      </div>

      <div className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-arrow">↓</span>
      </div>

      <div className="hero-corner">DEVELOPER MODE // 001</div>
    </main>
  );
}

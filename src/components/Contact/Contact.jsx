import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact section-reveal" id="contato">
      <div className="contact-header">
        <span className="section-code">04 // TEAM RADIO</span>
        <span className="section-line"></span>
        <span className="section-number">04</span>
      </div>

      <div className="contact-main">
        <span className="contact-kicker">OPEN FOR OPPORTUNITIES</span>

        <h2>
          VAMOS CONSTRUIR
          <br />
          <span>ALGO JUNTOS?</span>
        </h2>

        <p>
          Estou aberto a novas oportunidades e conexões. Se você tem um projeto,
          uma oportunidade profissional ou simplesmente quer conversar sobre
          tecnologia, será um prazer entrar em contato.
        </p>

        <div className="contact-callout">
          <span className="contact-status-dot"></span>
          <div>
            <strong>Tem uma oportunidade interessante?</strong>
            <small>
              Vamos conversar! Estou sempre disposto a aprender, colaborar e
              encarar novos desafios.
            </small>
          </div>
        </div>
      </div>

      <div className="contact-links">
        <a
          href="https://github.com/Israel-cfilho"
          target="_blank"
          rel="noreferrer"
          className="contact-link"
        >
          <span className="contact-link-number">01</span>
          <div>
            <small>GITHUB</small>
            <strong>Israel-cfilho</strong>
          </div>
          <span className="contact-arrow">↗</span>
        </a>

        <a
          href="SEU_LINKEDIN"
          target="_blank"
          rel="noreferrer"
          className="contact-link"
        >
          <span className="contact-link-number">02</span>
          <div>
            <small>LINKEDIN</small>
            <strong>Israel Lima</strong>
          </div>
          <span className="contact-arrow">↗</span>
        </a>

        <a href="mailto:SEU_EMAIL" className="contact-link">
          <span className="contact-link-number">03</span>
          <div>
            <small>E-MAIL</small>
            <strong>Entre em contato</strong>
          </div>
          <span className="contact-arrow">↗</span>
        </a>
      </div>

      <footer className="site-footer">
        <div className="footer-brand">
          ISRAEL<span>DEV</span>
          <small>BUILDING THE FUTURE</small>
        </div>

        <div className="footer-navigation">
          <span>NAVEGAÇÃO</span>
          <div>
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#tecnologias">Tecnologias</a>
            <a href="#projetos">Projetos</a>
            <a href="#contato">Contato</a>
          </div>
        </div>

        <div className="footer-copy">
          <span>© 2026 Israel Lima. Todos os direitos reservados.</span>
          <small>DESENVOLVIDO COM DEDICAÇÃO POR ISRAEL LIMA.</small>
        </div>
      </footer>
    </section>
  );
}

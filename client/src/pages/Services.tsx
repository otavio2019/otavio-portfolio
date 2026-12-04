import { ArrowLeft, ArrowUpRight } from "lucide-react";

const servicesUrl = "https://evoavanca-digital.evoavanca.workers.dev/";

export default function Services() {
  return (
    <div className="site-shell services-handoff-page">
      <a className="skip-link" href="#services-handoff-content">
        Pular para o conteúdo principal
      </a>

      <header className="site-header">
        <a href="/" className="brand" aria-label="Voltar ao portfólio">
          <img
            className="brand-logo"
            src="/images/logo_otavio_augusto_pixel_01.png"
            alt="Logo Otávio Augusto"
          />
          <span className="brand-name">Otávio Augusto</span>
        </a>
        <a href="/" className="button secondary services-handoff-home-link">
          <ArrowLeft size={15} aria-hidden="true" /> Voltar ao portfólio
        </a>
      </header>

      <main id="services-handoff-content" className="services-handoff section">
        <p className="eyebrow">
          <span className="dot" aria-hidden="true" /> EvoAvança Digital
        </p>
        <h1>Conheça meus serviços.</h1>
        <p className="services-handoff-copy">
          As informações sobre serviços e contratação estão no site da EvoAvança.
        </p>
        <a
          className="button primary"
          href={servicesUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Conheça meus serviços
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </main>
    </div>
  );
}

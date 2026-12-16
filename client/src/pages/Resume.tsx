import { useState } from "react";
import {
  ArrowLeft,
  Award,
  Download,
  Github,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const skills = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "Python Web",
  "Segurança IoT",
  "Manutenção de Sistemas",
  "Office avançado",
  "Adobe Photoshop",
  "Criação de artes",
  "Layouts e identidade visual",
  "Proatividade",
  "Trabalho em equipe",
  "Comunicação",
];

const experiences = [
  {
    title: "Desenvolvedor Web — CITI-DE",
    period: "4 meses · Atual",
    description:
      "Desenvolvimento e repaginação do portal institucional da Secretaria de Ciência, Tecnologia, Inovação e Desenvolvimento Econômico de Patos, com React, TypeScript, Next.js e Tailwind CSS: reorganização da hierarquia visual, estruturação do conteúdo e publicação do site.",
  },
  {
    title: "Estagiário de Recepção — Live Academia",
    period: "24 nov. 2025 – 2 out. 2026",
    description:
      "Atendimento direto ao público, suporte administrativo, resolução de dúvidas e encaminhamento de demandas diárias, aplicando comunicação, organização e trabalho em equipe.",
  },
  {
    title: "Cabo Reservista de 2ª Categoria — Exército Brasileiro",
    period: "Mar. 2023 – Nov. 2023",
    description:
      'Serviço militar obrigatório no Tiro de Guerra 07-002. Destaque em assiduidade, correção de atitudes e voluntarismo, com reconhecimento pelo Diploma "Ao Mérito" e como "Destaque do Mês de Novembro". Desenvolvimento de responsabilidade, disciplina e liderança.',
  },
];

const courses = [
  "Aplicações Web com Python (60h) — Senac Paraíba (2023)",
  "Segurança da Informação para Internet das Coisas / IoT (40h) — Senac Paraíba (2023)",
  "Sistemas Operacionais Cliente, Aplicativos de Escritório e Periféricos (72h) — Senac Paraíba (2023)",
  "Eventos acadêmicos — 2º, 3º e 4º ADS Experience e 4º ADS Connection, somando cerca de 148h (UNIFIP, 2023–2025)",
  "Operacional (Windows, Office, Internet) — Millenium Formação Profissional (2018)",
  "Gestão Empresarial — atendimento ao cliente, vendas, telemarketing e RH — Millenium (2018)",
  "Curso Básico de Brigada de Incêndio / NR 23 (6h) — Tiro de Guerra 07-002 (2023)",
];

const projects = [
  {
    title: "Otávio Portfolio",
    description:
      "Portfólio responsivo para apresentar projetos, serviços e evolução profissional.",
    link: "https://otavio-portfolio.pages.dev",
  },
  {
    title: "CITI-DE",
    description:
      "Repaginação de interface institucional, com foco na hierarquia visual e organização do conteúdo.",
    link: "https://citi-de.vercel.app/",
  },
  {
    title: "CidUp",
    description:
      "Contribuições em mapa público, notificações, localização e assistência por IA na denúncia, recuperação de acesso e gestão de ocorrências.",
    link: "https://cidup.vercel.app/login",
  },
  {
    title: "Gurps Ficha System",
    description: "Sistema de gerenciamento de fichas para GURPS 4ª Edição.",
    link: "https://github.com/otavio2019/Gurps-Ficha-System",
  },
];

// Diplomas e certificados com imagem. Para publicar um diploma, salve a
// imagem em client/public/images/diplomas/ com o mesmo nome do campo image.
// Enquanto o arquivo não existir, o cartão mostra um placeholder no lugar.
interface Diploma {
  title: string;
  institution: string;
  year: string;
  image: string;
}

const diplomas: Diploma[] = [
  {
    title: 'Diploma "Ao Mérito"',
    institution: "Exército Brasileiro · Tiro de Guerra 07-002",
    year: "2023",
    image: "/images/diplomas/ao-merito.jpg",
  },
  {
    title: "Formação de Cabo Reservista",
    institution: "Exército Brasileiro · Tiro de Guerra 07-002",
    year: "2023",
    image: "/images/diplomas/formacao-cabo.jpg",
  },
  {
    title: "4º ADS Experience — Comissão de Organização",
    institution: "UNIFIP · Curso de ADS · 20h",
    year: "2025",
    image: "/images/diplomas/unifip-ads-experience.jpg",
  },
  {
    title: "Aplicações Web com Python (60h)",
    institution: "Senac Paraíba",
    year: "2023",
    image: "/images/diplomas/senac-python.jpg",
  },
  {
    title: "Segurança da Informação para IoT (40h)",
    institution: "Senac Paraíba",
    year: "2023",
    image: "/images/diplomas/senac-iot.jpg",
  },
  {
    title: "Sistemas Operacionais e Aplicativos de Escritório (72h)",
    institution: "Senac Paraíba",
    year: "2023",
    image: "/images/diplomas/senac-sistemas.jpg",
  },
  {
    title: "Brigada de Incêndio / NR 23 (6h)",
    institution: "Tiro de Guerra 07-002",
    year: "2023",
    image: "/images/diplomas/brigada-incendio.jpg",
  },
  {
    title: "Operacional e Gestão Empresarial (160h)",
    institution: "Millenium Formação Profissional",
    year: "2018",
    image: "/images/diplomas/millenium.jpg",
  },
];

function DiplomaCard({ diploma }: { diploma: Diploma }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <figure className="diploma-card">
      {imageFailed ? (
        <div
          className="diploma-thumb diploma-thumb-empty"
          role="img"
          aria-label={`${diploma.title} — ${diploma.institution}`}
        >
          <Award size={30} aria-hidden="true" />
          <span>Certificado</span>
        </div>
      ) : (
        <a
          className="diploma-thumb-link"
          href={diploma.image}
          target="_blank"
          rel="noreferrer"
          aria-label={`Ampliar ${diploma.title}`}
        >
          <img
            className="diploma-thumb"
            src={diploma.image}
            alt={`Diploma: ${diploma.title} — ${diploma.institution}`}
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        </a>
      )}
      <figcaption>
        <h3>{diploma.title}</h3>
        <p>
          {diploma.institution} · {diploma.year}
        </p>
      </figcaption>
    </figure>
  );
}

export default function Resume() {
  function exportPdf() {
    window.print();
  }

  return (
    <div className="site-shell resume-page">
      <a className="skip-link" href="#resume-main-content">
        Pular para o conteúdo principal
      </a>
      <header className="site-header resume-toolbar no-print">
        <a href="/" className="brand" aria-label="Voltar ao portfólio">
          <img
            className="brand-logo"
            src="/images/logo_otavio_augusto_pixel_01.png"
            alt="Logo Otávio Augusto"
          />
          <span className="brand-name">Otávio Augusto</span>
        </a>
        <div className="resume-actions">
          <a href="/" className="button secondary">
            <ArrowLeft size={15} /> Portfólio
          </a>
          <button
            type="button"
            className="button primary"
            onClick={exportPdf}
          >
            <Download size={15} /> Exportar como PDF
          </button>
        </div>
      </header>

      <main id="resume-main-content" className="resume-document">
        <section className="resume-heading">
          <div className="resume-identity">
            <img
              className="resume-photo"
              src="/images/foto-otavio-curriculo.jpg"
              alt="Foto de Otávio Augusto Lima de Medeiros"
              width="1584"
              height="2816"
              loading="eager"
              decoding="async"
            />
            <div>
              <p className="eyebrow">
                <span className="dot" /> currículo profissional
              </p>
              <h1>
                Otávio Augusto
                <br />
                Lima de Medeiros
              </h1>
              <p className="resume-role">
                Desenvolvedor web · React, TypeScript e Next.js
              </p>
            </div>
          </div>
          <div className="resume-contact-list">
            <a href="tel:+5583999645357">
              <Phone size={15} /> (83) 99964-5357
            </a>
            <a href="mailto:otavioaugusto0172@gmail.com">
              <Mail size={15} /> otavioaugusto0172@gmail.com
            </a>
            <a
              href="https://github.com/otavio2019"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={15} /> github.com/otavio2019
            </a>
            <span>
              <MapPin size={15} /> Patos, Paraíba
            </span>
          </div>
        </section>

        <section className="resume-section resume-summary">
          <h2>Objetivo profissional</h2>
          <p>
            Atuar como desenvolvedor web, aplicando a formação em Análise e
            Desenvolvimento de Sistemas e a experiência em projetos reais — do portal
            institucional da CITI-DE a sistemas colaborativos como o CidUp.
            Busco evoluir continuamente em React, TypeScript e Next.js,
            contribuindo com código organizado, interfaces claras e atenção ao
            detalhe.
          </p>
        </section>

        <div className="resume-columns">
          <div>
            <section className="resume-section">
              <h2>Formação acadêmica</h2>
              <div className="resume-item">
                <div className="resume-item-heading">
                  <h3>Análise e Desenvolvimento de Sistemas</h3>
                  <span>Graduado</span>
                </div>
                <p>UNIFIP — Centro Universitário de Patos.</p>
              </div>
            </section>

            <section className="resume-section">
              <h2>Experiência profissional</h2>
              {experiences.map(experience => (
                <article key={experience.title} className="resume-item">
                  <div className="resume-item-heading">
                    <h3>{experience.title}</h3>
                    <span>{experience.period}</span>
                  </div>
                  <p>{experience.description}</p>
                </article>
              ))}
            </section>

            <section className="resume-section">
              <h2>Cursos e certificações</h2>
              <div className="resume-course-list">
                <h3>Tecnologia e programação</h3>
                <ul>
                  {courses.slice(0, 5).map(course => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
                <h3>Gestão e administrativo</h3>
                <ul>
                  {courses.slice(5).map(course => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="resume-section">
              <h2>Projetos selecionados</h2>
              <div className="resume-project-list">
                {projects.map(project => (
                  <article key={project.title} className="resume-item">
                    <div className="resume-item-heading">
                      <h3>{project.title}</h3>
                      <a href={project.link} target="_blank" rel="noreferrer">
                        Ver projeto
                      </a>
                    </div>
                    <p>{project.description}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <div>
            <section className="resume-section">
              <h2>Competências e habilidades</h2>
              <div className="resume-skills">
                {skills.map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </section>

            <section className="resume-section">
              <h2>Informações adicionais</h2>
              <p>
                Desenvolvedor web e designer gráfico, graduado em Análise e
                Desenvolvimento de Sistemas, com experiência em interfaces (React, TypeScript
                e Next.js), atendimento, organização administrativa e criação
                de artes e identidade visual.
              </p>
            </section>
          </div>
        </div>

        <section className="resume-section resume-diplomas">
          <h2>Diplomas e certificados</h2>
          <p className="resume-section-note">
            Registros dos certificados conquistados ao longo da formação. Clique
            em um cartão para ampliar a imagem.
          </p>
          <div className="diploma-grid">
            {diplomas.map(diploma => (
              <DiplomaCard key={diploma.title} diploma={diploma} />
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer no-print">
        <span>© 2026 Otávio Augusto</span>
        <a href="/">Voltar ao início</a>
      </footer>
    </div>
  );
}

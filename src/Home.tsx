import {Layout,Contact,Schema} from "@/components/Institutional";
import {office,portraitAlt,whatsappHref} from "@/legal-content";

type CardLink = { href: string; label: string; external?: boolean };
type QuestionCard = { kicker: string; question: string; summary: string; img: string; alt: string; links: CardLink[] };

const questionCards: QuestionCard[] = [
  {kicker:"01 · Imóveis e posse",question:"Meu imóvel não tem título. Por onde começo?",summary:"A escolha do caminho jurídico depende da origem da área, do histórico da posse e da documentação disponível.",img:"/assets/home-v2/card-fundiario.jpg",alt:"Documentação técnica e mapas para análise de regularização fundiária e imobiliária no Acre",links:[{href:"/regularizacao-fundiaria-acre/",label:"Regularização fundiária no Acre"},{href:"/reurb-rio-branco/",label:"REURB em Rio Branco"},{href:"/usucapiao-acre/",label:"Usucapião urbano e rural no Acre"}]},
  {kicker:"02 · INSS e BPC/LOAS",question:"Meu benefício foi negado ou suspenso. O que devo conferir?",summary:"Antes de definir o próximo passo, é essencial examinar o motivo da decisão do INSS, o CadÚnico e os laudos médicos.",img:"/assets/home-v2/card-inss.jpg",alt:"Documentos previdenciários e comunicações do INSS organizados para conferência",links:[{href:"https://bpc.marciofranca.adv.br/",label:"Central informativa de BPC/LOAS",external:true},{href:"https://bpc.marciofranca.adv.br/blog/bpc-documentos-necessarios",label:"Documentos para pedir o BPC/LOAS",external:true},{href:"/beneficio-por-incapacidade-inss/",label:"Benefício por incapacidade no INSS"}]},
  {kicker:"03 · Trabalho rural",question:"Trabalhei no campo. Como organizo meus documentos?",summary:"A análise previdenciária verifica a trajetória rural, a categoria de segurado e o conjunto de provas materiais.",img:"/assets/home-v2/card-rural.jpg",alt:"Ambiente rural no Acre representando a organização de documentos da atividade no campo",links:[{href:"/aposentadoria-rural-acre/",label:"Aposentadoria rural no Acre"},{href:"/advogado-previdenciario-rio-branco/",label:"Advogado previdenciário em Rio Branco"}]},
  {kicker:"04 · Patrimônio e sucessão",question:"Preciso fazer um inventário. O que reunir primeiro?",summary:"Certidões, documentos dos herdeiros e a situação registral dos bens orientam a escolha entre a via extrajudicial ou judicial.",img:"/assets/home-v2/card-inventario.jpg",alt:"Documentos patrimoniais e certidões reunidos para planejamento de inventário e partilha",links:[{href:"/inventario-rio-branco/",label:"Inventário e partilha em Rio Branco"}]}
];

export default function Home() {
  return (
    <Layout>
      <Schema/>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Márcio Jr. França · {office.oab}</p>
          <h1>Regularização de imóveis e orientação sobre benefícios do INSS no Acre</h1>
          <p className="lead">Atendimento em Rio Branco, mediante agendamento, e remoto quando cabível.</p>
          <div className="hero-actions">
            <a className="primary" href="#areas">Conheça as áreas ↓</a>
            <a className="primary whatsapp-link" href={whatsappHref()} target="_blank" rel="noreferrer" aria-label="Fale pelo WhatsApp oficial (abre em nova guia)">Fale pelo WhatsApp ↗</a>
          </div>
        </div>
        <figure className="hero-portrait">
          <img src="/assets/home-v2/retrato-abertura-colorido.webp" width="960" height="1200" alt={portraitAlt} fetchPriority="high"/>
          <figcaption><span>Precedentes · Processo · Prática Forense</span>{office.city}/{office.state} · Orientação jurídica com base documental.</figcaption>
        </figure>
      </section>
      <div className="proof">
        <span><b>Atuação desde 2010</b> · {office.oab}</span>
        <span>{office.address} · {office.city}/{office.state}</span>
        <a href="https://www.google.com/maps?cid=12255971392421672610" target="_blank" rel="noreferrer">Perfil e avaliações no <b>Google ↗</b></a>
      </div>
      <section className="section areas" id="areas">
        <div className="section-title"><p className="eyebrow">DÚVIDAS FREQUENTES E ÁREAS DE ATUAÇÃO</p><h2>Por qual situação você está buscando orientação?</h2></div>
        <div className="area-grid">
          {questionCards.map((card) => (
            <article className="area-card" key={card.kicker}>
              <img src={card.img} width="1200" height="675" alt={card.alt} loading="lazy"/>
              <div className="area-card-copy">
                <span className="card-kicker">{card.kicker}</span>
                <h3>{card.question}</h3>
                <p>{card.summary}</p>
                <ul className="card-links">
                  {card.links.map((link) => (
                    <li key={link.href}><a href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}>{link.label} ↗</a></li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="other">Também atuamos nas áreas Cível, Consumidor, Família, Criminal, Tributária e Ambiental. <a href="/contato/">Fale pelos canais oficiais ↗</a></p>
      </section>
      <section className="section process">
        <div><p className="eyebrow">ATENDIMENTO PASSO A PASSO</p><h2>Como funciona o primeiro atendimento</h2><p>Cada procedimento tem requisitos legais próprios. A orientação inicial organiza os fatos e os documentos disponíveis antes de qualquer medida.</p></div>
        <ol>
          <li><b>01 · Relato objetivo do caso</b><p>Apresentação clara da situação, das datas relevantes e da dúvida jurídica principal.</p></li>
          <li><b>02 · Conferência de documentos</b><p>Leitura organizada dos registros disponíveis, sob sigilo profissional e em conformidade com a LGPD.</p></li>
          <li><b>03 · Orientação clara do próximo passo</b><p>Explicação das alternativas cabíveis e dos documentos complementares necessários, sem promessa de resultado (Provimento CFOAB nº 205/2021).</p></li>
        </ol>
      </section>
      <section className="section about">
        <figure className="about-figure">
          <img src="/assets/home-v2/retrato-sobre-preto-e-branco.webp" width="960" height="1200" alt={portraitAlt} loading="lazy"/>
          <figcaption className="about-signature"><img src="/assets/brand/monograma.webp" width="38" height="38" alt="Monograma MF" loading="lazy"/><div><strong>Precedentes · Processo · Prática Forense</strong><span>{office.lawyer} · {office.oab}</span></div></figcaption>
        </figure>
        <div>
          <p className="eyebrow">SOBRE O ADVOGADO</p>
          <h2>{office.lawyer}</h2>
          <p className="oab">ADVOGADO · {office.oab} · ATUAÇÃO DESDE 2010</p>
          <p>Com base em Rio Branco e atuação no Acre desde 2010, o trabalho reúne análise técnica dos documentos, atenção às particularidades do caso e explicações em linguagem clara.</p>
          <p>O atendimento presencial é realizado mediante agendamento prévio, com possibilidade de atendimento remoto quando cabível.</p>
          <div className="about-actions">
            <a className="primary whatsapp-link" href={whatsappHref()} target="_blank" rel="noreferrer" aria-label="Fale pelo WhatsApp oficial (abre em nova guia)">Fale pelo WhatsApp ↗</a>
            <a className="text-link" href="/contato/">Canais oficiais e endereço ↗</a>
          </div>
        </div>
      </section>
      <Contact/>
    </Layout>
  );
              }

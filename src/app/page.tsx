import type { ReactNode } from "react";
import Image from "next/image";

/* ------------------------------------------------------------------ */
/*  Dados de contato — TODO: substituir pelos dados comerciais reais   */
/* ------------------------------------------------------------------ */
const WHATSAPP_NUMBER = "5516000000000"; // TODO: número real (DDI+DDD+numero)
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá! Gostaria de falar com um consultor da DMOM Máquinas."
)}`;
const PHONE_DISPLAY = "(16) 0000-0000"; // TODO: telefone comercial real
const EMAIL = "comercial@dmommaquinas.com.br"; // TODO: e-mail comercial real

/* ------------------------------------------------------------------ */
/*  Ícones (SVG inline, sem dependências)                              */
/* ------------------------------------------------------------------ */
type IconProps = { className?: string };

const IconArrow = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path
      d="M5 12h14m0 0-6-6m6 6-6 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconWhatsApp = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.82c2.16 0 4.18.84 5.71 2.37a8.04 8.04 0 0 1 2.37 5.72c0 4.46-3.63 8.08-8.09 8.08a8.1 8.1 0 0 1-4.12-1.13l-.29-.17-3.11.82.83-3.03-.19-.31a8.03 8.03 0 0 1-1.25-4.26c0-4.46 3.63-8.09 8.09-8.09Zm-4.62 4.4c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.5.57.18 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.19-.71-.64-1.19-1.42-1.33-1.66-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41-.14-.01-.3-.01-.46-.01Z" />
  </svg>
);

const IconFood = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path
      d="M6 2v7a3 3 0 0 0 3 3v10M6 2v6M9 2v6M18 2c-1.66 0-3 2.24-3 5s1.34 5 3 5v10"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconCosmetics = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path
      d="M9 2h6M10 2v3M14 2v3M8 7.5C8 6 9 5 10 5h4c1 0 2 1 2 2.5V20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V7.5ZM8 11h8"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconPharma = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path
      d="M10.5 3.5 3.5 10.5a4.95 4.95 0 0 0 7 7l7-7a4.95 4.95 0 0 0-7-7ZM7 7l7 7"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconChemical = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path
      d="M9 3h6M10 3v5.5L5.5 17a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 8.5V3M7.5 14h9"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconGear = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path
      d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path
      d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.82 1.17V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 7.5 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 3 15.5a1.65 1.65 0 0 0-1.5-1H1a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 2.6 7.5a1.65 1.65 0 0 0-.33-1.82l-.06-.06A2 2 0 1 1 5.04 2.79l.06.06A1.65 1.65 0 0 0 7 3.18h.09A1.65 1.65 0 0 0 8 1.6V1a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 20.82 8H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
      stroke="currentColor"
      strokeWidth="1.4"
    />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Dados                                                              */
/* ------------------------------------------------------------------ */
const segments = [
  {
    icon: IconFood,
    title: "Alimentos e Bebidas",
    text: "Linhas de envase higiênicas para líquidos, pastosos e granulados, atendendo às exigências sanitárias e ao alto volume de produção do setor.",
  },
  {
    icon: IconCosmetics,
    title: "Cosméticos",
    text: "Dosagem precisa de cremes, géis, loções e perfumaria, com troca rápida de formato e acabamento premium na embalagem.",
  },
  {
    icon: IconPharma,
    title: "Farmacêutica",
    text: "Equipamentos com construção em inox sanitário e controles rastreáveis, projetados para ambientes que exigem validação e limpeza rigorosa.",
  },
  {
    icon: IconChemical,
    title: "Química",
    text: "Soluções robustas para produtos agressivos, viscosos e corrosivos, com componentes resistentes e sistemas de segurança reforçados.",
  },
];

const equipment = [
  {
    title: "Termoformadoras",
    text: "Formam, preenchem e selam embalagens a partir de bobinas plásticas em um único ciclo automatizado, garantindo alta cadência, vedação confiável e mínimo desperdício de material.",
  },
  {
    title: "Envasadoras Lineares",
    text: "Arquitetura em linha ideal para produções de pequeno e médio porte. Flexíveis e de fácil operação, permitem troca ágil de produtos e formatos de embalagem.",
  },
  {
    title: "Envasadoras Rotativas",
    text: "Sistema de carrossel de alta produtividade para grandes volumes, com dosagem sincronizada e operação contínua para máxima eficiência da linha.",
  },
  {
    title: "Rotativas de Potes / Copos",
    text: "Dedicadas ao envase, dosagem e selagem de potes e copos, com controle preciso de volume — perfeitas para laticínios, sobremesas, molhos e cosméticos.",
  },
  {
    title: "Manuais / Semi-automáticas",
    text: "Equipamentos compactos e acessíveis para pequenos lotes, startups e laboratórios, unindo baixo investimento à confiabilidade da engenharia DMOM.",
  },
  {
    title: "Projetos Especiais",
    text: "Máquinas desenvolvidas sob medida para desafios específicos de produção, com engenharia dedicada da concepção à instalação e ao suporte pós-venda.",
  },
];

const clients = [
  "Piá",
  "Frimesa",
  "Nestlé",
  "Catupiry",
  "Danone",
  "Unilever",
  "Boticário",
  "Natura",
  "Polenghi",
  "Aurora",
  "Frutap",
  "Tampico",
];

const timeline = [
  {
    year: "1986",
    title: "Fundação",
    text: "Nasce a DMOM Máquinas, com foco em soluções mecânicas para o envase industrial e o compromisso com a robustez.",
  },
  {
    year: "Anos 2000",
    title: "Automação",
    text: "Incorporação de sistemas automatizados e controle eletrônico, elevando a precisão e a produtividade dos equipamentos.",
  },
  {
    year: "Anos 2010",
    title: "Expansão de linha",
    text: "Ampliação do portfólio com envasadoras rotativas e termoformadoras de alta cadência para atender novos segmentos.",
  },
  {
    year: "Hoje",
    title: "Engenharia de ponta",
    text: "Projetos especiais sob medida, tecnologia embarcada e suporte completo, consolidando a DMOM como referência em envase e termoformação.",
  },
];

/* ------------------------------------------------------------------ */
/*  Componentes de UI                                                  */
/* ------------------------------------------------------------------ */
function Logo({ className = "h-9" }: { className?: string }) {
  return (
    <span className="inline-flex rounded-md bg-white/95 p-2 shadow-sm shadow-black/20">
      <Image
        src="/logo.png"
        alt="DMOM Máquinas"
        width={196}
        height={100}
        priority
        className={`${className} w-auto object-contain`}
      />
    </span>
  );
}

function SectionTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Página                                                             */
/* ------------------------------------------------------------------ */
export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-steel-900 text-slate-100">
      {/* ============================= HEADER ============================= */}
      <header className="sticky top-0 z-50 border-b border-slate-line/60 bg-steel-950/80 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center" aria-label="DMOM Máquinas">
            <Logo className="h-9" />
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <a href="#segmentos" className="transition hover:text-accent">
              Segmentos
            </a>
            <a href="#equipamentos" className="transition hover:text-accent">
              Equipamentos
            </a>
            <a href="#sobre" className="transition hover:text-accent">
              A Empresa
            </a>
            <a href="/jornal" className="transition hover:text-accent">
              Jornal
            </a>
            <a href="#contato" className="transition hover:text-accent">
              Contato
            </a>
          </nav>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-steel-950 transition hover:bg-white sm:inline-flex"
          >
            Fale conosco
            <IconArrow className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* ============================== HERO ============================== */}
      <section className="relative overflow-hidden border-b border-slate-line/60 bg-steel-950">
        <div className="tech-grid absolute inset-0 opacity-70" aria-hidden />
        <div
          className="absolute -top-40 right-0 h-[36rem] w-[36rem] rounded-full bg-accent/20 blur-[140px]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32">
          <div className="max-w-3xl">
            <SectionTag>Desde 1986 · Engenharia de envase</SectionTag>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl">
              Soluções de envase e termoformação de{" "}
              <span className="text-accent">alta performance</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Projetamos e fabricamos termoformadoras e envasadoras industriais
              robustas, precisas e feitas para produzir em escala. Tecnologia de
              ponta a serviço da produtividade da sua indústria.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#equipamentos"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-steel-950 shadow-lg shadow-accent/20 transition hover:bg-white"
              >
                Ver Equipamentos
                <IconArrow className="h-5 w-5" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-whats px-8 py-4 text-base font-semibold text-white shadow-lg shadow-whats/20 transition hover:brightness-110"
              >
                <IconWhatsApp className="h-5 w-5" />
                Falar com Consultor
              </a>
            </div>
            <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-slate-line/60 pt-8">
              <div>
                <dt className="text-3xl font-bold text-white">+35</dt>
                <dd className="mt-1 text-sm text-slate-400">
                  anos de experiência
                </dd>
              </div>
              <div>
                <dt className="text-3xl font-bold text-white">6</dt>
                <dd className="mt-1 text-sm text-slate-400">
                  linhas de equipamentos
                </dd>
              </div>
              <div>
                <dt className="text-3xl font-bold text-white">4</dt>
                <dd className="mt-1 text-sm text-slate-400">
                  setores atendidos
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* =========================== SEGMENTOS =========================== */}
      <section id="segmentos" className="border-b border-slate-line/60 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <SectionTag>Segmentos de mercado</SectionTag>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Tecnologia para cada indústria
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Adaptamos nossa engenharia às exigências específicas de cada setor,
              da higiene sanitária à resistência química.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {segments.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group rounded-2xl border border-slate-line/70 bg-steel-800/60 p-7 transition hover:border-accent/50 hover:bg-steel-800"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-steel-950">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= EQUIPAMENTOS ========================= */}
      <section
        id="equipamentos"
        className="border-b border-slate-line/60 bg-steel-950 py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <SectionTag>Linha de equipamentos</SectionTag>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Máquinas projetadas para produzir
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Um portfólio completo, do envase manual às linhas rotativas
              automáticas de alta cadência.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {equipment.map(({ title, text }, i) => (
              <article
                key={title}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-line/70 bg-steel-800/50 transition hover:-translate-y-1 hover:border-accent/50 hover:bg-steel-800"
              >
                {/* Imagem — TODO: substituir pela foto real do equipamento */}
                <div className="relative aspect-[3/2] overflow-hidden bg-steel-950">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://placehold.co/600x400/1e293b/ffffff?text=Foto+da+Maquina"
                    alt={`Foto ilustrativa da linha de ${title}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-4 top-4 rounded-md bg-steel-950/70 px-2.5 py-1 font-mono text-xs text-accent backdrop-blur">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                    {text}
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition group-hover:gap-3"
                  >
                    Solicitar orçamento
                    <IconArrow className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== VÍDEOS ============================ */}
      <section id="videos" className="border-b border-slate-line/60 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <SectionTag>Máquinas em ação</SectionTag>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Nossas Máquinas em Ação
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Veja de perto a precisão, a cadência e a robustez dos equipamentos
              DMOM operando em linha de produção.
            </p>
          </div>
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <figure>
              <div className="aspect-video overflow-hidden rounded-2xl border border-slate-line/70 bg-steel-950 shadow-lg shadow-black/20">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/-n5Fgusqfe8"
                  title="Envasadora Rotativa em operação"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <figcaption className="mt-4 text-lg font-semibold text-white">
                Envasadora Rotativa em Ação
              </figcaption>
            </figure>
            <figure>
              <div className="aspect-video overflow-hidden rounded-2xl border border-slate-line/70 bg-steel-950 shadow-lg shadow-black/20">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/d9P1Zu1Q49Y"
                  title="Termoformadora de Alta Cadência em operação"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <figcaption className="mt-4 text-lg font-semibold text-white">
                Termoformadora de Alta Cadência
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ============================= CLIENTES ========================== */}
      <section
        id="clientes"
        className="border-b border-slate-line/60 bg-steel-950 py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <SectionTag>Clientes</SectionTag>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Nossa Rede de Confiança
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Grandes indústrias contam com a engenharia DMOM em suas linhas de
              produção.
            </p>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {clients.map((name) => (
              <div
                key={name}
                className="group flex items-center justify-center rounded-xl border border-slate-line/60 bg-steel-800/40 px-6 py-8 transition hover:border-accent/50 hover:bg-steel-800"
              >
                <span className="text-xl font-semibold tracking-tight text-slate-400 opacity-70 grayscale transition duration-300 group-hover:text-accent group-hover:opacity-100 group-hover:grayscale-0">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= SOBRE ============================= */}
      <section id="sobre" className="border-b border-slate-line/60 py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
          <div>
            <SectionTag>A empresa</SectionTag>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Quase quatro décadas movendo a indústria
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              Fundada em 1986 em Sales Oliveira/SP, a DMOM Máquinas cresceu ao
              lado da indústria brasileira, transformando conhecimento em
              engenharia mecânica de precisão. Cada equipamento reúne robustez,
              confiabilidade e a tecnologia necessária para acompanhar a evolução
              das linhas de produção.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              Da concepção do projeto ao suporte pós-venda, trabalhamos lado a
              lado com nossos clientes para entregar soluções que aumentam
              produtividade e reduzem custos operacionais.
            </p>
          </div>
          <ol className="relative space-y-8 border-l border-slate-line/70 pl-8">
            {timeline.map(({ year, title, text }) => (
              <li key={year} className="relative">
                <span className="absolute -left-[41px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-steel-900">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <span className="text-sm font-mono font-semibold uppercase tracking-widest text-accent">
                  {year}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================== CTA ============================== */}
      <section className="relative overflow-hidden bg-steel-950 py-20">
        <div
          className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            <IconGear className="h-7 w-7" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Vamos dimensionar a solução ideal para sua produção?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            Nossos consultores ajudam a definir o equipamento certo para o seu
            produto, volume e orçamento.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-whats px-8 py-4 text-base font-semibold text-white transition hover:brightness-110"
            >
              <IconWhatsApp className="h-5 w-5" />
              Falar com Consultor
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-line bg-steel-800 px-8 py-4 text-base font-semibold text-white transition hover:border-accent/60"
            >
              Enviar e-mail
            </a>
          </div>
        </div>
      </section>

      {/* ============================= FOOTER ============================ */}
      <footer id="contato" className="border-t border-slate-line/60 bg-steel-950">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo className="h-10" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Termoformadoras e envasadoras industriais de alta performance desde
              1986.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-200">
              Endereço
            </h3>
            <address className="mt-4 text-sm not-italic leading-relaxed text-slate-400">
              Sales Oliveira – SP
              <br />
              Brasil
            </address>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-200">
              Contato comercial
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>
                <a
                  href={`tel:+55${WHATSAPP_NUMBER.slice(2)}`}
                  className="transition hover:text-accent"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="transition hover:text-accent"
                >
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-whats transition hover:brightness-110"
                >
                  <IconWhatsApp className="h-4 w-4" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-200">
              Links rápidos
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>
                <a href="#segmentos" className="transition hover:text-accent">
                  Segmentos
                </a>
              </li>
              <li>
                <a href="#equipamentos" className="transition hover:text-accent">
                  Equipamentos
                </a>
              </li>
              <li>
                <a href="#sobre" className="transition hover:text-accent">
                  A Empresa
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-line/60">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-slate-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} DMOM Máquinas. Todos os direitos
              reservados.
            </p>
            <p>Sales Oliveira – SP · Brasil</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

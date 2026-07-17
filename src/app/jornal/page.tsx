import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Jornal DMOM | Notícias, Feiras e Inovação",
  description:
    "Fique por dentro das novidades da DMOM Máquinas: presença em feiras, lançamentos de equipamentos, inovações tecnológicas e parcerias com a indústria.",
};

/* ------------------------------------------------------------------ */
/*  Ícone                                                              */
/* ------------------------------------------------------------------ */
const IconArrow = ({ className }: { className?: string }) => (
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

/* ------------------------------------------------------------------ */
/*  Notícias — TODO: substituir imagens e conteúdo pelos reais         */
/* ------------------------------------------------------------------ */
const posts = [
  {
    category: "Feiras",
    title: "DMOM na Fispal Tecnologia 2026",
    date: "10 de junho de 2026",
    excerpt:
      "A DMOM Máquinas marca presença na maior feira de tecnologia para a indústria de alimentos e bebidas da América Latina, apresentando suas linhas de envase e termoformação de alta performance.",
    image:
      "https://placehold.co/600x400/1e293b/ffffff?text=Fispal+Tecnologia+2026",
  },
  {
    category: "Inovação",
    title: "Nova Envasadora Rotativa em Produção",
    date: "22 de abril de 2026",
    excerpt:
      "Fruto de investimento contínuo em engenharia, nossa nova envasadora rotativa amplia a cadência de produção com dosagem sincronizada e troca rápida de formatos.",
    image:
      "https://placehold.co/600x400/1e293b/ffffff?text=Envasadora+Rotativa",
  },
  {
    category: "Clientes",
    title: "Expansão da Parceria com a Indústria de Laticínios",
    date: "05 de março de 2026",
    excerpt:
      "Consolidamos novas parcerias no setor de laticínios com soluções de envase de potes e copos, reforçando o compromisso da DMOM com a produtividade dos nossos clientes.",
    image:
      "https://placehold.co/600x400/1e293b/ffffff?text=Parceria+Laticinios",
  },
];

const categoryStyles: Record<string, string> = {
  Feiras: "border-accent/40 bg-accent/10 text-accent",
  Inovação: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  Clientes: "border-amber-400/40 bg-amber-400/10 text-amber-300",
};

export default function Jornal() {
  return (
    <div className="flex flex-1 flex-col bg-steel-900 text-slate-100">
      {/* ============================= HEADER ============================= */}
      <header className="sticky top-0 z-50 border-b border-slate-line/60 bg-steel-950/80 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center" aria-label="DMOM Máquinas">
            <Logo className="h-9" />
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <a href="/#segmentos" className="transition hover:text-accent">
              Segmentos
            </a>
            <a href="/#equipamentos" className="transition hover:text-accent">
              Equipamentos
            </a>
            <a href="/#sobre" className="transition hover:text-accent">
              A Empresa
            </a>
            <a href="/jornal" className="text-accent">
              Jornal
            </a>
          </nav>
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-line bg-steel-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-accent/60"
          >
            Voltar ao site
          </a>
        </div>
      </header>

      {/* ============================== HERO ============================== */}
      <section className="relative overflow-hidden border-b border-slate-line/60 bg-steel-950">
        <div className="tech-grid absolute inset-0 opacity-70" aria-hidden />
        <div
          className="absolute -top-40 right-0 h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-[140px]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
            Jornal DMOM
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            Notícias, feiras e inovação da{" "}
            <span className="text-accent">indústria de envase</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Acompanhe os bastidores da engenharia DMOM: lançamentos de
            equipamentos, presença em feiras do setor e parcerias que movem a
            indústria brasileira.
          </p>
        </div>
      </section>

      {/* ============================= POSTS ============================= */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-line/70 bg-steel-800/50 transition hover:-translate-y-1 hover:border-accent/50 hover:bg-steel-800"
              >
                {/* Imagem — TODO: substituir pela foto real da notícia */}
                <div className="relative aspect-[3/2] overflow-hidden bg-steel-950">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image}
                    alt={`Imagem da notícia: ${post.title}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span
                    className={`absolute left-4 top-4 rounded-md border px-2.5 py-1 text-xs font-semibold uppercase tracking-wide backdrop-blur ${
                      categoryStyles[post.category] ??
                      "border-slate-line bg-steel-950/70 text-slate-300"
                    }`}
                  >
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <time className="text-xs font-medium uppercase tracking-widest text-slate-500">
                    {post.date}
                  </time>
                  <h2 className="mt-3 text-xl font-semibold leading-snug text-white">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                    {post.excerpt}
                  </p>
                  <a
                    href="#"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition group-hover:gap-3"
                  >
                    Ler notícia
                    <IconArrow className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= FOOTER ============================ */}
      <footer className="border-t border-slate-line/60 bg-steel-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-10 sm:flex-row">
          <Logo className="h-9" />
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} DMOM Máquinas · Sales Oliveira – SP ·
            Brasil
          </p>
        </div>
      </footer>
    </div>
  );
}

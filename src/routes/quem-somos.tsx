import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Menu,
  X,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sun,
  Zap,
  Check,
  Target,
  Eye,
  Heart,
} from "lucide-react";
import { HiveLogo } from "@/components/HiveLogo";
import heroSolarFarm from "@/assets/hero-solar-farm.webp";
import usinaAerial from "@/assets/usina-aerial.webp";
import engineerUsina from "@/assets/engineer-usina.webp";

const WHATSAPP_PHONE = "5511956555051";
const WHATSAPP_BASE = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}`;
const DEFAULT_CTA = `${WHATSAPP_BASE}&text=${encodeURIComponent(
  "Quero falar com um consultor Hive Energy",
)}`;

export const Route = createFileRoute("/quem-somos")({
  head: () => ({
    meta: [
      { title: "Quem Somos - Hive Energy" },
      {
        name: "description",
        content:
          "Conheça a Hive Energy: empresa de geração de energia renovável, sustentável, acessível e confiável. Mais de 40 MW de capacidade em operação.",
      },
      { property: "og:title", content: "Quem Somos - Hive Energy" },
      {
        property: "og:description",
        content:
          "Conheça a Hive Energy: energia limpa, transparente e sem investimento. Mais de 40 MW em operação.",
      },
    ],
    links: [{ rel: "canonical", href: "/quem-somos" }],
  }),
  component: QuemSomosPage,
});

function useScrolled() {
  const [s, setS] = useState(false);
  useEffect(() => {
    const onScroll = () => setS(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return s;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function QuemSomosPage() {
  useReveal();
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* HEADER */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-petrol/85 backdrop-blur-md border-b border-white/10"
            : "bg-petrol/60 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8 md:py-4">
          <Link to="/" className="flex items-center" aria-label="Hive Energy">
            <HiveLogo variant="white" className="h-9 md:h-10 w-auto" />
          </Link>
          <nav className="hidden items-center gap-7 md:flex">
            <Link to="/" className="text-sm font-medium text-white/85 hover:text-white">Início</Link>
            <Link to="/quem-somos" className="text-sm font-medium text-white">Quem Somos</Link>
            <a
              href={DEFAULT_CTA}
              target="_blank"
              rel="noopener"
              className="btn-whatsapp inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              Falar com o Consultor <ArrowRight className="h-4 w-4" />
            </a>
          </nav>
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menu"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-petrol border-t border-white/10 px-5 py-4">
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-white/90 py-2 text-base font-medium" onClick={() => setMenuOpen(false)}>Início</Link>
              <Link to="/quem-somos" className="text-white py-2 text-base font-medium" onClick={() => setMenuOpen(false)}>Quem Somos</Link>
              <a
                href={DEFAULT_CTA}
                target="_blank"
                rel="noopener"
                className="btn-whatsapp mt-2 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
              >
                Falar com o Consultor <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-petrol pt-28 pb-16 md:pt-36 md:pb-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(180deg, color-mix(in oklab, var(--color-petrol) 92%, transparent) 0%, color-mix(in oklab, var(--color-petrol) 75%, transparent) 50%, color-mix(in oklab, var(--color-petrol) 95%, transparent) 100%), url(${heroSolarFarm})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="relative z-10 mx-auto max-w-5xl px-5 md:px-8 text-center">
            <span className="pill-purple inline-flex items-center gap-2 px-4 py-1.5 text-xs md:text-sm font-medium">
              <Sparkles className="h-3.5 w-3.5" />
              Quem Somos
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05] tracking-tight text-white text-balance">
              Energia limpa para um <span className="pill-yellow inline-block">futuro melhor</span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-base md:text-lg text-white/80">
              A Hive Energy é um braço da GVenergia, especializada em geração de energia renovável, com
              compromisso com a sustentabilidade e a transição energética do Brasil.
            </p>
          </div>
        </section>

        {/* MISSÃO / VISÃO / VALORES */}
        <section className="bg-offwhite py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: Target,
                  title: "Nossa Missão",
                  text: "Fornecer soluções fotovoltaicas acessíveis e de qualidade, permitindo a redução de custos, a sustentabilidade e a independência energética sem investimento inicial.",
                },
                {
                  icon: Eye,
                  title: "Nossa Visão",
                  text: "Sermos líderes no setor de energia limpa, capacitando clientes a adotarem a energia renovável como uma opção viável e acessível.",
                },
                {
                  icon: Heart,
                  title: "Nossos Valores",
                  text: "Sustentabilidade, inovação tecnológica, transparência e qualidade em cada projeto e em cada relação.",
                },
              ].map((b) => (
                <article
                  key={b.title}
                  className="reveal rounded-2xl bg-white p-7 shadow-sm border border-black/5"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary-deep">
                    <b.icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-ink">{b.title}</h2>
                  <p className="mt-3 text-ink-soft leading-relaxed">{b.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* NOSSA HISTÓRIA */}
        <section className="bg-white py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div className="reveal">
                <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-deep">
                  Nossa História
                </span>
                <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-ink text-balance">
                  Mais de <span className="text-primary-deep">40 MW</span> de energia limpa em operação
                </h2>
                <div className="mt-6 space-y-5 text-ink-soft md:text-lg leading-relaxed">
                  <p>
                    A Hive Energy, braço da GVenergia, é uma empresa com uma sólida presença no setor elétrico, sendo
                    especializada em projetos de geração de energia renovável. Nossa trajetória é
                    marcada por um compromisso inabalável com a sustentabilidade e a promoção de
                    fontes limpas de energia, desde a fase inicial de prospecção até a gestão
                    eficiente de ativos.
                  </p>
                  <p>
                    Ao longo de nossa jornada, consolidamos nossa reputação como líderes na vanguarda
                    da revolução energética, impulsionando a transição para um futuro mais
                    sustentável. Nosso portfólio diversificado engloba uma gama de tecnologias de
                    ponta, incluindo Centrais Geradoras Hidrelétricas, Usinas Fotovoltaicas e Usinas
                    de Biogás.
                  </p>
                </div>
              </div>
              <div className="reveal">
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={usinaAerial}
                    alt="Vista aérea de usina solar Hive Energy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2 md:items-center">
              <div className="reveal order-2 md:order-1">
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={engineerUsina}
                    alt="Equipe Hive Energy em operação"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="reveal order-1 md:order-2 space-y-5 text-ink-soft md:text-lg leading-relaxed">
                <p>
                  Atualmente, operamos com orgulho uma capacidade total de mais de{" "}
                  <strong className="text-ink">40 MW</strong>, contribuindo significativamente para a
                  matriz energética limpa do nosso país. Com nossa energia, você garante mais
                  economia e contribui para um futuro mais limpo e sustentável.{" "}
                  <span className="text-primary-deep font-semibold">
                    Deixe o sol, o vento e a água pagar a conta por você!
                  </span>
                </p>
                <p>
                  Além disso, nossa equipe dedicada e apaixonada continua a explorar oportunidades
                  inovadoras e a expandir nossas operações para promover a transformação positiva no
                  setor de energia.
                </p>
                <p className="text-ink font-semibold">
                  Na Hive Energy, acreditamos que a energia do futuro deve ser sustentável,
                  acessível e confiável. Estamos empenhados em fazer a diferença, fornecendo energia
                  limpa e renovável para um mundo melhor, hoje e para as gerações futuras. Junte-se
                  a nós nessa jornada de progresso ambiental e energético.
                </p>
              </div>
            </div>

            {/* Números */}
            <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { value: "+40 MW", label: "Capacidade em operação" },
                { value: "3", label: "Fontes renováveis" },
                { value: "100%", label: "Energia limpa" },
                { value: "0", label: "Investimento do cliente" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="reveal rounded-2xl bg-petrol text-white p-6 text-center"
                >
                  <div className="text-3xl md:text-4xl font-extrabold tracking-tight">
                    {s.value}
                  </div>
                  <div className="mt-1 text-sm text-white/75">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Fontes de energia */}
            <div className="mt-20">
              <div className="reveal mb-10 text-center">
                <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-deep">
                  Nosso portfólio
                </span>
                <h3 className="mt-4 text-2xl md:text-4xl font-bold tracking-tight text-ink">
                  Três fontes renováveis. Uma só missão.
                </h3>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  {
                    icon: Sun,
                    title: "Usinas Fotovoltaicas",
                    text: "Geração solar de larga escala, abastecendo residências, comércios e indústrias com energia limpa direto do sol.",
                  },
                  {
                    icon: Zap,
                    title: "Centrais Hidrelétricas (CGHs)",
                    text: "Aproveitamento responsável da força das águas, com baixo impacto ambiental e geração estável o ano todo.",
                  },
                  {
                    icon: Leaf,
                    title: "Usinas de Biogás",
                    text: "Transformação de resíduos orgânicos em energia, fechando o ciclo da economia circular e reduzindo emissões.",
                  },
                ].map((f) => (
                  <article
                    key={f.title}
                    className="reveal rounded-2xl bg-offwhite p-6 border border-black/5"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary-deep">
                      <f.icon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-4 text-lg font-bold text-ink">{f.title}</h4>
                    <p className="mt-2 text-ink-soft leading-relaxed">{f.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DIFERENCIAIS */}
        <section className="bg-offwhite py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="reveal mb-12 text-center">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-deep">
                Diferenciais
              </span>
              <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-ink text-balance">
                Por que escolher a Hive Energy?
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Sun, title: "Geramos a energia", text: "Geramos energia limpa por você, sem necessidade de investimento ou instalação." },
                { icon: Leaf, title: "100% limpa", text: "Energia de origem hidráulica (CGHs), fotovoltaica ou biogás. Sustentável de verdade." },
                { icon: ShieldCheck, title: "Transparência e respeito", text: "Você só paga pela energia que consumir. Sem letras miúdas, sem surpresas." },
                { icon: Zap, title: "Para todos os setores", text: "Soluções para residência, comércio ou indústria. Todos podem economizar." },
                { icon: Check, title: "Sem risco", text: "A distribuição continua sendo feita pela concessionária. Zero risco operacional." },
                { icon: Sparkles, title: "Sem investimento", text: "Sem instalação, sem obra, sem taxa de adesão. Basta assinar e economizar." },
              ].map((d) => (
                <article
                  key={d.title}
                  className="reveal rounded-2xl bg-white p-6 shadow-sm border border-black/5"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary-deep">
                    <d.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-ink">{d.title}</h3>
                  <p className="mt-2 text-ink-soft leading-relaxed">{d.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="bg-petrol py-20 md:py-28">
          <div className="mx-auto max-w-4xl px-5 md:px-8 text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-balance">
              Junte-se a essa <span className="pill-yellow inline-block">jornada</span>
            </h2>
            <p className="mt-5 text-white/80 md:text-lg max-w-2xl mx-auto">
              Fale com um consultor Hive Energy e descubra quanto você pode economizar com energia
              limpa todos os meses.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <a
                href={DEFAULT_CTA}
                target="_blank"
                rel="noopener"
                className="btn-whatsapp inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-semibold"
              >
                Falar com o Consultor <ArrowRight className="h-5 w-5" />
              </a>
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-semibold text-white border border-white/30 hover:bg-white/10"
              >
                <ArrowLeft className="h-5 w-5" /> Voltar para a Home
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-petrol text-white border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-12 grid gap-8 md:grid-cols-2">
          <div>
            <HiveLogo variant="white" className="h-9 w-auto" />
            <p className="mt-4 text-sm text-white/70 max-w-md">
              Energia limpa e mais barata todo mês - serviço de energia por assinatura regulamentado
              pela Lei 14.300/22.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/80">Navegação</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li><Link to="/" className="hover:text-white">Início</Link></li>
              <li><Link to="/quem-somos" className="hover:text-white">Quem Somos</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-5 md:px-8 py-5 text-xs text-white/55 text-center md:text-left">
            © 2026 Hive Energy. Todos os direitos reservados. Serviço regulamentado pela Lei 14.300/22.
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={DEFAULT_CTA}
        target="_blank"
        rel="noopener"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full btn-whatsapp shadow-2xl"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white" aria-hidden>
          <path d="M20.52 3.48A11.78 11.78 0 0 0 12.07 0C5.5 0 .2 5.3.2 11.86c0 2.1.55 4.14 1.6 5.94L0 24l6.36-1.67a11.79 11.79 0 0 0 5.71 1.46h.01c6.56 0 11.86-5.3 11.86-11.86 0-3.17-1.23-6.16-3.42-8.45ZM12.08 21.3h-.01a9.45 9.45 0 0 1-4.82-1.32l-.34-.2-3.77.99 1.01-3.67-.22-.38a9.45 9.45 0 0 1-1.45-5c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.42 9.42 0 0 1 2.77 6.7c0 5.22-4.25 9.47-9.35 9.47Zm5.45-7.1c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.95 1.16-.18.2-.35.22-.65.07a8.17 8.17 0 0 1-2.4-1.48 9.04 9.04 0 0 1-1.67-2.07c-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01a1.1 1.1 0 0 0-.79.37c-.27.3-1.03 1-1.03 2.44 0 1.44 1.06 2.83 1.2 3.03.15.2 2.07 3.17 5.02 4.45.7.3 1.25.48 1.68.62.7.22 1.34.19 1.85.12.56-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
        </svg>
      </a>
    </div>
  );
}

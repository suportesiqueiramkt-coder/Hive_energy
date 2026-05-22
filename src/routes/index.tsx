import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  Leaf,
  PiggyBank,
  Sparkles,
  ShieldCheck,
  Sun,
  Zap,
  ArrowRight,
  Menu,
  X,
  Play,
} from "lucide-react";
import { HiveLogo } from "@/components/HiveLogo";
import { Link } from "@tanstack/react-router";
import heroSolarFarm from "@/assets/hero-solar-farm.webp";
import solarCloseup from "@/assets/solar-closeup.webp";
import gridDistribution from "@/assets/grid-distribution.webp";
import homeLights from "@/assets/home-lights.webp";
import engineerUsina from "@/assets/engineer-usina.webp";
import usinaAerial from "@/assets/usina-aerial.webp";
import vslCover from "@/assets/vsl-cover.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hive Energy - Desconto na sua conta de energia" },
      {
        name: "description",
        content:
          "Pague mais barato na conta de luz com energia limpa, sem trocar de concessionária e sem investimento. Simule sua economia.",
      },
      { property: "og:title", content: "Hive Energy - Desconto na sua conta de energia" },
      {
        property: "og:description",
        content:
          "Pague mais barato na conta de luz com energia limpa, sem trocar de concessionária e sem investimento.",
      },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preload", as: "image", href: heroSolarFarm, fetchpriority: "high" },
      { rel: "preload", as: "image", href: vslCover, fetchpriority: "high" },
    ],
  }),
  component: LandingPage,
});

const WHATSAPP_PHONE = "5511956555051";
const WHATSAPP_BASE = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}`;
const DEFAULT_CTA = `${WHATSAPP_BASE}&text=${encodeURIComponent(
  "Quero meu desconto na conta de energia Hive Energy",
)}`;

const CONCESSIONARIAS = [
  { id: "cemig-mg", label: "CEMIG (MG)", desconto: 25 },
  { id: "energisa-mg", label: "Energisa (MG)", desconto: 20 },
  { id: "energisa-mt", label: "Energisa (MT)", desconto: 20 },
  { id: "equatorial-go", label: "Equatorial (GO)", desconto: 18 },
  { id: "neoenergia-ba", label: "Neoenergia (BA)", desconto: 15 },
  { id: "neoenergia-pe", label: "Neoenergia (PE)", desconto: 15 },
  { id: "cosern-rn", label: "Cosern (RN)", desconto: 13 },
  { id: "equatorial-ma", label: "Equatorial (MA)", desconto: 13 },
  { id: "light-rj", label: "Light (RJ)", desconto: 10 },
  { id: "cpfl-sp", label: "CPFL Paulista (SP)", desconto: 8 },
  { id: "enel-ce", label: "Enel (CE)", desconto: 8 },
  { id: "copel-pr", label: "COPEL (PR)", desconto: 8 },
  { id: "equatorial-pa", label: "Equatorial (PA)", desconto: 8 },
];

const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function pushDataLayer(event: string, location: string) {
  if (typeof window !== "undefined" && "dataLayer" in window) {
    (window as any).dataLayer.push({ event, location });
  }
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");

    // Reveal anything already in (or near) the viewport on first paint so the
    // page never appears blank on mobile if the observer is slow to fire.
    const vh = window.innerHeight || document.documentElement.clientHeight;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.95) el.classList.add("in");
    });

    if (typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));

    // Safety net: if anything is still hidden after 1.2s (e.g. IO never fired
    // on this browser), force-show it.
    const fallback = window.setTimeout(() => {
      document
        .querySelectorAll<HTMLElement>(".reveal:not(.in)")
        .forEach((el) => el.classList.add("in"));
    }, 1200);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);
}

function useScrolled() {
  const [s, setS] = useState(false);
  useEffect(() => {
    const onScroll = () => setS(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return s;
}

function LandingPage() {
  useReveal();
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "#como-funciona", label: "Como funciona" },
    { href: "#simulador", label: "Simulador" },
    { href: "#vantagens", label: "Vantagens" },
    { href: "#seguranca", label: "Segurança" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* HEADER */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-petrol/85 backdrop-blur-md border-b border-white/10"
            : "bg-transparent"
        }`}
        style={scrolled ? undefined : {}}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8 md:py-4">
          <a href="#top" className="flex items-center" aria-label="Hive Energy">
            <HiveLogo variant="white" className="h-9 md:h-10 w-auto" />
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-white/85 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
            <Link
              to="/quem-somos"
              className="text-sm font-medium text-white/85 hover:text-white transition-colors"
            >
              Quem Somos
            </Link>
            <a
              href={DEFAULT_CTA}
              target="_blank"
              rel="noopener"
              onClick={() => pushDataLayer("cta_click", "header_nav")}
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
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white/90 py-2 text-base font-medium"
                >
                  {l.label}
                </a>
              ))}
              <Link
                to="/quem-somos"
                onClick={() => setMenuOpen(false)}
                className="text-white/90 py-2 text-base font-medium"
              >
                Quem Somos
              </Link>
              <a
                href={DEFAULT_CTA}
                target="_blank"
                rel="noopener"
                onClick={() => pushDataLayer("cta_click", "header_mobile")}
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
      <section id="top" className="hero-bg relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="pv-grid" aria-hidden />
        {/* Solar farm photo as immersive background, masked into the petrol */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `linear-gradient(180deg, color-mix(in oklab, var(--color-petrol) 90%, transparent) 0%, color-mix(in oklab, var(--color-petrol) 70%, transparent) 45%, color-mix(in oklab, var(--color-petrol) 92%, transparent) 100%), url(${heroSolarFarm})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="reveal max-w-3xl">
            <span className="pill-purple inline-flex items-center gap-2 px-4 py-1.5 text-xs md:text-sm font-medium">
              <Sparkles className="h-3.5 w-3.5" />
              Energia limpa • Regulamentado pela Lei 14.300/22
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.02] tracking-tight text-white text-balance">
              Desconto de verdade na sua{" "}
              <span className="pill-yellow inline-block">conta de energia</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base md:text-xl text-white/80 text-pretty">
              Energia limpa e mais barata todo mês - sem trocar de concessionária, sem
              instalação e sem nenhum investimento.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={DEFAULT_CTA}
                target="_blank"
                rel="noopener"
                onClick={() => pushDataLayer("cta_click", "hero")}
                className="btn-whatsapp inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-semibold"
              >
                Falar com o Consultor <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#simulador"
                className="btn-yellow inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-semibold"
              >
                Simular economia
              </a>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
              {["Sem instalação", "Sem taxa", "Sem fidelidade"].map((t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4" style={{ color: "var(--color-yellow-energy)" }} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <a
          href="#simulador"
          aria-label="Rolar"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 animate-bounce"
        >
          <ChevronDown className="h-6 w-6" />
        </a>
      </section>

      {/* VSL - vídeo principal acima do simulador */}
      <section className="bg-petrol pt-10 md:pt-14 pb-10 md:pb-14">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="reveal text-center mb-6 md:mb-8">
            <span className="pill-purple inline-block px-4 py-1.5 text-xs font-medium">
              Assista antes de tudo
            </span>
            <h2 className="mt-4 text-2xl md:text-4xl font-bold tracking-tight text-white text-balance">
              Veja a nossa <span className="pill-yellow inline-block">usina solar</span> em operação
            </h2>
          </div>
          <div className="reveal">
            <VideoPlayer src="/videos/explainer.mp4" label="Veja como funciona em 1 minuto" poster={vslCover} />
          </div>
        </div>
      </section>

      <Simulador />

      {/* Vídeo explicativo logo abaixo do simulador */}
      <section className="bg-offwhite pb-20 md:pb-28 -mt-8 md:-mt-12">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <div className="reveal">
            <VideoPlayer src="/videos/usina.mp4" label="Como funciona o processo..." poster={usinaAerial} />
          </div>
        </div>
      </section>

      <Mudanca />

      <PainelShowcase />

      <ComoFunciona />

      <Vantagens />

      <Seguranca />

      <CtaFinal />
      </main>

      <Footer />

      {/* FLOATING WHATSAPP */}
      <a
        href={DEFAULT_CTA}
        target="_blank"
        rel="noopener"
        onClick={() => pushDataLayer("cta_click", "floating_whatsapp")}
        className="btn-whatsapp fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full px-4 py-3 md:px-5 md:py-3.5 text-sm font-bold ring-2 ring-white/60 hover:ring-white"
        style={{ boxShadow: "0 12px 32px -8px rgba(37,211,102,0.55), 0 0 0 4px rgba(255,255,255,0.9)" }}
        aria-label="Falar com o consultor"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.3A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.134 1.58 5.943L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span>FALAR COM O CONSULTOR</span>
      </a>
    </div>
  );
}

/* ---------------- Simulador ---------------- */

function Simulador() {
  const [concId, setConcId] = useState<string>("");
  const [valorStr, setValorStr] = useState<string>("");

  const valor = useMemo(() => {
    const n = Number(valorStr.replace(/\D/g, ""));
    return isFinite(n) ? n : 0;
  }, [valorStr]);

  const conc = CONCESSIONARIAS.find((c) => c.id === concId);
  const economiaMes = conc ? valor * (conc.desconto / 100) : 0;
  const economiaAno = economiaMes * 12;
  const ready = !!conc && valor > 0;

  const ctaUrl = useMemo(() => {
    if (!ready) return DEFAULT_CTA;
    const msg = `Ola! Simulei e posso economizar cerca de R$ ${economiaMes.toFixed(0)}/mes (${conc!.label}). Quero saber como contratar a Hive Energy.`;
    return `${WHATSAPP_BASE}&text=${encodeURIComponent(msg)}`;
  }, [ready, economiaMes, conc]);

  const handleValor = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 7);
    setValorStr(digits);
  };
  const valorFmt =
    valor > 0 ? new Intl.NumberFormat("pt-BR").format(valor) : "";

  return (
    <section id="simulador" className="bg-offwhite py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="reveal mb-10 text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-deep">
            Simulador
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-ink text-balance">
            Veja quanto você economiza por mês
          </h2>
          <p className="mt-3 text-ink-soft md:text-lg">
            Sem cadastro para simular. Resultado na hora.
          </p>
        </div>

        <div className="reveal grid overflow-hidden rounded-3xl shadow-card md:grid-cols-2">
          {/* Form */}
          <div className="bg-background p-7 md:p-10">
            <h3 className="text-xl md:text-2xl font-bold text-ink">Simule em segundos</h3>
            <p className="mt-1 text-sm text-ink-soft">Preencha os dois campos abaixo.</p>

            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="sim-concessionaria" className="block text-sm font-medium text-ink mb-1.5">
                  Sua concessionária / estado
                </label>
                <div className="relative">
                  <select
                    id="sim-concessionaria"
                    value={concId}
                    onChange={(e) => setConcId(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-input bg-background px-4 py-3.5 pr-10 text-base text-ink focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Selecione...</option>
                    {CONCESSIONARIAS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label} - desconto até {c.desconto}%
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-soft" />
                </div>
              </div>

              <div>
                <label htmlFor="sim-valor" className="block text-sm font-medium text-ink mb-1.5">
                  Valor médio da sua conta de luz
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base text-ink-soft">
                    R$
                  </span>
                  <input
                    id="sim-valor"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={valorFmt}
                    onChange={handleValor}
                    placeholder="Ex: 300"
                    className="w-full rounded-xl border border-input bg-background pl-11 pr-4 py-3.5 text-base text-ink focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <p className="mt-2 text-xs text-ink-soft">
                  Digite o valor em reais (ex: 300 para R$ 300).
                </p>
              </div>
            </div>
          </div>

          {/* Result */}
          <div
            className="relative overflow-hidden p-7 md:p-10 text-white"
            style={{ background: "linear-gradient(160deg, var(--primary), var(--primary-deep))" }}
          >
            <div
              aria-hidden
              className="absolute -right-20 -top-20 h-72 w-72 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(242,201,76,.35), transparent 65%)" }}
            />
            <div className="relative">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
                Sua economia
              </span>

              {!ready ? (
                <div className="mt-8 min-h-[180px] flex items-center">
                  <p className="text-white/80 text-lg max-w-xs">
                    Selecione sua concessionária e informe o valor da conta para ver sua economia
                    em tempo real.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mt-6">
                    <div className="text-5xl md:text-6xl font-extrabold tracking-tight">
                      {brl(economiaMes)}
                    </div>
                    <div className="mt-1 text-white/85">por mês na conta de energia</div>
                  </div>
                  <div className="mt-5 rounded-2xl bg-white/10 backdrop-blur px-4 py-3 border border-white/15">
                    Em 12 meses você economiza{" "}
                    <span className="font-bold text-yellow-energy">{brl(economiaAno)}</span>
                  </div>
                </>
              )}

              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener"
                onClick={() => pushDataLayer("cta_click", "simulador")}
                className={`btn-yellow mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-bold ${
                  !ready ? "opacity-90" : ""
                }`}
              >
                Quero esse desconto <ArrowRight className="h-5 w-5" />
              </a>
              <p className="mt-4 text-xs text-white/70">
                Desconto conforme sua concessionária, regulamentado pela Lei 14.300/22.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- A Mudança ---------------- */

function Mudanca() {
  const cards = [
    { icon: Leaf, title: "Energia limpa", desc: "Gerada em usinas solares sustentáveis." },
    { icon: PiggyBank, title: "Economia real", desc: "Desconto fixo todo mês na conta de luz." },
    { icon: Sun, title: "Sustentabilidade", desc: "Você contribui para um futuro melhor." },
    { icon: Zap, title: "Zero burocracia", desc: "Cadastro 100% online, sem instalação." },
  ];
  return (
    <section className="bg-petrol py-20 md:py-28 text-white">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="reveal max-w-3xl">
          <span className="pill-purple inline-block px-4 py-1.5 text-xs font-medium">A mudança</span>
          <h2 className="mt-5 text-3xl md:text-5xl font-bold tracking-tight text-balance">
            Estamos vivendo uma das maiores transformações da história
          </h2>
          <p className="mt-4 text-white/75 md:text-lg">
            Energia limpa, mais barata e acessível - sem burocracia e sem mudar absolutamente nada
            na sua casa.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div
              key={c.title}
              className="reveal rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur hover:border-primary/60 hover:bg-white/[0.07] transition"
            >
              <div
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl"
                style={{ background: "color-mix(in oklab, var(--primary) 25%, transparent)" }}
              >
                <c.icon className="h-5 w-5 text-yellow-energy" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
              <p className="mt-1.5 text-sm text-white/70">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Como funciona ---------------- */

function PainelShowcase() {
  return (
    <section className="relative bg-petrol overflow-hidden">
      {/* Top hero strip */}
      <div className="relative h-[42vh] min-h-[320px] md:h-[60vh]">
        <img
          src={heroSolarFarm}
          alt="Usina solar fotovoltaica ao entardecer com fileiras de painéis solares"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(22,36,58,0.55) 0%, rgba(22,36,58,0.25) 50%, var(--color-petrol) 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-5 md:px-8 pb-10 md:pb-14">
          <div className="reveal max-w-2xl text-white">
            <span className="pill-purple inline-block px-4 py-1.5 text-xs font-medium">
              Painéis solares de verdade
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-balance">
              Cada watt vem de uma{" "}
              <span className="pill-yellow inline-block">usina real</span> operando em campo.
            </h2>
          </div>
        </div>
      </div>

      {/* Tri-panel collage */}
      <div className="mx-auto max-w-7xl px-5 md:px-8 pb-20 md:pb-28 -mt-6">
        <div className="reveal grid gap-4 md:grid-cols-3">
          {[
            {
              img: solarCloseup,
              tag: "Tecnologia",
              title: "Células fotovoltaicas de alta eficiência",
              desc: "Silício cristalino que transforma luz do sol em energia limpa.",
            },
            {
              img: engineerUsina,
              tag: "Operação",
              title: "Equipe técnica em campo",
              desc: "Monitoramento e manutenção contínuos para garantir produção.",
            },
            {
              img: gridDistribution,
              tag: "Distribuição",
              title: "A mesma rede que já chega na sua casa",
              desc: "Você não troca de concessionária - nada muda no fornecimento.",
            },
          ].map((c) => (
            <article
              key={c.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={c.img}
                  alt={c.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(22,36,58,0.0) 35%, rgba(22,36,58,0.85) 100%)",
                  }}
                />
                <span className="absolute top-3 left-3 text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-yellow-energy text-petrol">
                  {c.tag}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="text-lg md:text-xl font-bold tracking-tight">{c.title}</h3>
                  <p className="mt-1.5 text-sm text-white/80">{c.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComoFunciona() {
  const steps = [
    {
      n: "01",
      icon: Sun,
      t: "Produzimos energia em usinas solares sustentáveis",
      img: heroSolarFarm,
      alt: "Vista aérea de usina solar fotovoltaica",
    },
    {
      n: "02",
      icon: Zap,
      t: "A energia é injetada na concessionária que abastece sua cidade",
      img: solarCloseup,
      alt: "Close-up de célula fotovoltaica de silício",
    },
    {
      n: "03",
      icon: ArrowRight,
      t: "A concessionária leva a nossa energia até a sua casa, normalmente",
      img: gridDistribution,
      alt: "Rede de distribuição elétrica chegando aos bairros",
    },
    {
      n: "04",
      icon: PiggyBank,
      t: "Você paga mais barato na sua conta de energia",
      img: homeLights,
      alt: "Família em casa com as luzes acesas no fim do dia",
    },
  ];
  return (
    <section id="como-funciona" className="bg-offwhite py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="reveal text-center max-w-3xl mx-auto">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-deep">
            Como funciona
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-ink text-balance">
            Simples assim. Em 4 passos você economiza.
          </h2>
          <p className="mt-3 text-ink-soft md:text-lg">
            Do sol até a sua tomada - acompanhe o caminho da energia.
          </p>
        </div>

        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li
              key={s.n}
              className="reveal card-soft overflow-hidden hover:-translate-y-1 transition-transform"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(22,36,58,0.05) 0%, rgba(22,36,58,0.55) 100%)",
                  }}
                />
                <span
                  className="absolute top-3 left-3 text-xs font-bold tracking-wider px-2.5 py-1 rounded-md"
                  style={{ background: "var(--color-yellow-energy)", color: "var(--color-petrol)" }}
                >
                  PASSO {s.n}
                </span>
                <div
                  className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ background: "color-mix(in oklab, var(--primary) 92%, transparent)" }}
                >
                  <s.icon className="h-5 w-5 text-white" />
                </div>
              </div>
              <div className="p-5">
                <p className="text-base font-semibold leading-snug text-ink">{s.t}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="reveal mt-12">
        </div>
      </div>
    </section>
  );
}

/* ---------------- Vantagens ---------------- */

function Vantagens() {
  const chips = [
    "Sem trocar de concessionária",
    "Sem instalação",
    "Sem investimento",
    "Sem taxa",
    "Sem fidelidade",
  ];
  return (
    <section id="vantagens" className="bg-petrol py-20 md:py-28 text-white">
      <div className="mx-auto max-w-5xl px-5 md:px-8 text-center">
        <div className="reveal">
          <span className="pill-purple inline-block px-4 py-1.5 text-xs font-medium">
            Sem barreiras
          </span>
          <h2 className="mt-5 text-3xl md:text-5xl font-bold tracking-tight text-balance">
            O que você <span className="pill-yellow inline-block">não</span> precisa fazer
          </h2>
          <p className="mt-4 text-white/75 md:text-lg max-w-2xl mx-auto">
            A Hive Energy entra como um adicional na sua conta. Você não muda nada na sua casa.
          </p>
        </div>
        <div className="reveal mt-10 flex flex-wrap justify-center gap-3">
          {chips.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium backdrop-blur"
            >
              <Check className="h-4 w-4 text-yellow-energy" />
              {c}
            </span>
          ))}
        </div>
        <div className="reveal mt-10">
          <a
            href={DEFAULT_CTA}
            target="_blank"
            rel="noopener"
            onClick={() => pushDataLayer("cta_click", "vantagens")}
            className="btn-whatsapp inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-semibold"
          >
            Falar com o Consultor <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Segurança ---------------- */

function Seguranca() {
  const items = [
    "Energia gerada por usinas solares parceiras (GV Energia), com operação real em campo",
    "Atendemos as principais concessionárias do país",
    "Você continua com a mesma concessionária e o mesmo fornecimento",
  ];
  return (
    <section id="seguranca" className="bg-offwhite py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8 grid gap-10 lg:grid-cols-2 items-center">
        <div className="reveal">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-deep">
            Segurança e respaldo
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-ink text-balance">
            Operação real, regulamentada e segura
          </h2>
          <ul className="mt-6 space-y-4">
            {items.map((t) => (
              <li key={t} className="flex gap-3">
                <span
                  className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                  style={{ background: "color-mix(in oklab, var(--primary) 15%, transparent)" }}
                >
                  <Check className="h-4 w-4 text-primary-deep" />
                </span>
                <span className="text-ink-soft text-base md:text-lg">{t}</span>
              </li>
            ))}
          </ul>
          <div
            className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-primary/30 px-5 py-4"
            style={{ background: "color-mix(in oklab, var(--primary) 8%, white)" }}
          >
            <ShieldCheck className="h-6 w-6 text-primary-deep" />
            <div className="text-sm md:text-base text-ink">
              <strong>Regulamentado pela Lei 14.300/22</strong>
              <div className="text-ink-soft text-xs md:text-sm">Marco legal da geração distribuída.</div>
            </div>
          </div>
        </div>
        <div className="reveal space-y-4">
          <div className="card-soft overflow-hidden">
            <div className="relative aspect-[16/10]">
              <img
                src={usinaAerial}
                alt="Vista aérea da usina solar em operação ao entardecer"
                loading="lazy"
                  decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span
                className="absolute top-3 left-3 text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md"
                style={{ background: "var(--color-yellow-energy)", color: "var(--color-petrol)" }}
              >
                Usina em operação
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA Final ---------------- */

function CtaFinal() {
  return (
    <section className="hero-bg relative overflow-hidden py-20 md:py-28 text-white">
      <div className="pv-grid" aria-hidden />
      <div className="relative mx-auto max-w-4xl px-5 md:px-8 text-center">
        <div className="reveal">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-balance">
            Pronto para pagar menos na sua{" "}
            <span className="pill-yellow inline-block">conta de luz</span>?
          </h2>
          <p className="mt-5 text-white/80 md:text-lg max-w-2xl mx-auto">
            Cadastro 100% online, sem custo, sem instalação e sem fidelidade.
          </p>
          <a
            href={DEFAULT_CTA}
            target="_blank"
            rel="noopener"
            onClick={() => pushDataLayer("cta_click", "cta_final")}
            className="btn-primary mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-base md:text-lg font-bold"
          >
            Garantir meu desconto agora <ArrowRight className="h-5 w-5" />
          </a>
          <p className="mt-4 text-xs text-white/65">
            Você será direcionado ao atendimento oficial da Hive Energy no WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */

function Footer() {
  return (
    <footer className="bg-petrol border-t border-white/10 text-white">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 grid gap-10 md:grid-cols-2">
        <div>
          <HiveLogo variant="white" className="h-10 w-auto" />
          <p className="mt-4 text-sm text-white/65 max-w-sm">
            Energia limpa e mais barata todo mês - serviço de energia por assinatura regulamentado
            pela Lei 14.300/22.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/80">Navegação</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><a href="#como-funciona" className="hover:text-white">Como funciona</a></li>
            <li><a href="#simulador" className="hover:text-white">Simulador</a></li>
            <li><a href="#vantagens" className="hover:text-white">Vantagens</a></li>
            <li><a href="#seguranca" className="hover:text-white">Segurança</a></li>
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
  );
}

/* ---------------- Video Player ---------------- */

function VideoPlayer({ src, label, poster }: { src: string; label: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="card-soft overflow-hidden">
      <div className="relative aspect-video bg-petrol">
        <video
          ref={ref}
          src={src}
          poster={poster}
          className="absolute inset-0 h-full w-full object-cover"
          playsInline
          preload="none"
          controls={playing}
          onEnded={() => setPlaying(false)}
        />
        {!playing && (
          <button
            type="button"
            onClick={toggle}
            className="absolute inset-0 flex items-center justify-center group"
            aria-label={`Reproduzir: ${label}`}
          >
            {poster && (
              <img
                src={poster}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <span className="absolute inset-0 bg-petrol/40 group-hover:bg-petrol/30 transition" />
            <span className="relative inline-flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-white/95 shadow-xl">
              <Play className="h-7 w-7 md:h-9 md:w-9 text-petrol" fill="currentColor" />
            </span>
          </button>
        )}
      </div>
      <div className="px-4 py-3 text-sm text-ink-soft border-t border-black/5 bg-white">
        {label}
        </div>
      </div>
  );
}

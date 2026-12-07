import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowRight, Users, CalendarClock, FileStack, TimerOff, Sparkles, Palette, Workflow, LayoutDashboard,
  BrainCircuit, Target, ShieldCheck, Presentation, FileText, Eye, GraduationCap, CheckCircle2, Quote,
  Zap, Building2, TrendingUp, Bot,
} from "lucide-react";
import logo from "@/assets/logo-bizguideai.png.asset.json";
import { Reveal, Pill, IconTile, NetworkBackground } from "@/components/landing/primitives";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BizGuideAI — Sua metodologia de consultoria em uma plataforma com sua marca" },
      { name: "description", content: "Diagnósticos, planos de ação, indicadores e clientes em uma plataforma White Label com sua marca, sem desenvolver software." },
      { property: "og:title", content: "BizGuideAI — Plataforma White Label para consultorias" },
      { property: "og:description", content: "Sua metodologia de consultoria em uma plataforma com sua marca!" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function CtaButton({ children, href = "#demonstracao" }: { children: React.ReactNode; href?: string }) {
  return (
    <a href={href} className="group inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-button px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform duration-300 hover:-translate-y-0.5 sm:text-base">
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-4">
          <img src={logo.url} alt="BizGuideAI" className="h-10 w-auto sm:h-11" fetchPriority="high" />
          <span className="hidden items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-[11px] font-semibold text-foreground sm:inline-flex">
            <Sparkles className="size-3" /> White Label
          </span>
        </div>
        <a href="#demonstracao" className="rounded-lg bg-gradient-button px-4 py-2 text-xs font-semibold text-primary-foreground shadow-glow transition hover:opacity-90 sm:text-sm">
          Solicite uma demonstração!
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-navy text-navy-foreground">
      <NetworkBackground className="text-brand-sky" />
      <div className="relative mx-auto max-w-6xl px-5 pb-0 pt-24 text-center sm:px-8 sm:pt-28">
        <Reveal><Pill dark><Zap className="size-3.5" /> BizGuideAI · Plataforma White Label para consultorias</Pill></Reveal>
        <Reveal delay={100}>
          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-gradient-brand">Sua metodologia de consultoria</span> em uma plataforma com sua marca!
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-navy-foreground/75 sm:text-lg">
            O BizGuideAI reúne diagnósticos, planos de ação, indicadores e clientes em uma plataforma White Label com sua marca, sem desenvolver software.
          </p>
        </Reveal>
        <Reveal delay={300} className="mt-9"><CtaButton>Solicite uma demonstração!</CtaButton></Reveal>
        <Reveal delay={400} className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-navy-foreground/60">
          {["Diagnósticos", "Planos de ação", "Indicadores", "Clientes"].map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5"><CheckCircle2 className="size-4 text-brand-sky" />{t}</span>
          ))}
        </Reveal>
        <Reveal delay={500} className="relative mx-auto mt-16 max-w-5xl">
          <DashboardMock />
        </Reveal>
      </div>
    </section>
  );
}

function DashboardMock() {
  const bars = [82, 64, 91, 45, 73];
  return (
    <div className="animate-float rounded-t-2xl border border-b-0 border-navy-foreground/15 bg-navy/70 p-3 shadow-glow backdrop-blur-xl">
      <div className="rounded-t-xl border border-b-0 border-navy-foreground/10 bg-background text-left text-foreground">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold"><div className="size-6 rounded-md bg-gradient-button" /> Sua Consultoria</div>
          <div className="flex gap-1.5"><span className="size-2.5 rounded-full bg-muted" /><span className="size-2.5 rounded-full bg-muted" /><span className="size-2.5 rounded-full bg-brand" /></div>
        </div>
        <div className="grid gap-4 p-5 md:grid-cols-[1fr_1.4fr_1fr]">
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Carteira</p>
            {["Empresa Alfa", "Grupo Norte", "Vértice Ltda"].map((c, i) => (
              <div key={c} className="mt-3 flex items-center gap-2 text-sm"><Building2 className="size-4 text-brand" />{c}<span className="ml-auto text-xs text-muted-foreground">{[78, 54, 92][i]}%</span></div>
            ))}
          </div>
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Indicadores da jornada</p>
            <div className="mt-4 flex h-28 items-end gap-3">
              {bars.map((b, i) => <div key={i} className="flex-1 rounded-t-md bg-gradient-brand" style={{ height: `${b}%` }} />)}
            </div>
          </div>
          <div className="rounded-xl border border-brand/20 bg-brand/5 p-4">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand"><Bot className="size-3.5" />Bizzy</p>
            <div className="mt-3 space-y-2">
              <div className="h-2 w-full rounded bg-brand/20" /><div className="h-2 w-4/5 rounded bg-brand/20" /><div className="h-2 w-3/5 rounded bg-brand/20" />
            </div>
            <div className="mt-4 rounded-md bg-gradient-button px-3 py-1.5 text-center text-xs font-medium text-primary-foreground">Rascunho de relatório</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionHead({ pill, title, sub, dark = false }: { pill: string; title: string; sub: string; dark?: boolean }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Reveal><Pill dark={dark}>{pill}</Pill></Reveal>
      <Reveal delay={100}><h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">{title}</h2></Reveal>
      <Reveal delay={200}><p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-navy-foreground/70" : "text-muted-foreground"}`}>{sub}</p></Reveal>
    </div>
  );
}

const problems = [
  { icon: Users, t: "Cada consultor executa o método de um jeito", d: "Diagnósticos, templates e critérios de conclusão ficam dispersos." },
  { icon: CalendarClock, t: "Reuniões consumidas pela busca de atualizações", d: "Antes de discutir decisões, você precisa reunir indicadores, conferir planos de ação e descobrir quais iniciativas continuam pendentes." },
  { icon: FileStack, t: "Relatórios que exigem reconstruir o projeto", d: "Informações em apresentações, documentos e planilhas tornam a preparação dos entregáveis sempre repetitivas." },
  { icon: TimerOff, t: "O cliente recebe o plano, mas perde o ritmo da execução", d: "Entre uma reunião e outra, metas ficam sem atualização e ações perdem continuidade." },
];

function Problem() {
  return (
    <section className="relative bg-soft-glow py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-64 bg-dot-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead pill="O problema" title="Ampliar a carteira não pode multiplicar o trabalho operacional." sub="Arquivos e controles separados dificultam padronizar as entregas e acompanhar os clientes conforme a carteira cresce." />
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {problems.map((p, i) => (
            <Reveal key={p.t} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-border bg-background p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand/40">
                <IconTile><p.icon className="size-5" /></IconTile>
                <h3 className="mt-5 text-lg font-semibold">{p.t}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={150} className="mt-8">
          <div className="relative overflow-hidden rounded-2xl border border-brand/30 bg-linear-to-r from-brand/10 via-background to-brand-sky/10 p-8 sm:p-10">
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-button" />
            <div className="grid items-center gap-6 sm:grid-cols-[auto_minmax(0,1fr)]">
              <IconTile><Sparkles className="size-5" /></IconTile>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold sm:text-2xl">Por que não montar com IA por conta própria?</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">A BizGuideAI organiza sua operação: acessos por carteira, conhecimento privado do seu método, marca própria nos painéis e relatórios, e Academia para capacitar a equipe.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const features = [
  { icon: Palette, t: "Sua consultoria na experiência do cliente", d: "Utilize domínio próprio e aplique nome e logo aos painéis, relatórios e à identidade visual das comunicações." },
  { icon: Workflow, t: "Metodologia estruturada no Studio de Extensões", d: "Configure etapas, formulários, responsáveis, templates e critérios de conclusão para orientar a execução do seu método com os componentes disponíveis na plataforma." },
  { icon: LayoutDashboard, t: "Carteira e consultores no mesmo painel", d: "Cadastre empresas, distribua clientes entre os profissionais e acompanhe a utilização." },
  { icon: BrainCircuit, t: "IA apoiada no conhecimento do seu método", d: "O Bizzy utiliza o contexto disponível do cliente e os conteúdos aprovados pela consultoria para apoiar análises, preenchimentos e rascunhos de relatórios, com revisão do consultor." },
  { icon: Target, t: "Estratégia conectada ao acompanhamento", d: "Relacione metas, iniciativas, responsáveis, prazos e indicadores para acompanhar a execução das reuniões." },
];

function Solution() {
  return (
    <section className="relative overflow-hidden bg-hero-navy py-24 text-navy-foreground sm:py-32">
      <NetworkBackground className="text-brand opacity-70" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead dark pill="A solução" title="Transforme seu método em uma jornada digital de consultoria." sub="O BizGuideAI reúne método, equipe e clientes em uma plataforma White Label de gestão estratégica com sua marca." />
        <div className="mt-16 grid gap-5 md:grid-cols-6">
          {features.map((f, i) => (
            <Reveal key={f.t} delay={i * 100} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-navy-foreground/10 bg-navy-foreground/[0.04] p-7 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-brand-sky/40 hover:bg-navy-foreground/[0.07]">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-0 transition group-hover:opacity-100" />
                <span className="absolute right-6 top-6 text-4xl font-bold text-navy-foreground/10">0{i + 1}</span>
                <IconTile dark><f.icon className="size-5" /></IconTile>
                <h3 className="mt-5 text-lg font-semibold">{f.t}</h3>
                <p className="mt-2 leading-relaxed text-navy-foreground/65">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200} className="mt-14 text-center"><CtaButton>Solicite uma demonstração!</CtaButton></Reveal>
      </div>
    </section>
  );
}

const benefits = [
  { icon: ShieldCheck, t: "Preserve o padrão da sua metodologia", d: "Disponibilize orientações, materiais e etapas em uma referência comum para reduzir diferenças na condução dos projetos." },
  { icon: Presentation, t: "Prepare reuniões com informações organizadas", d: "Consulte indicadores, iniciativas pendentes e progresso da jornada para concentrar a conversa em decisões e próximos passos." },
  { icon: FileText, t: "Agilize a preparação dos entregáveis", d: "Utilize as informações da jornada e o apoio do Bizzy para preparar relatórios com a identidade da consultoria, revisando o conteúdo antes de compartilhar." },
  { icon: Eye, t: "Mantenha sua entrega visível entre os encontros", d: "Ofereça ao cliente um ambiente para consultar o plano, acompanhar atividades e atualizar informações ao longo do trabalho." },
  { icon: GraduationCap, t: "Capacite a equipe com uma base comum", d: "Organize cursos, trilhas e materiais na Academia e acompanhe a preparação dos consultores para atender a carteira." },
];

function Benefits() {
  return (
    <section className="relative bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead pill="Benefícios" title="Mais consistência na entrega. Mais clareza para acompanhar a carteira." sub="Padronize o trabalho dos consultores e acompanhe o progresso dos projetos com sua equipe e seus clientes." />
        <div className="mt-16 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <Reveal className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 shadow-card">
            <div className="absolute inset-0 bg-dot-grid opacity-70" />
            <div className="relative">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">Progresso da carteira</p>
              {[["Diagnóstico", 100], ["Plano de ação", 82], ["Indicadores", 64], ["Relatório final", 45]].map(([l, v], i) => (
                <div key={l} className="mt-6">
                  <div className="flex justify-between text-sm font-medium"><span>{l}</span><span className="text-muted-foreground">{v}%</span></div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                    <div className="animate-shine h-full rounded-full bg-gradient-brand" style={{ width: `${v}%`, animationDelay: `${i * 0.5}s` }} />
                  </div>
                </div>
              ))}
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-border bg-background p-4"><TrendingUp className="animate-icon size-5 text-brand" /><p className="mt-2 text-sm font-semibold">Metas</p><p className="text-xs text-muted-foreground">Atualizadas</p></div>
                <div className="rounded-xl border border-border bg-background p-4"><Bot className="animate-icon size-5 text-brand" /><p className="mt-2 text-sm font-semibold">Bizzy</p><p className="text-xs text-muted-foreground">Revisão do consultor</p></div>
              </div>
            </div>
          </Reveal>
          <div className="grid gap-4">
            {benefits.map((b, i) => (
              <Reveal key={b.t} delay={i * 90}>
                <div className="group grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-2xl border border-border bg-background p-5 transition duration-300 hover:border-brand/40 hover:shadow-card">
                  <IconTile><b.icon className="size-5" /></IconTile>
                  <div className="min-w-0">
                    <h3 className="font-semibold">{b.t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{b.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const testimonials: { name: string; role: string; quote: string; specialty?: string }[] = [
  {
    name: "Kátia Regina Cortez",
    role: "Fundadora | KRC Assessoria",
    quote: "O BizGuideAI representa uma importante evolução na aplicação da inteligência artificial à gestão empresarial, contribuindo para uma abordagem mais estruturada e estratégica na tomada de decisões. Integrar conhecimento, tecnologia e boas práticas de gestão para transformar informações em resultados para gerar valor sustentável para as empresas.",
    specialty: "Finance, Technology & Business Transformation",
  },
  {
    name: "Simone Martins",
    role: "Controller | SM Serviços Administrativos",
    quote: "A proposta do BizGuideAI é inovadora ao integrar inteligência artificial, planejamento estratégico e boas práticas de gestão empresarial em uma única plataforma, tornando esses recursos mais acessíveis às pequenas e médias empresas.",
  },
  {
    name: "Jurandir Naldis",
    role: "Controller | Mueller/Tecnoplast",
    quote: "O BizGuideAI é uma solução que aproxima a inteligência artificial da realidade das empresas, com potencial para aumentar a produtividade e agregar valor ao trabalho de consultores, contadores e profissionais de controladoria.",
  },
  {
    name: "Evandro Alerico",
    role: "Contabilista e Fundador | Múltiplos Contabilidade",
    quote: "Como contador que atende pequenas empresas, utilizo o BizGuideAI na Múltiplos Contabilidade como uma ferramenta de apoio para orientar meus clientes. A plataforma reúne inteligência artificial, planejamento estratégico e boas práticas de gestão, ajudando a transformar informações em ações práticas para o dia a dia dos negócios. É um recurso que fortalece nosso trabalho consultivo e ajuda os empresários a tomar decisões com mais clareza e segurança.",
  },
];

function SocialProof() {
  return (
    <section aria-labelledby="depoimentos-title" className="relative bg-soft-glow py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="depoimentos-title" className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          O que dizem sobre o BizGuideAI
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {testimonials.map(({ name, role, quote, specialty }) => (
            <figure key={name} className="relative flex h-full flex-col rounded-2xl border border-border bg-background p-6 shadow-card sm:p-7">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-button" />
              <Quote aria-hidden="true" className="size-8 text-brand/30" />
              <blockquote className="mb-6 mt-4 leading-relaxed">“{quote}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <div aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-button text-sm font-semibold text-primary-foreground">
                  {name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{name}</p>
                  <p className="text-xs text-muted-foreground">{role}</p>
                  {specialty && <p className="mt-1 text-xs text-muted-foreground">{specialty}</p>}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const sizes = ["1 a 4", "5 a 10", "11 a 30", "Mais de 30"];

// Webhook do Make (cenário "custom webhook") que recebe os leads do formulário.
const MAKE_WEBHOOK_URL = "https://hook.us1.make.com/lj2kmms0xohcz2hmg8lo5wxyik7a7ubx";

function DemoForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [size, setSize] = useState("");
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError(false);
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const params = new URLSearchParams(window.location.search);
    const payload = {
      ...data,
      origem: "LP BizGuideAI",
      pagina: window.location.href,
      utm_source: params.get("utm_source") ?? "",
      utm_medium: params.get("utm_medium") ?? "",
      utm_campaign: params.get("utm_campaign") ?? "",
      utm_content: params.get("utm_content") ?? "",
      utm_term: params.get("utm_term") ?? "",
      enviado_em: new Date().toISOString(),
    };
    try {
      const res = await fetch(MAKE_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "lead_form_submit" });
      setSent(true);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };
  const input = "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-hidden transition focus:border-brand focus:ring-3 focus:ring-brand/15";
  return (
    <section id="demonstracao" className="relative overflow-hidden bg-hero-navy py-24 text-navy-foreground sm:py-32">
      <NetworkBackground className="text-brand-sky opacity-60" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <Reveal><Pill dark><Sparkles className="size-3.5" /> Demonstração</Pill></Reveal>
          <Reveal delay={100}><h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            <span className="text-gradient-brand">Digitalize em minutos</span> um diagnóstico ou método que sua consultoria já utiliza.
          </h2></Reveal>
        </div>
        <Reveal delay={200}>
          <div className="rounded-2xl border border-navy-foreground/15 bg-background p-7 text-foreground shadow-glow sm:p-9">
            {sent ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="animate-icon mx-auto size-14 text-brand" />
                <p className="mt-4 text-xl font-semibold">Recebemos seus dados!</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-4">
                <label className="grid gap-1.5 text-sm font-medium">Seu nome completo<input required className={input} name="nome" /></label>
                <label className="grid gap-1.5 text-sm font-medium">E-mail corporativo<input required type="email" className={input} name="email" /></label>
                <label className="grid gap-1.5 text-sm font-medium">WhatsApp com DDD<input required type="tel" className={input} name="whatsapp" /></label>
                <label className="grid gap-1.5 text-sm font-medium">Nome da consultoria<input required className={input} name="consultoria" /></label>
                <fieldset className="grid gap-2">
                  <legend className="mb-2 text-sm font-medium">Quantas empresas sua consultoria atende hoje?</legend>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {sizes.map((s) => (
                      <label key={s} className={`cursor-pointer rounded-lg border px-3 py-2.5 text-center text-sm transition ${size === s ? "border-brand bg-brand/10 font-semibold text-brand" : "border-input hover:border-brand/40"}`}>
                        <input type="radio" name="empresas" value={s} required className="sr-only" checked={size === s} onChange={() => setSize(s)} />{s}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <button type="submit" disabled={sending} className="group mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-button px-6 py-3.5 font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70">
                  {sending ? "Enviando..." : "Quero uma demonstração!"} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
                {error && (
                  <p role="alert" className="text-center text-sm text-destructive">Não foi possível enviar agora. Tente novamente em instantes.</p>
                )}
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Benefits />
        <SocialProof />
        <DemoForm />
      </main>
      <footer className="border-t border-border bg-background py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
          <img src={logo.url} alt="BizGuideAI" className="h-8 w-auto" loading="lazy" />
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} BizGuideAI</p>
        </div>
      </footer>
    </div>
  );
}

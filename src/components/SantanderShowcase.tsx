"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";

type ViewTab = "tv" | "onboarding";

const INITIAL_COUNT = 2_999_990;
const MILESTONE = 3_000_000;

const copy = {
  pt: {
    previewLabel: "Interactive Preview:",
    previewTitle: "Abra Sua Conta · Marco 3 Milhões",
    badge: "Produção · TV do Escritório",
    tabs: {
      tv: "1. TV ao Vivo (2.999.990)",
      onboarding: "2. Simular Abertura",
    },
    ctaButton: "Abra sua conta",
    openAccountsLabel: "CONTAS ABERTAS",
    milestoneReached: "Meta atingida · 3.000.000 contas!",
    playBtn: "Simular fluxo ao vivo",
    pauseBtn: "Pausar fluxo",
    plusOneBtn: "+1 Conta",
    resetBtn: "Resetar (2.999.990)",
    liveStreamLabel: "Stream de eventos",
    stepTitle: "Simulador · Abra Sua Conta",
    stepSubtitle: "Complete o onboarding para disparar um evento real no contador da TV.",
    nameLabel: "Nome completo",
    cpfLabel: "CPF",
    kycLabel: "Validação biométrica & documentos",
    kycReady: "Selfie e CNH/RG verificados em 1.4s",
    cardLabel: "Cartão Santander SX sem anuidade",
    submitOnboarding: "Finalizar e Abrir Conta (+1 na TV)",
    successOnboarding: "Conta aberta com sucesso! Contador da TV atualizado.",
    backToTv: "Ver na TV ao Vivo →",
    captions: {
      tv: "Recriação interativa do dashboard exibido na TV da equipe durante a contagem regressiva para 3 milhões de contas digitais abertas no Santander.",
      onboarding:
        "Simulação do fluxo digital de onboarding ('Abra Sua Conta') integrado aos microsserviços Java que alimentavam o contador em tempo real.",
    },
  },
  en: {
    previewLabel: "Interactive Preview:",
    previewTitle: "Abra Sua Conta · 3M Milestone",
    badge: "Production · Office TV Display",
    tabs: {
      tv: "1. Live TV (2.999.990)",
      onboarding: "2. Simulate Onboarding",
    },
    ctaButton: "Open account",
    openAccountsLabel: "CONTAS ABERTAS",
    milestoneReached: "Milestone reached · 3,000,000 accounts!",
    playBtn: "Stream live events",
    pauseBtn: "Pause stream",
    plusOneBtn: "+1 Account",
    resetBtn: "Reset (2.999.990)",
    liveStreamLabel: "Event stream",
    stepTitle: "Onboarding Simulator · Abra Sua Conta",
    stepSubtitle: "Complete the digital signup to publish a live event to the office TV counter.",
    nameLabel: "Full name",
    cpfLabel: "Tax ID (CPF)",
    kycLabel: "Biometric & document verification",
    kycReady: "Selfie & ID verified in 1.4s",
    cardLabel: "Santander SX Card (no annual fee)",
    submitOnboarding: "Complete & Open Account (+1 on TV)",
    successOnboarding: "Account opened! Office TV counter incremented.",
    backToTv: "View on Live TV →",
    captions: {
      tv: "Interactive recreation of the office TV dashboard displaying the live countdown to 3 million digital accounts opened at Santander Brasil.",
      onboarding:
        "Simulated 'Abra Sua Conta' digital onboarding flow backed by Java microservices publishing real-time account opening events to the TV counter.",
    },
  },
};

function formatPtBrNumber(value: number): string {
  return value.toLocaleString("pt-BR");
}

function SantanderFlame({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16.2 4.2c-.3 2.5 1.8 4 2.1 6.3.2 1.8-.9 3.3-1.9 4.5 1.4-.6 2.8-2 2.8-4.2 0-1.9-1-3.3-1.6-4.7 3 1.7 5.4 4.8 5.4 8.6 0 4.8-3.8 8.3-9 8.3-5.2 0-9-3.4-9-8.1 0-3.5 2-6.5 4.8-8.1-.5 1.2-1.1 2.5-.9 4 .3 2 1.7 3.2 2.9 3.8-1-1.3-1.8-2.8-1.5-4.7.3-2.1 2.3-3.7 2.1-5.7 1.3.8 2.4 2.2 2.4 4.1 0 1.4-.6 2.6-1.3 3.6 1-.8 1.9-2 1.9-3.6 0-1.6-.7-2.9-1.2-4.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function WomanHoldingCardSvg() {
  return (
    <svg
      viewBox="0 0 220 200"
      className="h-full w-full select-none object-contain"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="studioGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#3a1014" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="redTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ec0000" />
          <stop offset="100%" stopColor="#a60000" />
        </linearGradient>
        <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff1e1e" />
          <stop offset="100%" stopColor="#b80000" />
        </linearGradient>
      </defs>

      <rect width="220" height="200" fill="url(#studioGlow)" />

      {/* Back hair */}
      <path
        d="M66 56c-8 14-12 36-10 62 1 12 4 22 8 28h68c4-7 6-18 6-30 0-26-4-48-14-62-8-11-20-16-30-16-12 0-22 6-28 18Z"
        fill="#1c1517"
      />

      {/* Red blouse / shoulders */}
      <path
        d="M34 200c4-32 20-50 48-55l12 10 14-10c24 4 42 20 48 55H34Z"
        fill="url(#redTop)"
      />
      {/* Neck */}
      <path d="M84 124h24v22c-6 6-18 6-24 0v-22Z" fill="#d9a084" />
      <path d="M84 128c7 5 17 5 24 0v-4H84v4Z" fill="#bd8268" opacity="0.55" />

      {/* Face */}
      <ellipse cx="96" cy="92" rx="25" ry="31" fill="#e6b094" />
      {/* Subtle cheek warmth */}
      <ellipse cx="83" cy="99" rx="5" ry="3" fill="#e07a6d" opacity="0.35" />
      <ellipse cx="109" cy="99" rx="5" ry="3" fill="#e07a6d" opacity="0.35" />

      {/* Hair front & framing */}
      <path
        d="M70 84c2-18 13-30 28-30 15 0 25 10 27 28-5-10-14-16-27-16-12 0-22 7-28 18Z"
        fill="#241b1e"
      />

      {/* Eyebrows */}
      <path d="M81 80c3-2 7-2 10 0" stroke="#2a1d1f" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M101 80c3-2 7-2 10 0" stroke="#2a1d1f" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Eyes */}
      <ellipse cx="86" cy="87" rx="2.7" ry="2.3" fill="#1f1718" />
      <ellipse cx="106" cy="87" rx="2.7" ry="2.3" fill="#1f1718" />
      <circle cx="87" cy="86.3" r="0.8" fill="#ffffff" />
      <circle cx="107" cy="86.3" r="0.8" fill="#ffffff" />

      {/* Nose */}
      <path d="M96 89c-1 4-2 7 0 9 1.5 1 3 .5 3.5-.5" stroke="#c08167" strokeWidth="1.6" strokeLinecap="round" fill="none" />

      {/* Big cheerful smile */}
      <path
        d="M84 103c4 8 20 8 24 0-5 2-19 2-24 0Z"
        fill="#ffffff"
        stroke="#b54b47"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Right arm & hand holding card */}
      <path
        d="M140 198c4-22 10-42 18-56l14 4c-5 17-9 35-11 52h-21Z"
        fill="url(#redTop)"
      />
      <path
        d="M153 145c-4-7-2-16 5-20l14-6c5-2 10 1 11 6l2 14c1 5-3 10-9 11l-15 1c-4 0-6-3-8-6Z"
        fill="#e2ab8f"
      />

      {/* Tilted Santander red card */}
      <g transform="translate(148 92) rotate(-14)">
        <rect
          x="0"
          y="0"
          width="40"
          height="58"
          rx="4.5"
          fill="url(#cardGrad)"
          stroke="#ff6b6b"
          strokeWidth="0.9"
        />
        {/* Card chip */}
        <rect x="7" y="16" width="9" height="7" rx="1.5" fill="#fbbf24" opacity="0.9" />
        {/* Flame emblem on card */}
        <path
          d="M28 11c-.2 1.4 1 2.2 1.1 3.5.1 1-.5 1.8-1 2.5.7-.3 1.5-1.1 1.5-2.3 0-1-.5-1.8-.9-2.6 1.7 1 3 2.7 3 4.8 0 2.7-2.1 4.6-5 4.6-2.9 0-5-1.9-5-4.5 0-1.9 1.1-3.6 2.7-4.5-.3.7-.6 1.4-.5 2.2.2 1.1.9 1.8 1.6 2.1-.6-.7-1-1.5-.8-2.6.2-1.2 1.3-2.1 1.2-3.2.7.5 1.3 1.2 1.3 2.3 0 .8-.3 1.4-.7 2 .6-.4 1-1.1 1-2 0-.9-.4-1.6-.5-2.3Z"
          fill="#ffffff"
          opacity="0.95"
        />
        <rect x="7" y="42" width="22" height="2.5" rx="1" fill="#ffffff" opacity="0.45" />
        <rect x="7" y="47" width="14" height="2" rx="1" fill="#ffffff" opacity="0.3" />
      </g>

      {/* Fingers gripping edge of card */}
      <ellipse cx="163" cy="129" rx="5.5" ry="3.2" fill="#e6b094" />
      <ellipse cx="165" cy="136" rx="5.5" ry="3.2" fill="#d9a084" />
    </svg>
  );
}

function GoldBalloonsBanner({ visible }: { visible: boolean }) {
  if (!visible) return null;
  const chars = ["3", "0", "0", "0", "0", "0", "0"];
  return (
    <div
      className="mb-2 flex items-center justify-center gap-1 sm:gap-1.5"
      aria-label="3000000"
    >
      {chars.map((char, i) => (
        <span
          key={`${char}-${i}`}
          className="inline-flex size-6 items-center justify-center rounded-full border border-amber-300/70 bg-gradient-to-b from-amber-200 via-amber-400 to-amber-700 text-xs font-black text-amber-950 shadow-[0_2px_10px_rgba(251,191,36,0.45)] sm:size-7 sm:text-sm"
          style={{
            transform: i % 2 === 0 ? "translateY(-1px) rotate(-3deg)" : "translateY(1px) rotate(3deg)",
          }}
        >
          {char}
        </span>
      ))}
    </div>
  );
}

export function SantanderShowcase() {
  const locale = useLocale();
  const isPt = locale.startsWith("pt");
  const t = isPt ? copy.pt : copy.en;

  const [activeTab, setActiveTab] = useState<ViewTab>("tv");
  const [count, setCount] = useState<number>(INITIAL_COUNT);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [lastEventId, setLastEventId] = useState<number | null>(null);
  const [pulseKey, setPulseKey] = useState<number>(0);

  // Onboarding simulator state
  const [fullName, setFullName] = useState("Mariana Silva");
  const [cpf, setCpf] = useState("394.812.048-90");
  const [kycVerified, setKycVerified] = useState(true);
  const [onboardingDone, setOnboardingDone] = useState(false);

  const milestoneReached = count >= MILESTONE;

  useEffect(() => {
    if (!isStreaming) return;
    const interval = setInterval(() => {
      setCount((prev) => {
        const next = prev + 1;
        setLastEventId(next);
        setPulseKey((k) => k + 1);
        if (next >= MILESTONE) {
          setIsStreaming(false);
        }
        return next;
      });
    }, 650);
    return () => clearInterval(interval);
  }, [isStreaming]);

  function handleIncrement() {
    setCount((prev) => {
      const next = prev + 1;
      setLastEventId(next);
      setPulseKey((k) => k + 1);
      return next;
    });
  }

  function handleReset() {
    setIsStreaming(false);
    setCount(INITIAL_COUNT);
    setLastEventId(null);
    setOnboardingDone(false);
  }

  function handleCompleteOnboarding(e: React.FormEvent) {
    e.preventDefault();
    handleIncrement();
    setOnboardingDone(true);
  }

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] text-muted">{t.previewLabel}</span>
        <span className="rounded-md border border-panel-border bg-panel px-2.5 py-0.5 text-xs font-medium text-foreground">
          {t.previewTitle}
        </span>
      </div>

      <div className="mt-3 overflow-hidden rounded-xl border border-panel-border bg-black/40">
        {/* Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-panel-border bg-panel px-4 py-2.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            {t.badge}
          </span>

          <div className="flex flex-wrap gap-1 rounded-lg border border-panel-border bg-black/50 p-0.5 text-xs">
            {(["tv", "onboarding"] as ViewTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-md px-2.5 py-1 transition ${
                  activeTab === tab
                    ? "bg-white/10 font-medium text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {t.tabs[tab]}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-5">
          {activeTab === "tv" && (
            <div>
              {/* Gold 3000000 celebration balloons above the TV when milestone is reached */}
              <GoldBalloonsBanner visible={milestoneReached} />

              {/* TV Frame */}
              <div className="mx-auto max-w-xl">
                <div className="relative overflow-hidden rounded-lg border-[5px] border-zinc-800 bg-zinc-950 shadow-[0_18px_40px_rgba(0,0,0,0.65)] ring-1 ring-white/10">
                  {/* TV Screen Content (recreating the Santander "Abra Sua Conta" TV page) */}
                  <div className="relative overflow-hidden bg-white text-zinc-900">
                    {/* Top Santander Navbar */}
                    <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-3.5 py-2 sm:px-5">
                      <div className="flex items-center gap-1.5 text-[#EC0000]">
                        <SantanderFlame className="size-4 sm:size-5" />
                        <span className="text-sm font-bold tracking-tight sm:text-base">
                          Santander
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveTab("onboarding")}
                        className="rounded-sm bg-[#EC0000] px-2.5 py-1 text-[10px] font-semibold text-white transition hover:bg-[#c80000] sm:px-3 sm:text-[11px]"
                      >
                        {t.ctaButton}
                      </button>
                    </div>

                    {/* Split Hero Banner */}
                    <div className="relative grid grid-cols-1 sm:grid-cols-12">
                      {/* Left dark panel: Woman holding red Santander card */}
                      <div className="relative flex h-36 items-end justify-center overflow-hidden bg-[#0a0a0d] sm:col-span-5 sm:h-52">
                        <WomanHoldingCardSvg />
                      </div>

                      {/* Right white/red diagonal panel with CONTAS ABERTAS counter */}
                      <div className="relative flex flex-col items-center justify-center overflow-hidden bg-zinc-50 px-4 py-6 sm:col-span-7 sm:h-52 sm:py-4">
                        {/* Diagonal red graphic accent behind the counter card */}
                        <div
                          className="pointer-events-none absolute -bottom-10 -right-12 h-36 w-[130%] -rotate-12 bg-[#EC0000]"
                          aria-hidden="true"
                        />
                        <div
                          className="pointer-events-none absolute -bottom-14 -left-10 h-16 w-[85%] rotate-6 bg-[#c80000]/90"
                          aria-hidden="true"
                        />

                        {/* Elevated white counter card */}
                        <div className="relative z-10 w-full max-w-[260px] border border-zinc-200/90 bg-white px-4 py-4 text-center shadow-[0_10px_28px_rgba(0,0,0,0.16)] sm:px-5 sm:py-5">
                          <p className="text-[11px] font-extrabold tracking-widest text-[#163a5f] sm:text-xs">
                            {t.openAccountsLabel}
                          </p>

                          <div
                            key={pulseKey}
                            className={`mt-2.5 inline-block w-full rounded-sm px-3 py-1.5 font-mono text-2xl font-black tracking-wider text-white shadow-inner tabular-nums transition-transform duration-150 sm:text-[28px] ${
                              milestoneReached
                                ? "bg-gradient-to-r from-[#b80000] via-[#EC0000] to-[#b80000] ring-2 ring-amber-300"
                                : "bg-[#EC0000]"
                            }`}
                          >
                            {formatPtBrNumber(count)}
                          </div>

                          {milestoneReached && (
                            <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-amber-600">
                              ★ {t.milestoneReached}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* TV Bottom Bezel LED */}
                  <div className="flex h-2.5 items-center justify-center bg-zinc-900">
                    <span
                      className={`size-1 rounded-full ${
                        isStreaming ? "animate-pulse bg-emerald-400" : "bg-red-500/80"
                      }`}
                    />
                  </div>
                </div>

                {/* Dual metallic floor-stand poles (like the office TV stand in the photo) */}
                <div className="mx-auto flex w-24 justify-between px-4">
                  <div className="h-4 w-1.5 bg-gradient-to-r from-zinc-600 via-zinc-300 to-zinc-700" />
                  <div className="h-4 w-1.5 bg-gradient-to-r from-zinc-600 via-zinc-300 to-zinc-700" />
                </div>
                <div className="mx-auto h-1.5 w-32 rounded-t bg-zinc-800" />
              </div>

              {/* Interactive Controls */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-panel-border bg-panel px-3 py-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (count >= MILESTONE && !isStreaming) {
                        setCount(INITIAL_COUNT);
                      }
                      setIsStreaming((s) => !s);
                    }}
                    className={`rounded-md px-2.5 py-1 font-medium transition ${
                      isStreaming
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30"
                    }`}
                  >
                    {isStreaming ? `❚❚ ${t.pauseBtn}` : `▶ ${t.playBtn}`}
                  </button>

                  <button
                    type="button"
                    onClick={handleIncrement}
                    className="rounded-md border border-panel-border bg-white/5 px-2.5 py-1 font-medium text-foreground transition hover:bg-white/10"
                  >
                    {t.plusOneBtn}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-md px-2 py-1 text-muted transition hover:text-foreground"
                  >
                    {t.resetBtn}
                  </button>
                </div>

                <span className="font-mono text-[10px] text-muted tabular-nums">
                  {lastEventId
                    ? `${t.liveStreamLabel}: AccountOpened #${formatPtBrNumber(lastEventId)}`
                    : `${t.liveStreamLabel}: ${formatPtBrNumber(count)} / 3.000.000`}
                </span>
              </div>
            </div>
          )}

          {activeTab === "onboarding" && (
            <form
              onSubmit={handleCompleteOnboarding}
              className="mx-auto max-w-md overflow-hidden rounded-lg border border-zinc-200 bg-white text-xs text-zinc-800 shadow-sm"
            >
              <div className="flex items-center justify-between bg-[#EC0000] px-4 py-2.5 text-white">
                <div className="flex items-center gap-1.5">
                  <SantanderFlame className="size-4 text-white" />
                  <span className="font-bold">{t.stepTitle}</span>
                </div>
                <span className="font-mono text-[10px] text-red-100 tabular-nums">
                  #{formatPtBrNumber(count)}
                </span>
              </div>

              <div className="space-y-3 p-4">
                <p className="text-[11px] text-zinc-500">{t.stepSubtitle}</p>

                <div>
                  <label className="mb-1 block font-medium text-zinc-700">
                    {t.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setOnboardingDone(false);
                    }}
                    className="w-full rounded border border-zinc-300 px-2.5 py-1.5 text-xs text-zinc-900 focus:border-[#EC0000] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-medium text-zinc-700">
                    {t.cpfLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={cpf}
                    onChange={(e) => {
                      setCpf(e.target.value);
                      setOnboardingDone(false);
                    }}
                    className="w-full rounded border border-zinc-300 px-2.5 py-1.5 font-mono text-xs text-zinc-900 focus:border-[#EC0000] focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2 rounded border border-zinc-200 bg-zinc-50 p-2.5">
                  <input
                    type="checkbox"
                    checked={kycVerified}
                    onChange={(e) => {
                      setKycVerified(e.target.checked);
                      setOnboardingDone(false);
                    }}
                    className="accent-[#EC0000]"
                  />
                  <div>
                    <p className="font-semibold text-zinc-800">{t.kycLabel}</p>
                    <p className="text-[10px] text-emerald-700">✓ {t.kycReady}</p>
                  </div>
                </label>

                <div className="flex items-center justify-between rounded border border-red-200 bg-red-50/70 px-3 py-2">
                  <span className="font-medium text-zinc-800">{t.cardLabel}</span>
                  <span className="rounded bg-[#EC0000] px-2 py-0.5 text-[10px] font-bold text-white">
                    SX
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={!kycVerified}
                  className="w-full rounded bg-[#EC0000] py-2 font-semibold text-white transition hover:bg-[#c80000] disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-400"
                >
                  {t.submitOnboarding}
                </button>

                {onboardingDone && (
                  <div className="flex items-center justify-between rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] text-emerald-800">
                    <span>✓ {t.successOnboarding}</span>
                    <button
                      type="button"
                      onClick={() => setActiveTab("tv")}
                      className="font-semibold text-emerald-900 underline"
                    >
                      {t.backToTv}
                    </button>
                  </div>
                )}
              </div>
            </form>
          )}

          {/* Caption */}
          <p className="mt-3 text-xs leading-relaxed text-muted">{t.captions[activeTab]}</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useLocale } from "next-intl";

type LimitsTab = "signup" | "mobile" | "locked";

const copy = {
  pt: {
    badge: "Nova Feature · Jogo Responsável & Compliance",
    tabs: {
      signup: "1. Cadastro (Signup)",
      mobile: "2. Modal Mobile (Configuração)",
      locked: "3. Estado Definido & Termos",
    },
    captions: {
      signup:
        "Fluxo integrado ao cadastro (.bet.br) permitindo configurar Limites de Perda e Limites de Login logo na entrada ou adiar para a conta.",
      mobile:
        "Gate responsivo pós-login: bloqueia depósitos, saques e apostas até que o jogador defina limites maiores que zero por período (Diário, Semanal, Mensal ou Anual).",
      locked:
        "Visualização de compliance com limites ativos bloqueados para edição imediata ('Diário Já está definido') e aceite obrigatório dos Termos e Política de Privacidade.",
    },
    skipLink: "Não quero definir meus limites agora",
    lossLimitTitle: "Limites de Perda",
    loginLimitTitle: "Limites de Login",
    timeLimitMobileTitle: "Limite de tempo no site (HORAS)*",
    periodLabel: "Período de tempo",
    periods: ["Diário", "Semana", "Mensal", "Anual"],
    amountLabel: "Quantidade (R$)",
    hoursLabel: "Tempo de sessão (Horas)",
    zeroError: "Configurações não podem ser definidas como 0.",
    lockedTag: "Diário Já está definido",
    confirmBtn: "Confirmar e Desbloquear",
    unlockedToast: "Limites salvos! Jogos, depósitos e saques desbloqueados.",
  },
  en: {
    badge: "New Feature · Responsible Gaming & Compliance",
    tabs: {
      signup: "1. Signup Flow",
      mobile: "2. Mobile Gate (Setup)",
      locked: "3. Locked State & Terms",
    },
    captions: {
      signup:
        "Integrated into the signup flow (.bet.br), letting players configure Loss and Login Limits upfront or defer them to account settings.",
      mobile:
        "Post-login responsive gate blocking deposits, withdrawals, and gameplay until non-zero limits are configured (Daily, Weekly, Monthly, or Annual).",
      locked:
        "Compliance state displaying active locked limits ('Daily Already Set') alongside mandatory Terms & Privacy Policy acceptance.",
    },
    skipLink: "I don't want to set my limits now",
    lossLimitTitle: "Loss Limits",
    loginLimitTitle: "Login Limits",
    timeLimitMobileTitle: "Website time limit (HOURS)*",
    periodLabel: "Time period",
    periods: ["Daily", "Weekly", "Monthly", "Annual"],
    amountLabel: "Amount (BRL)",
    hoursLabel: "Session duration (Hours)",
    zeroError: "Settings cannot be set to 0.",
    lockedTag: "Daily Already Set",
    confirmBtn: "Confirm & Unlock",
    unlockedToast: "Limits saved! Games, deposits, and withdrawals unlocked.",
  },
};

export function LimitsShowcase() {
  const locale = useLocale();
  const t = locale.startsWith("pt") ? copy.pt : copy.en;

  const [activeTab, setActiveTab] = useState<LimitsTab>("mobile");

  // Estado interativo da aba Signup
  const [skipLimits, setSkipLimits] = useState(false);
  const [signupLoss, setSignupLoss] = useState("");
  const [signupLogin, setSignupLogin] = useState("");

  // Estado interativo da aba Mobile Gate
  const [lossPeriod, setLossPeriod] = useState(1); // Semana
  const [lossAmount, setLossAmount] = useState("1000");
  const [timePeriod, setTimePeriod] = useState(0); // Diário
  const [timeHours, setTimeHours] = useState("2");

  // Estado interativo da aba Locked & Terms
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(true);
  const [confirmed, setConfirmed] = useState(false);

  const isZeroInvalid =
    Number(lossAmount) <= 0 || Number(timeHours) <= 0 || lossAmount === "" || timeHours === "";

  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-panel-border bg-black/40">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-panel-border bg-panel px-4 py-2.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {t.badge}
        </span>

        <div className="flex flex-wrap gap-1 rounded-lg border border-panel-border bg-black/50 p-0.5 text-xs">
          {(["signup", "mobile", "locked"] as LimitsTab[]).map((tab) => (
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

      {/* Body */}
      <div className="p-4 sm:p-5">
        {/* 1. SIGNUP FLOW (image-15.png) */}
        {activeTab === "signup" && (
          <div className="mx-auto max-w-md rounded-lg border border-zinc-200 bg-white p-4 text-xs text-zinc-800 shadow-sm">
            <div className="mb-3 flex items-center justify-between border-b border-zinc-100 pb-2">
              <span className="font-mono text-[10px] text-zinc-400">
                /ptb/authentication/signup
              </span>
              <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                Regulamentação .bet.br
              </span>
            </div>

            <div className="mb-3 text-center">
              <button
                type="button"
                onClick={() => setSkipLimits(!skipLimits)}
                className="text-xs font-medium text-zinc-700 underline decoration-zinc-400 underline-offset-4 hover:text-black"
              >
                {skipLimits
                  ? "✓ Limites adiados (clique para configurar agora)"
                  : t.skipLink}
              </button>
            </div>

            {!skipLimits ? (
              <div className="space-y-3">
                <div>
                  <p className="font-semibold text-zinc-900">{t.lossLimitTitle}</p>
                  <p className="mb-1 text-[11px] text-zinc-500">Período de tempo - Diário</p>
                  <select
                    value={signupLoss}
                    onChange={(e) => setSignupLoss(e.target.value)}
                    className="w-full rounded border border-zinc-300 bg-white px-2.5 py-1.5 text-xs text-zinc-700"
                  >
                    <option value="">Por favor, selecione</option>
                    <option value="200">R$ 200,00 / dia</option>
                    <option value="500">R$ 500,00 / dia</option>
                    <option value="1000">R$ 1.000,00 / dia</option>
                  </select>
                </div>

                <div>
                  <p className="font-semibold text-zinc-900">{t.loginLimitTitle}</p>
                  <p className="mb-1 text-[11px] text-zinc-500">Período de tempo - Diário</p>
                  <select
                    value={signupLogin}
                    onChange={(e) => setSignupLogin(e.target.value)}
                    className="w-full rounded border border-zinc-300 bg-white px-2.5 py-1.5 text-xs text-zinc-700"
                  >
                    <option value="">Por favor, selecione</option>
                    <option value="1h">1 hora por dia</option>
                    <option value="2h">2 horas por dia</option>
                    <option value="4h">4 horas por dia</option>
                  </select>
                </div>

                <p className="text-[10px] leading-relaxed text-zinc-500">
                  Você também pode definir limites semanais e mensais na seção Controles de Aposta,
                  no Menu da Conta.
                </p>
              </div>
            ) : (
              <div className="rounded-md bg-zinc-100 p-3 text-center text-[11px] text-zinc-600">
                O usuário optou por pular no cadastro. O gate obrigatório será exibido no primeiro
                login antes de liberar depósitos e apostas.
              </div>
            )}
          </div>
        )}

        {/* 2. MOBILE GATE SETUP (image-14.png) */}
        {activeTab === "mobile" && (
          <div className="mx-auto max-w-[330px] rounded-[24px] border-2 border-zinc-700 bg-[#0b0e17] p-2.5 shadow-lg">
            <div className="mb-2 flex items-center justify-between px-3 pt-0.5 text-[10px] text-zinc-400">
              <span>18:35</span>
              <span className="h-3 w-16 rounded-full bg-black" />
              <span>5G</span>
            </div>

            <div className="rounded-2xl bg-white p-3.5 text-xs text-zinc-800">
              {isZeroInvalid && (
                <div className="mb-2.5 rounded border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] font-medium text-amber-700">
                  • {t.zeroError}
                </div>
              )}

              {/* Limite de perda */}
              <div className="mb-3.5">
                <p className="font-bold text-zinc-900">Limite de perda (R$)*</p>
                <p className="mt-0.5 text-[10px] leading-snug text-zinc-500">
                  Defina um limite de quanto você pode gastar durante um período de sua escolha.
                </p>

                <p className="mt-2 mb-1 text-[10px] font-medium text-zinc-600">{t.periodLabel}</p>
                <div className="grid grid-cols-4 gap-1">
                  {t.periods.map((p, idx) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setLossPeriod(idx)}
                      className={`rounded border py-1 text-[10px] transition ${
                        lossPeriod === idx
                          ? "border-blue-600 bg-blue-50/60 font-semibold text-blue-900"
                          : "border-zinc-200 text-zinc-600 hover:bg-zinc-50"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <label className="mt-2 block text-[10px] font-medium text-zinc-600">
                  {t.amountLabel}
                </label>
                <input
                  type="number"
                  min={0}
                  value={lossAmount}
                  onChange={(e) => setLossAmount(e.target.value)}
                  placeholder="Digite um valor"
                  className="mt-1 w-full rounded border border-zinc-300 px-2.5 py-1.5 text-xs text-zinc-800 focus:border-blue-600 focus:outline-none"
                />
              </div>

              {/* Limite de tempo */}
              <div>
                <p className="font-bold text-zinc-900">{t.timeLimitMobileTitle}</p>
                <p className="mt-0.5 text-[10px] leading-snug text-zinc-500">
                  Uma vez atingido o limite, sua sessão será encerrada automaticamente.
                </p>

                <p className="mt-2 mb-1 text-[10px] font-medium text-zinc-600">{t.periodLabel}</p>
                <div className="grid grid-cols-4 gap-1">
                  {t.periods.map((p, idx) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setTimePeriod(idx)}
                      className={`rounded border py-1 text-[10px] transition ${
                        timePeriod === idx
                          ? "border-blue-600 bg-blue-50/60 font-semibold text-blue-900"
                          : "border-zinc-200 text-zinc-600 hover:bg-zinc-50"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <label className="mt-2 block text-[10px] font-medium text-zinc-600">
                  {t.hoursLabel}
                </label>
                <input
                  type="number"
                  min={0}
                  value={timeHours}
                  onChange={(e) => setTimeHours(e.target.value)}
                  className="mt-1 w-full rounded border border-zinc-300 px-2.5 py-1.5 text-xs text-zinc-800 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-2 text-center font-mono text-[9px] text-zinc-500">
              dev.sportingtech.dev
            </div>
          </div>
        )}

        {/* 3. LOCKED STATE & TERMS (image (13).png) */}
        {activeTab === "locked" && (
          <div className="mx-auto max-w-lg rounded-lg border border-zinc-200 bg-white p-4 text-xs text-zinc-800 shadow-sm">
            {/* Banner de alerta laranja */}
            <div className="mb-3.5 rounded-md border border-orange-200 bg-orange-50/90 p-3 text-[11px] text-orange-700">
              <ul className="list-disc space-y-1 pl-4">
                <li>
                  Defina esses limites para desbloquear os jogos, apostas esportivas, depósitos e
                  saques.
                </li>
                <li>
                  Você pode alterar esses limites mais tarde em Minha Conta, em Configurações de
                  Limite.
                </li>
                <li>Configurações não podem ser definidas como 0.</li>
              </ul>
            </div>

            {/* Campo travado 1 */}
            <div className="mb-3">
              <p className="font-bold text-zinc-900">Limite de perda (R$)*</p>
              <p className="mb-1.5 text-[11px] text-zinc-500">
                Defina um limite de quanto você pode gastar durante um período de sua escolha.
              </p>
              <div className="flex items-center justify-between rounded border border-zinc-200 bg-zinc-50 px-3 py-2 text-zinc-500">
                <span className="flex items-center gap-1.5 font-mono text-xs">
                  <span aria-hidden="true">🔒</span> R$1,000.00
                </span>
                <span className="text-[11px] text-zinc-400">{t.lockedTag}</span>
              </div>
            </div>

            {/* Campo travado 2 */}
            <div className="mb-3.5">
              <p className="font-bold text-zinc-900">Website time limit</p>
              <p className="mb-1.5 text-[11px] text-zinc-500">
                Uma vez atingido o limite, sua sessão será encerrada e você será desconectado
                automaticamente.
              </p>
              <div className="flex items-center justify-between rounded border border-zinc-200 bg-zinc-50 px-3 py-2 text-zinc-500">
                <span className="flex items-center gap-1.5 font-mono text-xs">
                  <span aria-hidden="true">🔒</span> 30 Minutos
                </span>
                <span className="text-[11px] text-zinc-400">{t.lockedTag}</span>
              </div>
            </div>

            {/* Termos e Condições */}
            <div className="border-t border-zinc-100 pt-3">
              <p className="mb-2 font-bold text-zinc-900">Termos e Condições Atualizados *</p>
              <label className="mb-2 flex cursor-pointer items-start gap-2 text-[11px] text-zinc-700">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => {
                    setAcceptedTerms(e.target.checked);
                    setConfirmed(false);
                  }}
                  className="mt-0.5 rounded accent-blue-600"
                />
                <span>
                  Por favor, revise e aceite os termos atualizados{" "}
                  <span className="text-blue-600 underline">termo</span> para continuar usando
                  nossos serviços.
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-2 text-[11px] text-zinc-700">
                <input
                  type="checkbox"
                  checked={acceptedPrivacy}
                  onChange={(e) => {
                    setAcceptedPrivacy(e.target.checked);
                    setConfirmed(false);
                  }}
                  className="mt-0.5 rounded accent-blue-600"
                />
                <span>
                  Please review and accept the updated terms of the{" "}
                  <span className="text-blue-600 underline">Privacy Policy</span>
                </span>
              </label>

              <div className="mt-3 flex items-center justify-between gap-2">
                {confirmed ? (
                  <span className="text-[11px] font-medium text-emerald-600">
                    ✓ {t.unlockedToast}
                  </span>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  disabled={!acceptedTerms || !acceptedPrivacy}
                  onClick={() => setConfirmed(true)}
                  className="rounded bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-400"
                >
                  {t.confirmBtn}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Legenda */}
        <p className="mt-3 text-xs leading-relaxed text-muted">{t.captions[activeTab]}</p>
      </div>
    </div>
  );
}

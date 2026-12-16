"use client";

import { useState } from "react";
import { useLocale } from "next-intl";

type ViewTab = "before" | "hub" | "modal" | "backoffice";

const copy = {
  pt: {
    badge: "Entrega em Produção · Antes & Depois",
    tabs: {
      before: "Antes (Legado)",
      hub: "Novo Hub (Player)",
      modal: "Modal Detalhes",
      backoffice: "Backoffice",
    },
    captions: {
      before:
        "Layout legado fragmentado em 4 tabelas estáticas (Freebets, Bonuses, Inactive e Casino) sem hierarquia visual ou imagens.",
      hub:
        "Nova experiência unificada em cards com filtros por categoria (All, Casino, Sportbook) e carrosséis de promoções ativas e atribuídas.",
      modal:
        "Modal rico com banner promocional, badge de status, métricas estruturadas (depósito mínimo, rollover, validade) e T&Cs.",
      backoffice:
        "Tela no backoffice (PrimeFaces) para gestão centralizada de conteúdo multi-idioma, thumbnails, categorias e T&Cs sem necessidade de deploy.",
    },
    cmsHint: "Teste editar os campos abaixo para ver refletido na aba 'Modal Detalhes':",
    categoryLabel: "Categoria:",
    descLabel: "Descrição:",
    activeBadge: "Active",
    minDeposit: "Depósito mínimo",
    wagering: "Rollover",
    maxBonus: "Bônus máximo",
    validUntil: "Válido até",
  },
  en: {
    badge: "Production Delivery · Before & After",
    tabs: {
      before: "Before (Legacy)",
      hub: "New Hub (Player)",
      modal: "Details Modal",
      backoffice: "Backoffice",
    },
    captions: {
      before:
        "Fragmented legacy layout split into 4 static tables (Freebets, Bonuses, Inactive, Casino) with no visual hierarchy or banners.",
      hub:
        "Unified card-based experience with category tabs (All, Casino, Sportbook) and carousels for Active and Assigned promotions.",
      modal:
        "Rich promotion modal featuring hero banner, status badge, structured wagering rules (min deposit, rollover, expiry), and T&Cs.",
      backoffice:
        "Backoffice screen (PrimeFaces) for centralized multi-language content, thumbnails, categories, and T&Cs with zero-deploy updates.",
    },
    cmsHint: "Edit the fields below to see live updates in the 'Details Modal' tab:",
    categoryLabel: "Category:",
    descLabel: "Description:",
    activeBadge: "Active",
    minDeposit: "Minimum deposit",
    wagering: "Wagering",
    maxBonus: "Maximum bonus",
    validUntil: "Valid until",
  },
};

export function PromotionsShowcase() {
  const locale = useLocale();
  const t = locale.startsWith("pt") ? copy.pt : copy.en;

  const [activeTab, setActiveTab] = useState<ViewTab>("hub");
  const [categoryFilter, setCategoryFilter] = useState<"All" | "Casino" | "Sportbook">("All");

  const [promoTitle, setPromoTitle] = useState("Bonus Sportbook");
  const [promoDesc, setPromoDesc] = useState(
    "Get started with a massive 100% match bonus on your first deposit, up to €500. Plus, receive 50 free spins on selected slots."
  );
  const [promoCategory, setPromoCategory] = useState<"Sportbook" | "Casino">("Sportbook");
  const [promoActive, setPromoActive] = useState(true);

  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-panel-border bg-black/40">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-panel-border bg-panel px-4 py-2.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {t.badge}
        </span>

        <div className="flex flex-wrap gap-1 rounded-lg border border-panel-border bg-black/50 p-0.5 text-xs">
          {(["before", "hub", "modal", "backoffice"] as ViewTab[]).map((tab) => (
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
        {activeTab === "before" && (
          <div className="space-y-3 font-sans text-xs">
            {["Freebets", "Bonuses", "Inactive Bonuses", "Casino Bonuses"].map((section, idx) => (
              <div key={section} className="overflow-hidden rounded border border-white/10 bg-[#1e232a]">
                <div className="bg-[#28303b] px-3 py-1.5 font-semibold text-white/90">
                  {section}
                </div>
                {idx === 0 ? (
                  <div className="overflow-x-auto bg-white text-zinc-800">
                    <table className="w-full text-left text-[11px]">
                      <thead>
                        <tr className="border-b border-zinc-200 bg-zinc-50 text-zinc-600">
                          <th className="px-2.5 py-1.5">Amount</th>
                          <th className="px-2.5 py-1.5">Promotions</th>
                          <th className="px-2.5 py-1.5">Live / Sport</th>
                          <th className="px-2.5 py-1.5">Min Odd</th>
                          <th className="px-2.5 py-1.5">Expiry Date</th>
                          <th className="px-2.5 py-1.5">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="px-2.5 py-2 font-medium">R$ 59,02</td>
                          <td className="px-2.5 py-2">petar</td>
                          <td className="px-2.5 py-2 text-emerald-600">✓ ✓</td>
                          <td className="px-2.5 py-2">0.00</td>
                          <td className="px-2.5 py-2 text-zinc-500">01-04-2029</td>
                          <td className="px-2.5 py-2">
                            <span className="rounded bg-[#28303b] px-2 py-0.5 text-[10px] text-white">
                              Deactivate
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="bg-white px-3 py-2 text-[11px] text-zinc-400">
                    No active records in legacy table view
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === "hub" && (
          <div className="rounded-lg border border-white/10 bg-[#12151e] p-4 text-white">
            <div className="mb-4 grid grid-cols-3 border-b border-white/10 text-center text-xs">
              {(["All", "Casino", "Sportbook"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`pb-2 transition ${
                    categoryFilter === cat
                      ? "border-b-2 border-emerald-400 font-semibold text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="mb-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-semibold">Assigned Promotions</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                  01
                </span>
              </div>

              {(categoryFilter === "All" || categoryFilter === promoCategory) ? (
                <div
                  onClick={() => setActiveTab("modal")}
                  className="group max-w-[260px] cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-[#1a1f2c] transition hover:border-emerald-400/50"
                >
                  <div className="relative flex h-24 items-center justify-center bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 p-3 text-center">
                    <span className="rounded bg-black/35 px-2.5 py-1 text-xs font-extrabold tracking-wide text-white backdrop-blur-xs">
                      WELCOME BONUS 100%
                    </span>
                    <span className="absolute right-2 top-2 rounded bg-black/50 px-1.5 py-0.5 text-[10px] text-amber-200">
                      {promoCategory}
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-semibold text-white group-hover:text-emerald-300">
                      {promoTitle}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[11px] text-zinc-400">
                      {promoDesc}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between border-t border-white/5 pt-2 text-[10px] text-zinc-400">
                      <span>Click to open modal →</span>
                      <span className="font-mono">T&Cs</span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-zinc-500">
                  No promotions under {categoryFilter} (try switching category in Backoffice tab).
                </p>
              )}
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-semibold">Active Promotions</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                  04
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="rounded-lg border border-white/10 bg-[#1a1f2c] p-2.5 text-center"
                  >
                    <div className="flex h-12 items-center justify-center rounded bg-white/5 text-[10px] text-zinc-500">
                      NO IMAGE
                    </div>
                    <p className="mt-2 truncate font-mono text-[10px] text-zinc-300">
                      stg-bonus-test-{n}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "modal" && (
          <div className="rounded-lg border border-white/10 bg-[#12151e] p-4 text-white">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-semibold">{promoTitle}</h4>
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-zinc-300">
                  {promoCategory}
                </span>
              </div>
              <span
                className={`rounded px-2.5 py-0.5 text-[11px] font-semibold ${
                  promoActive
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : "bg-zinc-700/40 text-zinc-400"
                }`}
              >
                {promoActive ? t.activeBadge : "Hidden"}
              </span>
            </div>

            <div className="mx-auto mb-3 flex h-28 max-w-md items-center justify-center rounded-lg bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 p-4 text-center shadow-inner">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-amber-950">
                  {promoCategory} Offer
                </p>
                <p className="text-lg font-black text-white drop-shadow">
                  WELCOME BONUS 100%
                </p>
              </div>
            </div>

            <p className="mb-3 text-xs leading-relaxed text-zinc-300">{promoDesc}</p>

            <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { label: t.minDeposit, value: "€20" },
                { label: t.wagering, value: "10x" },
                { label: t.maxBonus, value: "€500" },
                { label: t.validUntil, value: "23/11/2026" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded border border-white/10 bg-[#1a1f2c] px-2.5 py-2"
                >
                  <p className="text-[10px] text-zinc-400">{stat.label}</p>
                  <p className="mt-0.5 text-xs font-semibold text-white">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="rounded border border-white/5 bg-black/25 p-2.5 text-[11px] text-zinc-400">
              <p className="mb-1 font-medium text-zinc-300">Terms and Conditions</p>
              <ol className="list-decimal space-y-0.5 pl-4">
                <li>Available to new players with a registered account.</li>
                <li>Minimum deposit of €20 required to qualify.</li>
                <li>Bonus amount must be wagered before withdrawal.</li>
              </ol>
            </div>
          </div>
        )}

        {activeTab === "backoffice" && (
          <div className="overflow-hidden rounded-lg border border-zinc-300 bg-white text-xs text-zinc-800">
            <div className="flex items-center justify-between bg-[#0f2c4c] px-3.5 py-2 font-semibold text-white">
              <span>Configure Promotion · ID #1259</span>
              <span className="font-mono text-[10px] text-sky-200">Quantum CMS</span>
            </div>

            <div className="bg-sky-50 px-3.5 py-1.5 text-[11px] text-sky-900 border-b border-sky-100">
              {t.cmsHint}
            </div>

            <div className="divide-y divide-zinc-200 p-3.5">
              <div className="grid grid-cols-3 items-center py-2">
                <span className="font-medium text-zinc-600">Show Promotion:</span>
                <div className="col-span-2">
                  <button
                    type="button"
                    onClick={() => setPromoActive(!promoActive)}
                    className={`rounded-full px-3 py-0.5 text-[11px] font-semibold transition ${
                      promoActive
                        ? "bg-emerald-600 text-white"
                        : "bg-zinc-200 text-zinc-600"
                    }`}
                  >
                    {promoActive ? "ON (Visible)" : "OFF (Hidden)"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 items-center py-2">
                <label className="font-medium text-zinc-600">{t.categoryLabel}</label>
                <div className="col-span-2">
                  <select
                    value={promoCategory}
                    onChange={(e) => setPromoCategory(e.target.value as "Sportbook" | "Casino")}
                    className="w-full max-w-xs rounded border border-zinc-300 bg-white px-2 py-1 text-xs"
                  >
                    <option value="Sportbook">Sportbook</option>
                    <option value="Casino">Casino</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 items-center py-2">
                <label className="font-medium text-zinc-600">Title:</label>
                <div className="col-span-2">
                  <input
                    type="text"
                    value={promoTitle}
                    onChange={(e) => setPromoTitle(e.target.value)}
                    className="w-full rounded border border-zinc-300 px-2.5 py-1 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 items-start py-2">
                <label className="pt-1 font-medium text-zinc-600">{t.descLabel}</label>
                <div className="col-span-2">
                  <textarea
                    rows={2}
                    value={promoDesc}
                    onChange={(e) => setPromoDesc(e.target.value)}
                    className="w-full rounded border border-zinc-300 px-2.5 py-1 text-xs"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <p className="mt-3 text-xs leading-relaxed text-muted">
          {t.captions[activeTab]}
        </p>
      </div>
    </div>
  );
}

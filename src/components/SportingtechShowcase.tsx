"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { PromotionsShowcase } from "./PromotionsShowcase";
import { LimitsShowcase } from "./LimitsShowcase";

export function SportingtechShowcase() {
  const locale = useLocale();
  const isPt = locale.startsWith("pt");
  const [feature, setFeature] = useState<"promotions" | "limits">("promotions");

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] text-muted">
          {isPt ? "Interactive Preview:" : "Interactive Preview:"}
        </span>
        <div className="inline-flex rounded-lg border border-panel-border bg-panel p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setFeature("promotions")}
            className={`rounded-md px-3 py-1 transition ${
              feature === "promotions"
                ? "bg-white/10 font-medium text-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            {isPt ? "1. Gestão de Promoções" : "1. Promotions Hub & CMS"}
          </button>
          <button
            type="button"
            onClick={() => setFeature("limits")}
            className={`rounded-md px-3 py-1 transition ${
              feature === "limits"
                ? "bg-white/10 font-medium text-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            {isPt ? "2. Limites & Jogo Responsável" : "2. Responsible Gaming Limits"}
          </button>
        </div>
      </div>

      {feature === "promotions" ? <PromotionsShowcase /> : <LimitsShowcase />}
    </div>
  );
}

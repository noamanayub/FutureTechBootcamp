import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { dishSummaries, type Category, type Dish } from "../lib/dishes";
import { getDish } from "../lib/dishes.functions";

export const Route = createFileRoute("/dining")({
  head: () => ({
    meta: [
      { title: "Dining — Ravencourt" },
      { name: "description", content: "Ravencourt's dining ledger: forty-five heritage courses across breakfast, luncheon and dinner, in the tradition of the great English estates." },
      { property: "og:title", content: "Dining — Ravencourt" },
      { property: "og:description", content: "Forty-five heritage courses. Breakfast, luncheon and dinner in the tradition of the great English estates." },
    ],
  }),
  component: DiningPage,
});

const CATS: { id: Category; label: string; sub: string }[] = [
  { id: "breakfast", label: "Breakfast", sub: "The Morning Sideboard" },
  { id: "lunch",     label: "Luncheon",  sub: "The Midday Table" },
  { id: "dinner",    label: "Dinner",    sub: "The Evening Service" },
];

function DiningPage() {
  const [cat, setCat] = useState<Category>("dinner");
  const [openId, setOpenId] = useState<string | null>(null);

  const summaries = dishSummaries(cat);

  return (
    <section className="bg-[color:var(--color-cream)]">
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-8 text-center">
        <p className="eyebrow">The Ledger of the House</p>
        <h1 className="mt-3 font-display text-4xl md:text-6xl">Dining at Ravencourt</h1>
        <div className="fleuron mt-6 mx-auto w-fit"><span aria-hidden>✦</span></div>
        <p className="mt-6 mx-auto max-w-2xl text-[color:var(--color-espresso)]/80 text-lg leading-relaxed">
          Forty-five courses, drawn from the household registers of the great
          English estates. Prices are shown to the guest upon selection.
        </p>
      </div>

      {/* Category tabs */}
      <div className="mx-auto max-w-3xl px-6">
        <div className="grid grid-cols-3 gap-0 border border-[color:var(--color-gold)]/50 bg-[color:var(--color-ivory)]">
          {CATS.map((c) => {
            const active = c.id === cat;
            return (
              <button
                key={c.id}
                onClick={() => { setCat(c.id); setOpenId(null); }}
                className={`px-3 py-5 text-center transition-colors ${active ? "bg-[color:var(--color-chocolate)] text-[color:var(--color-cream)]" : "hover:bg-[color:var(--color-gold)]/10"}`}
              >
                <p className={`font-caps uppercase tracking-[0.22em] text-sm ${active ? "text-[color:var(--color-gold)]" : "text-[color:var(--color-chocolate)]"}`}>{c.label}</p>
                <p className={`mt-1 font-serif italic text-xs ${active ? "text-[color:var(--color-cream)]/70" : "text-[color:var(--color-espresso)]/60"}`}>{c.sub}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dish grid */}
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {summaries.map((d, i) => (
            <button
              key={d.id}
              onClick={() => setOpenId(d.id)}
              className="group text-left bg-[color:var(--color-ivory)] border border-[color:var(--color-gold)]/30 p-6 hover:border-[color:var(--color-gold)] hover:shadow-[0_10px_40px_-15px_rgba(75,46,36,0.35)] transition-all"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="eyebrow text-[0.65rem]">No. {String(i + 1).padStart(2, "0")}</span>
                <span className="text-[color:var(--color-gold)]" aria-hidden>❦</span>
              </div>
              <h3 className="mt-3 font-display text-2xl leading-tight text-[color:var(--color-chocolate)] group-hover:text-[color:var(--color-espresso)]">
                {d.name}
              </h3>
              <div className="hairline my-4 w-12" />
              <p className="font-serif italic text-[color:var(--color-espresso)]/75 leading-relaxed">
                {d.teaser}
              </p>
              <p className="mt-5 font-caps uppercase tracking-[0.22em] text-xs text-[color:var(--color-gold)]">
                Reveal course →
              </p>
            </button>
          ))}
        </div>
      </div>

      {openId && <DishPanel id={openId} onClose={() => setOpenId(null)} />}
    </section>
  );
}

function DishPanel({ id, onClose }: { id: string; onClose: () => void }) {
  const fetchDish = useServerFn(getDish);
  const [dish, setDish] = useState<Dish | null>(null);
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    setState("loading");
    setDish(null);
    fetchDish({ data: { id } })
      .then((d) => { if (!cancelled) { setDish(d); setState("ok"); } })
      .catch(() => { if (!cancelled) setState("error"); });
    return () => { cancelled = true; };
  }, [id, fetchDish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[color:var(--color-espresso)]/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl bg-[color:var(--color-ivory)] border border-[color:var(--color-gold)] shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 h-9 w-9 flex items-center justify-center text-[color:var(--color-espresso)] hover:text-[color:var(--color-gold)] text-2xl"
        >
          ×
        </button>

        <div className="px-8 py-10 md:px-12 md:py-12">
          {state === "loading" && (
            <div className="text-center py-10">
              <span className="eyebrow">The steward is retrieving the card…</span>
            </div>
          )}

          {state === "error" && (
            <div className="text-center py-10">
              <p className="eyebrow">A momentary disturbance</p>
              <p className="mt-3 font-serif italic text-[color:var(--color-espresso)]/80">
                Details unavailable — please ask your server.
              </p>
            </div>
          )}

          {state === "ok" && dish && (
            <>
              <p className="eyebrow text-center">{catLabel(dish.category)}</p>
              <h2 className="mt-3 text-center font-display text-3xl md:text-4xl text-[color:var(--color-chocolate)]">
                {dish.name}
              </h2>
              <div className="fleuron mt-5 mx-auto w-fit"><span aria-hidden>✦</span></div>

              <div className="mt-8">
                <p className="eyebrow">What is Used</p>
                <p className="mt-2 font-serif text-lg leading-relaxed text-[color:var(--color-espresso)]/90">
                  {dish.ingredients}
                </p>
              </div>

              <div className="mt-6">
                <p className="eyebrow">A Note from the House</p>
                <p className="mt-2 font-serif italic text-[color:var(--color-espresso)]/85 leading-relaxed">
                  {dish.history}
                </p>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-[color:var(--color-gold)]/40 pt-6">
                <span className="eyebrow">To the Guest</span>
                <span className="font-display text-3xl text-[color:var(--color-chocolate)]">{dish.price}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function catLabel(c: Category) {
  return c === "breakfast" ? "Breakfast" : c === "lunch" ? "Luncheon" : "Dinner";
}

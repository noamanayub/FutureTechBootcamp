import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import estateImage from "../assets/estate.jpg";

export const Route = createFileRoute("/estate")({
  head: () => ({
    meta: [
      { title: "The Estate — Ravencourt" },
      { name: "description", content: "The heritage and house rules of Ravencourt — a private country estate serving in the tradition of the great English manor houses." },
      { property: "og:title", content: "The Estate — Ravencourt" },
      { property: "og:description", content: "The heritage of Ravencourt: founding, custom, and the standards of the house." },
    ],
  }),
  component: EstatePage,
});

function EstatePage() {
  return (
    <>
      <section className="relative isolate min-h-[55vh] flex items-end bg-[color:var(--color-espresso)]">
        <img src={estateImage} alt="Ravencourt Manor at dusk" className="absolute inset-0 h-full w-full object-cover opacity-55" width={1600} height={1000} />
        <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-espresso)] via-[color:var(--color-espresso)]/40 to-transparent" />
        <div className="relative mx-auto max-w-5xl px-6 pb-16 pt-32 text-[color:var(--color-cream)]">
          <p className="eyebrow">The House</p>
          <h1 className="mt-3 font-display text-4xl md:text-6xl text-[color:var(--color-cream)]">The Estate</h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <p className="eyebrow">Founding</p>
        <h2 className="mt-2 font-display text-3xl md:text-4xl">A House Kept Quietly</h2>
        <div className="hairline my-6 w-24" />
        <div className="space-y-6 font-serif text-lg leading-relaxed text-[color:var(--color-espresso)]/85">
          <p>
            Ravencourt was set upon its grounds in the last century of a very long
            tradition. The house was never a hotel, nor a restaurant in the modern
            sense — it was simply the address at which a certain company preferred
            to dine, and the arrangement outlived the family that made it.
          </p>
          <p>
            The dining room remains as it was: oak-panelled, low-lit, and dressed
            each evening with the same silver that has been carried to table for
            longer than any present guest has been alive. The kitchen keeps a
            registry of recipes drawn from the household ledgers of the great
            English estates, restored one course at a time.
          </p>
          <p>
            Guests are received by the steward. There is no bell, no queue, and no
            waiting list published to the public. An evening at Ravencourt is a
            private matter, arranged in private, and remembered in the same manner.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <EstateNotice />
      </section>
    </>
  );
}

export function EstateNotice() {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[color:var(--color-gold)]/50 bg-[color:var(--color-ivory)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-6 py-5 text-left"
      >
        <span className="flex items-center gap-4">
          <span className="text-[color:var(--color-gold)] text-xl" aria-hidden>⚜</span>
          <span className="font-caps uppercase tracking-[0.28em] text-sm md:text-base text-[color:var(--color-espresso)]">
            House Rules &amp; Heritage
          </span>
        </span>
        <span className={`text-[color:var(--color-gold)] text-2xl transition-transform ${open ? "rotate-45" : ""}`} aria-hidden>+</span>
      </button>

      {open && (
        <div className="px-6 pb-8 pt-2 border-t border-[color:var(--color-gold)]/30">
          <p className="mt-6 font-serif text-lg leading-relaxed text-[color:var(--color-espresso)]/85">
            Ravencourt receives its guests in the tradition of a private members'
            estate. What follows is not a list of restrictions, but the standard
            by which the house has always been run.
          </p>
          <ul className="mt-8 space-y-4 text-[color:var(--color-espresso)]/85">
            {[
              ["Formal attire", "Gentlemen in jacket and tie; ladies in evening dress. Denim, athletic wear and open footwear will not be admitted."],
              ["No children", "For the composure of the room, guests under sixteen are not received."],
              ["Discretion", "Photography, filming and mobile telephones are respectfully asked to remain in the entrance cloakroom."],
              ["Punctuality", "The kitchen serves at a single sitting each evening. Late arrivals cannot be accommodated."],
            ].map(([title, body]) => (
              <li key={title} className="flex gap-4">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[color:var(--color-gold)]" aria-hidden />
                <div>
                  <p className="font-caps uppercase tracking-[0.2em] text-sm text-[color:var(--color-chocolate)]">{title}</p>
                  <p className="mt-1 font-serif leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

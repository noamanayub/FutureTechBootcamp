import { createFileRoute, Link } from "@tanstack/react-router";
import heroImage from "../assets/hero-dining.jpg";
import primaryLogo from "../assets/ravencourt-primary-logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ravencourt — An Evening Reserved for the Worthy" },
      { name: "description", content: "A private estate dining establishment. Heritage cuisine, formal attire, candlelit evenings. Reservations by appointment." },
      { property: "og:title", content: "Ravencourt — An Evening Reserved for the Worthy" },
      { property: "og:description", content: "A private estate dining establishment. Heritage cuisine, formal attire, candlelit evenings. Reservations by appointment." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate min-h-[92vh] flex items-center justify-center overflow-hidden bg-[color:var(--color-espresso)]">
        <img
          src={heroImage}
          alt="Candlelit Ravencourt dining hall"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--color-espresso)]/70 via-[color:var(--color-espresso)]/40 to-[color:var(--color-espresso)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(43,27,23,0.85)_90%)]" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center text-[color:var(--color-cream)]">
          <img src={primaryLogo} alt="Ravencourt crest" className="mx-auto h-40 w-auto md:h-52 drop-shadow-[0_8px_30px_rgba(0,0,0,0.6)]" width={520} height={520} />
          <p className="eyebrow mt-8">Est. MMXXVI</p>
          <h1 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05] text-[color:var(--color-cream)]">
            An Evening Reserved <br className="hidden sm:block" /> for the Worthy
          </h1>
          <div className="fleuron mt-8 mx-auto w-fit"><span aria-hidden>✦</span></div>
          <p className="mt-6 mx-auto max-w-2xl font-serif text-lg md:text-xl text-[color:var(--color-cream)]/85 leading-relaxed">
            Formal attire required. Children are not received. Private dining for
            couples and distinguished company, served by candlelight in the tradition
            of the great English estates.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/reservations" className="btn-primary">Reserve a Table</Link>
            <Link to="/dining" className="btn-outline">View the Menu</Link>
          </div>
        </div>
      </section>

      {/* Feature row */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="eyebrow">The House Offers</p>
          <div className="fleuron mt-4 mx-auto w-fit"><span aria-hidden>✦</span></div>
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {[
              { icon: "⚜", title: "Private Estate Atmosphere", body: "Dark oak, oil portraits and hushed conversation — an entire manor kept quiet for the evening's guests." },
              { icon: "❦", title: "Heritage-Inspired Courses", body: "A menu drawn from centuries of British country-house tradition, prepared without shortcut or spectacle." },
              { icon: "✦", title: "Candlelit Evening Service", body: "Every table dressed with silver candelabra. No overhead light. No music beyond the fire in the hearth." },
            ].map((f) => (
              <article key={f.title} className="flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[color:var(--color-gold)] text-[color:var(--color-gold)] text-2xl">
                  {f.icon}
                </div>
                <h3 className="mt-6 font-display text-2xl">{f.title}</h3>
                <p className="mt-3 max-w-xs text-[color:var(--color-espresso)]/75 leading-relaxed">{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Invitation */}
      <section className="bg-[color:var(--color-ivory)] py-24 border-y border-[color:var(--color-gold)]/30">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="eyebrow">By Invitation of the House</p>
          <h2 className="mt-4 font-display text-3xl md:text-5xl italic">
            “A table at Ravencourt is not booked. It is granted.”
          </h2>
          <div className="fleuron mt-8 mx-auto w-fit"><span aria-hidden>✦</span></div>
          <p className="mt-6 text-lg leading-relaxed text-[color:var(--color-espresso)]/80">
            The estate receives a small number of guests each evening. Reservations
            are considered in the order received and confirmed by the steward.
          </p>
          <div className="mt-10">
            <Link to="/reservations" className="btn-primary">Request an Evening</Link>
          </div>
        </div>
      </section>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/reservations")({
  head: () => ({
    meta: [
      { title: "Reservations — Ravencourt" },
      { name: "description", content: "Request an evening at Ravencourt. Bookings are considered in the order received and confirmed by the steward of the house." },
      { property: "og:title", content: "Reservations — Ravencourt" },
      { property: "og:description", content: "Request an evening at Ravencourt. Bookings are confirmed by the steward." },
    ],
  }),
  component: ReservationsPage,
});

function ReservationsPage() {
  const [sent, setSent] = useState(false);

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-3xl px-6 pt-20 pb-10 text-center">
        <p className="eyebrow">By Appointment of the Steward</p>
        <h1 className="mt-3 font-display text-4xl md:text-6xl">Reservations</h1>
        <div className="fleuron mt-6 mx-auto w-fit"><span aria-hidden>✦</span></div>
        <p className="mt-6 text-[color:var(--color-espresso)]/80 text-lg leading-relaxed">
          The estate receives a small number of guests each evening. Kindly submit
          your request; the steward will reply within three days to confirm your
          table, or to suggest an alternative evening.
        </p>
      </div>

      <div className="mx-auto max-w-2xl px-6 pb-24">
        <div className="border border-[color:var(--color-gold)]/40 bg-[color:var(--color-ivory)] p-8 md:p-12">
          {sent ? (
            <div className="text-center py-10">
              <p className="eyebrow">Received</p>
              <h2 className="mt-3 font-display text-3xl">Your request is with the steward.</h2>
              <div className="fleuron mt-6 mx-auto w-fit"><span aria-hidden>✦</span></div>
              <p className="mt-6 font-serif italic text-[color:var(--color-espresso)]/80">
                A reply will follow to the address you have given. Ravencourt
                thanks you for the courtesy of your interest.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="space-y-6"
            >
              <Field label="Full Name" name="name" required />
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Electronic Mail" name="email" type="email" required />
                <Field label="Telephone" name="phone" type="tel" />
              </div>
              <div className="grid gap-6 sm:grid-cols-3">
                <Field label="Date" name="date" type="date" required />
                <Field label="Time" name="time" type="time" required />
                <Field label="Party" name="party" type="number" min={1} max={12} defaultValue={2} required />
              </div>
              <div>
                <Label>Particular Requests</Label>
                <textarea
                  name="requests"
                  rows={4}
                  className="mt-2 w-full bg-transparent border border-[color:var(--color-gold)]/50 px-4 py-3 font-serif focus:border-[color:var(--color-gold)] focus:outline-none focus:ring-1 focus:ring-[color:var(--color-gold)]"
                  placeholder="Anniversaries, dietary considerations, special seating…"
                />
              </div>
              <p className="text-xs font-serif italic text-[color:var(--color-espresso)]/65 leading-relaxed">
                Formal attire required. Guests under sixteen are not received.
                Submission of this request does not constitute a confirmed reservation.
              </p>
              <div className="pt-2">
                <button type="submit" className="btn-primary w-full sm:w-auto">Submit Request</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}

function Field({
  label, name, type = "text", ...rest
}: { label: string; name: string; type?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        {...rest}
        className="mt-2 w-full bg-transparent border border-[color:var(--color-gold)]/50 px-4 py-3 font-serif focus:border-[color:var(--color-gold)] focus:outline-none focus:ring-1 focus:ring-[color:var(--color-gold)]"
      />
    </label>
  );
}

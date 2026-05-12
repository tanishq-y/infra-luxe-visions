import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Luxe Infra — Book a Free Design Consultation" },
      { name: "description", content: "Get in touch with Luxe Infra. Call 90262 71638 or email infoluxeinfra@gmail.com to book a free interior design consultation." },
      { property: "og:title", content: "Contact — Luxe Infra" },
      { property: "og:description", content: "Book a free design consultation." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-5 py-16">
        <p className="text-sm text-muted-foreground"><Link to="/" className="hover:text-primary">Home</Link> / Contact</p>
        <h1 className="mt-6 font-display text-5xl md:text-6xl">Let's design together</h1>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Tell us about your home and we'll get back within 24 hours with next steps and a free consultation slot.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-5">
            <a href="tel:9026271638" className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40">
              <div className="rounded-xl bg-primary/10 p-3 text-primary"><Phone className="h-5 w-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Call us</div>
                <div className="font-display text-xl">+91 90262 71638</div>
              </div>
            </a>
            <a href="mailto:infoluxeinfra@gmail.com" className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40">
              <div className="rounded-xl bg-primary/10 p-3 text-primary"><Mail className="h-5 w-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Email us</div>
                <div className="font-display text-xl break-all">infoluxeinfra@gmail.com</div>
              </div>
            </a>
            <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
              <div className="rounded-xl bg-primary/10 p-3 text-primary"><MapPin className="h-5 w-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Studio</div>
                <div className="font-display text-xl">India</div>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
              <div className="rounded-xl bg-primary/10 p-3 text-primary"><Clock className="h-5 w-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Hours</div>
                <div className="font-display text-xl">Mon–Sat · 10am – 7pm</div>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="lg:col-span-3 rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-card)]"
          >
            <h2 className="font-display text-2xl">Book a free consultation</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Full Name</span>
                <input required className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
              </label>
              <label className="block">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Phone</span>
                <input required type="tel" className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Email</span>
                <input required type="email" className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Project Type</span>
                <select className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary">
                  <option>Full Home Interiors</option>
                  <option>Modular Kitchen</option>
                  <option>Wardrobes</option>
                  <option>Single Room</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Tell us about your project</span>
                <textarea rows={4} className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
              </label>
            </div>
            <button type="submit" className="mt-6 w-full rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] transition hover:opacity-90">
              {sent ? "Thank you — we'll be in touch!" : "Request Consultation"}
            </button>
          </form>
        </div>
      </section>
    </PageShell>
  );
}

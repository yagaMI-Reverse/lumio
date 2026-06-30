import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "./Reveal";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setEmail("");
  };

  return (
    <section className="container-px py-20 md:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-xl3 border border-line bg-sand/60 bg-grain px-6 py-14 text-center sm:px-12 md:py-20">
          <span className="eyebrow justify-center">
            <span className="h-px w-6 bg-clay" aria-hidden="true" />
            Stay in the light
          </span>
          <h2 className="mx-auto mt-5 max-w-2xl font-serif text-headline font-medium text-balance">
            Early access, quietly delivered
          </h2>
          <p className="mx-auto mt-4 max-w-md text-mute">
            Join the list for first looks at new releases, restocks and the occasional studio note.
            No noise — we promise.
          </p>

          <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-12 flex-1 rounded-full border border-line bg-paper px-5 text-sm text-ink placeholder:text-mute/70 focus-visible:ring-2 focus-visible:ring-forest"
            />
            <button type="submit" className="btn-primary h-12 shrink-0">
              {done ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2} />
                  Subscribed
                </>
              ) : (
                <>
                  Subscribe
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </>
              )}
            </button>
          </form>
          <p className="mt-4 text-xs text-mute" aria-live="polite">
            {done ? "Thanks — check your inbox to confirm." : "Unsubscribe anytime. We respect your inbox."}
          </p>
        </div>
      </Reveal>
    </section>
  );
}

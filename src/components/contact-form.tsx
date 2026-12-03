"use client";

import { Send } from "lucide-react";
import { useState } from "react";

/**
 * Enkelt kontaktskjema uten server: åpner brukerens e-postprogram med
 * emne og tekst ferdig utfylt. Ingen data lagres eller sendes via nettsiden.
 */
export function ContactForm({ email, topics, products }: { email: string; topics: string[]; products: string[] }) {
  const [topic, setTopic] = useState(topics[0]);
  const [product, setProduct] = useState("");
  const [message, setMessage] = useState("");

  const subject = `${topic}${product ? ` – ${product}` : ""}`;
  const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  const field = "mt-2 w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-subtle focus:border-accent focus:outline-none";

  return (
    <form
      className="card space-y-5 p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = href;
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Hva gjelder det?
          <select className={field} value={topic} onChange={(e) => setTopic(e.target.value)}>
            {topics.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium">
          Produkt <span className="font-normal text-subtle">(valgfritt)</span>
          <select className={field} value={product} onChange={(e) => setProduct(e.target.value)}>
            <option value="">Generelt</option>
            {products.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-sm font-medium">
        Melding
        <textarea
          className={`${field} min-h-36 resize-y`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Skriv kort hva det gjelder …"
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-subtle">Åpner e-postprogrammet ditt. Ingenting lagres på nettsiden.</p>
        <button type="submit" className="btn btn-primary">
          <Send className="h-4 w-4" aria-hidden />
          Skriv e-post
        </button>
      </div>
    </form>
  );
}

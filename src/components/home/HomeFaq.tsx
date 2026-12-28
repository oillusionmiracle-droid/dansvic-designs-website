"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type HomeFaqItem = { id: string; q: string; a: string };

export function HomeFaq({ items }: { items: HomeFaqItem[] }) {
  const [open, setOpen] = useState<string | null>(null);
  if (!items.length) return null;
  return (
    <section className="home-faq" aria-labelledby="home-faq-heading">
      <p className="eyebrow">BEFORE YOU STITCH</p>
      <h2 id="home-faq-heading">Frequently asked <em className="text-accent">questions</em></h2>
      <div>
        {items.map((it) => {
          const isOpen = open === it.id;
          return (
            <div key={it.id} className="home-faq-item">
              <button
                type="button"
                className="home-faq-q"
                aria-expanded={isOpen}
                aria-controls={`home-faq-${it.id}`}
                onClick={() => setOpen(isOpen ? null : it.id)}
              >
                <span>{it.q}</span>
                <span className="home-faq-plus" aria-hidden>+</span>
              </button>
              {isOpen && (
                <div id={`home-faq-${it.id}`} className="home-faq-a">
                  <p className="whitespace-pre-line">{it.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <Link href="/faq" className="text-link mt-8">All frequently asked questions <ArrowUpRight size={18} /></Link>
    </section>
  );
}

"use client";

import { useState } from "react";
import type { FAQ } from "@/types";
import { RichText } from "@/components/ui/RichText";

export function FAQSection({ faqs, accent }: { faqs: FAQ[]; accent?: string }) {
  const [open, setOpen] = useState<number | null>(null);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="section">
      <div className="section-center">
        <span className="section-tag">Frequently Asked Questions</span>
        <h2 className="section-title" style={{ marginBottom: "2rem" }}>
          Common Questions
        </h2>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`faq-item${open === i ? " faq-open" : ""}`}
              style={open === i && accent ? ({ "--accent": accent } as React.CSSProperties) : undefined}
            >
              <button
                className="faq-trigger"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{faq.question}</span>
                <span className="faq-icon" aria-hidden="true">
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { siteConfig } from "@/app/lib/site";
import Reveal from "@/app/components/ui/Reveal";
import Highlight from "@/app/components/ui/Highlight";

/*
 * FAQ section: heading on the left, accordion on the right.
 * The accordion is plain <details>/<summary> (no JavaScript): keyboard and
 * screen-reader support come built in, and the shared name="faq" lets only
 * one answer be open at a time. The open/close slide is CSS (globals.css).
 * The same questions are also given to search engines as FAQPage JSON-LD,
 * so answers here are plain text and must match what the page shows.
 */

const faqs = [
  {
    question: "Can I make both GST and non-GST bills?",
    answer: `Yes. This GST billing app for small business creates both bill types.`,
  },
  {
    question: "Can I share bills on WhatsApp or by SMS?",
    answer: "Yes. Share saved bills on WhatsApp or SMS from this invoice app.",
  },
  {
    question: "Can I print bills using a POS printer?",
    answer: "Yes. Connect a compatible POS printer to print receipts with UPI QR.",
  },
  {
    question: `Does BillTrack run without internet?`,
    answer: `Yes. Create bills offline in this mobile billing app and sync online.`,
  },
  {
    question: "Is my shop data safe?",
    answer: "Yes. All your shop bills stay safely encrypted and backed up online.",
  },
  {
    // TODO: list what the Free plan includes (and its limits, if any)
    question: "What is inside the Free plan?",
    answer: "Start setup and billing free with the BillTrack GST Invoice Billing App.",
  },
  {
    question: "How can I reach support?",
    answer: `Email our team anytime at ${siteConfig.email} for quick billing and setup help..`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function FAQs() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[5fr_7fr] lg:gap-16">
        {/* Heading: same style as the other sections, stays in view while scrolling the list */}
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">FAQ</p>
          <h2 id="faq-title" className="mt-6 text-3xl font-bold tracking-tight text-balance text-zinc-900 sm:text-5xl">
            Got <Highlight>questions?</Highlight>
          </h2>
          <p className="mt-6 max-w-md text-lg text-zinc-600">
            Quick, clear answers about everyday shop billing with <span className="whitespace-nowrap">{siteConfig.name}.</span>
          </p>
        </Reveal>

        {/* Accordion */}
        <Reveal delay={150}>
          <div className="border-t border-zinc-200 lg:border-t-0">
            {faqs.map(({ question, answer }, i) => (
              <details key={question} name="faq" open={i === 0} className="faq-item group border-b border-zinc-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                  <h3 className="font-heading text-base font-semibold text-zinc-900 sm:text-lg">{question}</h3>
                  {/* + when closed, − on a filled circle when open */}
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-zinc-900 text-zinc-900 transition-colors duration-200 group-open:bg-zinc-900 group-open:text-white group-hover:border-primary group-hover:text-primary group-open:group-hover:border-primary group-open:group-hover:bg-primary group-open:group-hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
                      <path d="M5 12h14" />
                      <path d="M12 5v14" className="origin-center transition-transform duration-200 group-open:scale-y-0" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-1 max-w-2xl pr-16 pb-6 leading-relaxed text-zinc-600">{answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
    </section>
  );
}

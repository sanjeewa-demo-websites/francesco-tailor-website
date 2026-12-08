import { ArrowIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";

const questions = [
  { question: "Do I need an appointment?", answer: "Check with the shop before visiting, especially for a complex fitting or time-sensitive request. Smaller alterations may be suitable for a walk-in, subject to availability." },
  { question: "How much will my alterations cost?", answer: "The price depends on the garment, material and work required. Bring your garment for an assessment and confirm the quotation before proceeding." },
  { question: "Can you help with urgent alterations?", answer: "Contact the shop with your deadline and a description of the garment. Availability and turnaround depend on the work required and current workload." },
  { question: "What should I bring for a fitting?", answer: "Bring the garment itself and, where relevant, the shoes, undergarments or layers you intend to wear with it. For an occasion, mention the event date." },
  { question: "Can you alter clothing I bought elsewhere?", answer: "If you have an existing garment that needs a better fit or a repair, discuss it with the tailor. Suitability depends on the original construction, fabric and requested change." },
] as const;

export function HomeFaq() {
  return (
    <section className="home-faq" aria-labelledby="faq-heading">
      <Container className="faq-grid">
        <div><p className="eyebrow">GOOD TO KNOW</p><h2 id="faq-heading">A few things before you visit.</h2><p className="faq-intro">If you have a specific garment or deadline in mind, the best next step is to speak with the shop.</p><a className="text-link" href="/contact#visit">Contact details <ArrowIcon /></a></div>
        <div className="faq-list">
          {questions.map((item) => (
            <details name="tailor-faq" key={item.question} className="faq-item">
              <summary><span>{item.question}</span><span className="faq-indicator" aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

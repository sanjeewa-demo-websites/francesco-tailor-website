import { Container } from "@/components/ui/container";

const steps = [
  { number: "01", title: "Bring your garment", description: "Tell the tailor what you’d like to change. Bring the garment along, and any shoes or layers you plan to wear with it." },
  { number: "02", title: "Fit & agree the details", description: "Discuss the fit, fabric and desired result. A garment assessment helps establish the right work, quotation and timing." },
  { number: "03", title: "Collect & enjoy", description: "Try the garment when it’s ready and discuss any final refinements. A good fit makes all the difference." },
] as const;

export function HomeProcess() {
  return (
    <section className="home-process" aria-labelledby="process-heading">
      <Container>
        <div className="editorial-heading">
          <p className="eyebrow">THE TAILORING EXPERIENCE</p>
          <h2 id="process-heading">A better fit, in three steps.</h2>
          <p>From a first conversation to the finishing details, tailoring needn’t be complicated.</p>
        </div>
        <ol className="process-steps">
          {steps.map((step) => (
            <li className="process-step" key={step.number}>
              <span className="process-number" aria-hidden="true">{step.number}</span>
              <h3>{step.title}</h3><p>{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

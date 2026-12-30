import { START_STEPS } from '../data/partnershipData';

export default function StepsSection() {
  return (
    <section className="band" id="steps">
      <div className="in">
        <h2>
          Start your <span>manufacturing business</span>
        </h2>
        <ol className="st four">
          {START_STEPS.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

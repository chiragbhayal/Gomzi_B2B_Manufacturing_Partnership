import { FAQS } from '../data/partnershipData';

export default function FaqSection() {
  return (
    <section className="band pale fq" id="faq">
      <div className="in">
        <h2>
          Before <span>you call</span>
        </h2>
        <div>
          {FAQS.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import { PILLARS } from '../data/partnershipData';
import Picture from './Picture';

export default function OverviewSection() {
  return (
    <section className="band" id="how">
      <div className="in">
        <div className="how">
          <div className="img-wrap">
            <Picture
              name="interior"
              alt="Concept image of the Gomzi Experience Centre interior with product shelves and live sample bar"
              width={1600}
              height={900}
              loading="eager"
            />
          </div>
          <div>
            <h2>
              Own a manufacturing business. <span>Without owning a plant.</span>
            </h2>
            <p className="lead">
              You offer businesses in your city a complete supplement manufacturing
              service. The machines, production team and quality systems are already
              running in Surat, ready to work for your clients.
            </p>
            <blockquote className="mission">
              <span className="mission-tag">Our mission</span>
              <p>
                “To be the most trusted manufacturing partner for India’s next
                generation of supplement brand founders.”
              </p>
              <cite>Dr. Gautam Jani, Founder and Director, Gomzi Lifesciences LLP</cite>
            </blockquote>
          </div>
        </div>
        <ul className="pillars">
          {PILLARS.map((item) => (
            <li key={item.title}>
              <b>{item.title}</b>
              <span>{item.subtitle}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

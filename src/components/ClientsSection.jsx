import { CLIENT_SEGMENTS } from '../data/partnershipData';
import Picture from './Picture';

export default function ClientsSection() {
  return (
    <section className="band pale">
      <div className="in">
        <h2>
          Your clients are <span>already in your city</span>
        </h2>
        <p className="lead">
          You approach them with a complete manufacturing service. One client can
          order many times.
        </p>
        <div className="clients-grid">
          {CLIENT_SEGMENTS.map((seg) => (
            <article key={seg.title} className="client-card">
              <div className="client-photo">
                <Picture
                  name={seg.image}
                  alt={seg.alt}
                  width={1280}
                  height={720}
                />
              </div>
              <div className="client-body">
                <h3>{seg.title}</h3>
                <p className="client-lead">{seg.lead}</p>
                <ul className="tri-list">
                  {seg.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

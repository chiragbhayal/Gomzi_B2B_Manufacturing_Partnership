import { CERTIFICATIONS, PLANT_CAPABILITIES } from '../data/partnershipData';
import Icon from './Icon';
import Picture from './Picture';

export default function PlantSection() {
  return (
    <section className="band">
      <div className="in">
        <div className="plant-top">
          <div>
            <h2>
              Your manufacturing arm <span>is already running</span>
            </h2>
            <p className="lead">
              A certified facility in Surat equipped with blending, filling, sealing
              and packing lines, trained operators and batch-level quality records.
            </p>
            <ul className="cert-row" aria-label="Plant certifications">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.id} className="cert-badge">
                  <div className="cert-logo-box">
                    <img
                      src={cert.src}
                      alt={cert.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <span>{cert.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="img-wrap plant-img">
            <Picture
              name="lab"
              alt="Concept image of a quality control scientist testing samples with a pipette in the lab"
              width={1280}
              height={1518}
            />
          </div>
        </div>

        <ul className="info-grid-3">
          {PLANT_CAPABILITIES.map((item) => (
            <li key={item.id} className="info-card">
              <span className="icon-badge solid">
                <Icon name={item.id} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

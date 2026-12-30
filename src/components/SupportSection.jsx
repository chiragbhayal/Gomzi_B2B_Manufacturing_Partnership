import {
  BACKUP_SUPPORT,
  GROWTH_STAGES,
  PARTNER_IDENTITY,
} from '../data/partnershipData';
import Icon from './Icon';
import Picture from './Picture';

export default function SupportSection() {
  return (
    <section className="band pale support-section">
      <div className="in">
        <div className="role-split">
          <div className="role-media">
            <Picture
              name="lounge"
              alt="Partners and brand founders meeting in the Gomzi Business Lounge"
              width={1248}
              height={832}
            />
          </div>
          <div className="role-copy">
            <span className="wl-eyebrow">Your local role</span>
            <h2>
              In your city, you are <span>the manufacturing partner</span>
            </h2>
            <p className="lead">
              When a gym or brand wants its own product, you are the person they
              call. You walk in with a plant, a team and a product range behind
              you.
            </p>
            <ul className="role-pillars">
              {PARTNER_IDENTITY.map((item) => (
                <li key={item.tag}>
                  <span>{item.tag}</span>
                  <b>{item.title}</b>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
            <p className="role-signoff">
              Your business. <span>Our backing.</span>
            </p>
          </div>
        </div>

        <div className="support-divider">
          <div>
            <span className="wl-eyebrow">Partner support</span>
            <h2>
              You lead. <span>We back you up.</span>
            </h2>
          </div>
        </div>

        <ul className="wl-cat-grid">
          {BACKUP_SUPPORT.map((item) => (
            <li key={item.id} className="wl-cat-card">
              <span className="wl-cat-icon">
                <Icon name={item.id} size={22} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="grow-strip">
          <div className="grow-strip-head">
            <h3>Grow your business</h3>
            <span className="wl-offer-line" aria-hidden="true" />
          </div>
          <ol className="grow-steps">
            {GROWTH_STAGES.map((stage, idx) => (
              <li key={stage.title}>
                <span className="gs-num">0{idx + 1}</span>
                <div>
                  <b>{stage.title}</b>
                  <p>{stage.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

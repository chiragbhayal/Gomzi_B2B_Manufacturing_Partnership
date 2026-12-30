import { PRODUCT_CATEGORIES } from '../data/partnershipData';
import Icon from './Icon';
import Picture from './Picture';

export default function ProductsSection() {
  return (
    <section className="band pale wl-section" id="products">
      <div className="in">
        <div className="wl-hero">
          <div className="wl-hero-copy">
            <span className="wl-eyebrow">White-label model</span>
            <h2>
              White label, <span>in one simple line</span>
            </h2>
            <p className="lead">
              We make the product. Your client sells it under their own brand name.
            </p>

            <div className="wl-formula" aria-label="White label formula">
              <div className="wf-step">
                <span>Your client brings</span>
                <b>Their brand</b>
              </div>
              <span className="wf-op" aria-hidden="true">
                +
              </span>
              <div className="wf-step">
                <span>We bring</span>
                <b>The product</b>
              </div>
              <span className="wf-op" aria-hidden="true">
                =
              </span>
              <div className="wf-step result">
                <span>The result</span>
                <b>Ready to sell</b>
              </div>
            </div>
          </div>

          <div className="wl-hero-media">
            <Picture
              name="client-brands"
              alt="Gomzi white-label nutrition pouches, protein tubs and bottles"
              width={2048}
              height={1152}
            />
          </div>
        </div>

        <div className="wl-offer-head">
          <h3>What you can offer</h3>
          <span className="wl-offer-line" aria-hidden="true" />
        </div>

        <ul className="wl-cat-grid">
          {PRODUCT_CATEGORIES.map((cat) => (
            <li key={cat.id} className="wl-cat-card">
              <span className="wl-cat-icon">
                <Icon name={cat.id} size={22} />
              </span>
              <div>
                <h4>{cat.title}</h4>
                <p>{cat.description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="wl-strip">
          <div className="wl-strip-stat">
            <span className="wl-strip-kicker">Minimum order value</span>
            <b>₹2.5 lakh</b>
            <small>per single white-label run</small>
          </div>
          <div className="wl-strip-stat">
            <span className="wl-strip-kicker">Production timeline</span>
            <b className="light">
              15–20 <span>working days</span>
            </b>
            <small>from confirmation to dispatch</small>
          </div>
          <div className="wl-strip-action">
            <a className="btn" href="#enquire">
              Discuss product range
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

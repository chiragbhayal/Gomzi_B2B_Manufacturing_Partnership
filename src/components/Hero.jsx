import { CONTACT } from '../data/partnershipData';

export default function Hero() {
  return (
    <section className="hero">
      <picture>
        <source type="image/avif" srcSet="/images/hero-storefront.avif?v=2" />
        <img
          src="/images/hero-storefront.jpg?v=2"
          alt="Concept image of a Gomzi Experience Centre storefront in an Indian city street"
          width={1920}
          height={1440}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="in">
        <span className="hero-pill">B2B Manufacturing Partnership</span>
        <h1>
          <span>You build the business.</span>
          <span className="l">We handle the</span>
          <span className="l">manufacturing.</span>
        </h1>
        <p>
          Your own white-label nutrition business, in your own city, with an
          established manufacturer behind you.
        </p>
        <div className="cta">
          <a
            className="btn hero-wa-btn"
            href={CONTACT.whatsappBase}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp us
          </a>
          <a className="btn o" href="#investment">
            See the ₹25 lakh setup
          </a>
        </div>
      </div>
      <svg
        className="wave"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 30C220-10 380 110 640 96S1010 10 1200 34V120H0Z"
          fill="#8fb822"
        />
        <path
          d="M0 48C220 8 380 124 640 110S1010 26 1200 50V120H0Z"
          fill="#fff"
        />
      </svg>
    </section>
  );
}

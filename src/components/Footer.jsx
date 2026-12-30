import { CONTACT } from '../data/partnershipData';

export default function Footer() {
  return (
    <footer>
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H1200V34C1000 4 820 66 600 62S200 14 0 48Z" fill="#dcebb4" />
        <path d="M0 0H1200V20C1000-8 820 52 600 48S200 0 0 34Z" fill="#fff" />
      </svg>
      <div className="in">
        <b>{CONTACT.brand} · B2B Manufacturing Partnership</b>
        <p>
          Plant: {CONTACT.plantAddress}. For information only. Not an offer or a
          contract. The signed agreement sets the final terms. Images marked concept
          are for representation.
        </p>
      </div>
    </footer>
  );
}

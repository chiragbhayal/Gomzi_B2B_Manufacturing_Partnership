import { CONTACT } from '../data/partnershipData';

export default function MobileDock() {
  return (
    <div className="dock">
      <a className="btn" href={CONTACT.phoneHref}>
        Call
      </a>
      <a
        className="btn"
        href={CONTACT.whatsappBase}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp
      </a>
    </div>
  );
}

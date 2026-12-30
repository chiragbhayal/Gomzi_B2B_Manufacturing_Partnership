import { useMemo, useState } from 'react';
import {
  BACKGROUND_OPTIONS,
  CONTACT,
  SPACE_OPTIONS,
} from '../data/partnershipData';
import CustomSelect from './CustomSelect';

// Strip ASCII control characters before composing external WhatsApp URL payloads
function cleanInput(value) {
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim();
}

export default function EnquireSection() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [bgIndex, setBgIndex] = useState(0);
  const [spaceIndex, setSpaceIndex] = useState(0);
  const [errors, setErrors] = useState({});

  const message = useMemo(() => {
    const cleanName = cleanInput(name);
    const cleanCity = cleanInput(city);
    const selectedBg = BACKGROUND_OPTIONS[bgIndex] ?? BACKGROUND_OPTIONS[0];
    const selectedSpace = SPACE_OPTIONS[spaceIndex] ?? SPACE_OPTIONS[0];

    return (
      `Hello, ${cleanName ? `I am ${cleanName}. ` : ''}` +
      `I want to know about the Gomzi B2B Manufacturing Partnership / Experience Centre${cleanCity ? ` in ${cleanCity}` : ''}. ` +
      (bgIndex ? `My background: ${selectedBg}. ` : '') +
      (spaceIndex ? `Space status: ${selectedSpace}.` : 'Please share the next steps for a plant visit.')
    );
  }, [name, city, bgIndex, spaceIndex]);

  const whatsappUrl = `${CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CONTACT.mapsQuery
  )}`;

  const clearError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    const cleanName = cleanInput(name);
    const cleanCity = cleanInput(city);

    if (cleanName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (cleanCity.length < 2) {
      nextErrors.city = 'Please enter your city (at least 2 characters).';
    }
    if (bgIndex === 0) {
      nextErrors.bg = 'Please select your business background.';
    }
    if (spaceIndex === 0) {
      nextErrors.space = 'Please select your space status.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstId = nextErrors.name
        ? 'fname'
        : nextErrors.city
          ? 'fcity'
          : nextErrors.bg
            ? 'fbg'
            : 'fspace';
      document.getElementById(firstId)?.focus();
      return;
    }

    setErrors({});
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="band en" id="enquire">
      <div className="in">
        <div>
          <h2>
            Talk to us <span>about your city</span>
          </h2>
          <a className="ph1" href={CONTACT.phoneHref}>
            {CONTACT.phoneDisplay}
          </a>
          <p className="en-email">
            <a href={CONTACT.emailHref}>{CONTACT.email}</a>
          </p>
          <p>
            <b>{CONTACT.note}</b>
          </p>
          <div className="qr">
            <img
              src="/images/qr.png"
              alt="QR code that opens WhatsApp chat with Gomzi Life Science LLP"
              width={504}
              height={504}
              loading="lazy"
              decoding="async"
            />
            <p>
              Scan to open
              <br />
              WhatsApp
            </p>
          </div>
          <address>
            <b>Surat Manufacturing Plant</b>
            {CONTACT.plantAddress}
            <br />
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          </address>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <h3>Prepare your WhatsApp enquiry</h3>
          <small className="req-note">All fields marked * are required.</small>

          <label htmlFor="fname" className={errors.name ? 'has-error' : undefined}>
            <span>
              Your name
              <span className="req" aria-hidden="true">
                {' '}
                *
              </span>
            </span>
            <input
              id="fname"
              name="name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              maxLength={80}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? 'fname-error' : undefined}
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (cleanInput(e.target.value).length >= 2) clearError('name');
              }}
            />
            {errors.name && (
              <span className="field-err" id="fname-error" role="alert">
                {errors.name}
              </span>
            )}
          </label>

          <label htmlFor="fcity" className={errors.city ? 'has-error' : undefined}>
            <span>
              City
              <span className="req" aria-hidden="true">
                {' '}
                *
              </span>
            </span>
            <input
              id="fcity"
              name="city"
              type="text"
              autoComplete="address-level2"
              required
              minLength={2}
              maxLength={80}
              aria-invalid={errors.city ? true : undefined}
              aria-describedby={errors.city ? 'fcity-error' : undefined}
              placeholder="Enter your city"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                if (cleanInput(e.target.value).length >= 2) clearError('city');
              }}
            />
            {errors.city && (
              <span className="field-err" id="fcity-error" role="alert">
                {errors.city}
              </span>
            )}
          </label>

          <CustomSelect
            id="fbg"
            label="Your background"
            options={BACKGROUND_OPTIONS}
            value={bgIndex}
            required
            isPlaceholder={bgIndex === 0}
            error={errors.bg}
            onChange={(idx) => {
              setBgIndex(idx);
              if (idx > 0) clearError('bg');
            }}
          />

          <CustomSelect
            id="fspace"
            label="500–600 sq. ft. space status"
            options={SPACE_OPTIONS}
            value={spaceIndex}
            required
            isPlaceholder={spaceIndex === 0}
            error={errors.space}
            onChange={(idx) => {
              setSpaceIndex(idx);
              if (idx > 0) clearError('space');
            }}
          />

          <div className="msg" aria-live="polite">
            {message}
          </div>
          <button className="btn" type="submit">
            Open in WhatsApp
          </button>
          <small>WhatsApp opens with this message. You press send there.</small>
        </form>
      </div>
    </section>
  );
}

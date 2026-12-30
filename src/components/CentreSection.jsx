import { useState } from 'react';
import { CENTRE_ZONES } from '../data/partnershipData';
import Picture from './Picture';

export default function CentreSection() {
  const [activeZone, setActiveZone] = useState(1);

  return (
    <section className="band" id="centre">
      <div className="in">
        <h2>
          Your business base: <span>the Experience Centre</span>
        </h2>
        <p className="lead">
          A 500 to 600 sq. ft. address where clients see what they can launch.
          Click or select any zone below to explore the layout.
        </p>

        <div className="centre-layout">
          <div className="floorplan-wrap">
            <svg
              className="floorplan"
              viewBox="0 0 600 540"
              role="img"
              aria-label="Indicative 25 ft by 22 ft Experience Centre floor plan with four zones"
            >
              {/* Dimension labels */}
              <text x="300" y="24" textAnchor="middle" className="fp-dim">
                25 ft
              </text>
              <text
                x="22"
                y="270"
                textAnchor="middle"
                transform="rotate(-90 22 270)"
                className="fp-dim"
              >
                22 ft
              </text>

              {/* Outer walls */}
              <rect
                x="44"
                y="38"
                width="520"
                height="460"
                fill="#f6faed"
                stroke="#22261f"
                strokeWidth="8"
              />

              {/* Zone 1: Product Library */}
              <g
                className={`fp-zone${activeZone === 1 ? ' active' : ''}`}
                onClick={() => setActiveZone(1)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveZone(1);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label="Zone 1: Product Library, about 220 sq. ft."
              >
                <rect x="48" y="42" width="212" height="452" fill="#e9f2d4" />
                {/* Shelving units */}
                <rect x="54" y="64" width="20" height="72" rx="3" fill="#ad8e68" />
                <rect x="54" y="146" width="20" height="72" rx="3" fill="#ad8e68" />
                <rect x="54" y="228" width="20" height="72" rx="3" fill="#ad8e68" />
                <rect x="54" y="310" width="20" height="72" rx="3" fill="#ad8e68" />
                <rect x="54" y="392" width="20" height="82" rx="3" fill="#ad8e68" />
                <rect x="86" y="48" width="150" height="20" rx="3" fill="#ad8e68" />
                <rect x="106" y="108" width="50" height="24" rx="3" fill="#ad8e68" />
                <rect x="172" y="108" width="50" height="24" rx="3" fill="#ad8e68" />
                <rect x="106" y="366" width="50" height="24" rx="3" fill="#ad8e68" />
                <rect x="172" y="366" width="50" height="24" rx="3" fill="#ad8e68" />
                <circle cx="164" cy="222" r="18" className="fp-num-bg" />
                <text x="164" y="228" textAnchor="middle" className="fp-num">
                  1
                </text>
                <text x="164" y="262" textAnchor="middle" className="fp-title">
                  Product Library
                </text>
                <text x="164" y="281" textAnchor="middle" className="fp-area">
                  about 220 sq. ft.
                </text>
              </g>

              {/* Zone 3: Consultation & Office */}
              <g
                className={`fp-zone${activeZone === 3 ? ' active' : ''}`}
                onClick={() => setActiveZone(3)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveZone(3);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label="Zone 3: Consultation and Office, about 90 sq. ft."
              >
                <rect x="260" y="42" width="300" height="140" fill="#dbe6e0" />
                <rect x="452" y="92" width="76" height="34" rx="4" fill="#c79e6e" />
                <circle cx="490" cy="72" r="9" fill="#77a219" />
                <circle cx="472" cy="146" r="8" fill="#77a219" />
                <circle cx="508" cy="146" r="8" fill="#77a219" />
                <circle cx="352" cy="76" r="17" className="fp-num-bg" />
                <text x="352" y="82" textAnchor="middle" className="fp-num">
                  3
                </text>
                <text x="352" y="116" textAnchor="middle" className="fp-title fp-title-sm">
                  Consultation &amp; Office
                </text>
                <text x="352" y="135" textAnchor="middle" className="fp-area fp-area-sm">
                  about 90 sq. ft.
                </text>
              </g>

              {/* Zone 2: Live Sample Bar */}
              <g
                className={`fp-zone${activeZone === 2 ? ' active' : ''}`}
                onClick={() => setActiveZone(2)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveZone(2);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label="Zone 2: Live Sample Bar, about 120 sq. ft."
              >
                <rect x="260" y="182" width="300" height="162" fill="#f7f4e4" />
                {/* Counter + stools */}
                <rect x="312" y="194" width="196" height="15" rx="3" fill="#c79e6e" />
                <rect x="320" y="222" width="180" height="15" rx="3" fill="#22261f" />
                {[342, 387, 433, 478].map((cx) => (
                  <circle key={cx} cx={cx} cy={250} r="6.5" fill="#5f8c12" />
                ))}
                <circle cx="410" cy="283" r="16" className="fp-num-bg" />
                <text x="410" y="289" textAnchor="middle" className="fp-num">
                  2
                </text>
                <text x="410" y="317" textAnchor="middle" className="fp-title fp-title-sm">
                  Live Sample Bar
                </text>
                <text x="410" y="334" textAnchor="middle" className="fp-area fp-area-sm">
                  about 120 sq. ft.
                </text>
              </g>

              {/* Zone 4: Business Lounge */}
              <g
                className={`fp-zone${activeZone === 4 ? ' active' : ''}`}
                onClick={() => setActiveZone(4)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveZone(4);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label="Zone 4: Business Lounge, about 120 sq. ft."
              >
                <rect x="260" y="344" width="300" height="150" fill="#daeac0" />
                <rect x="376" y="356" width="56" height="20" rx="4" fill="#c79e6e" />
                <circle cx="352" cy="366" r="8" fill="#5f8c12" />
                <circle cx="456" cy="366" r="8" fill="#5f8c12" />
                <rect x="330" y="468" width="156" height="18" rx="6" fill="#5f8c12" />
                <rect x="526" y="364" width="20" height="112" rx="6" fill="#5f8c12" />
                <circle cx="404" cy="404" r="16" className="fp-num-bg" />
                <text x="404" y="410" textAnchor="middle" className="fp-num">
                  4
                </text>
                <text x="404" y="438" textAnchor="middle" className="fp-title fp-title-sm">
                  Business Lounge
                </text>
                <text x="404" y="455" textAnchor="middle" className="fp-area fp-area-sm">
                  about 120 sq. ft.
                </text>
              </g>

              {/* Partition walls */}
              <line x1="260" y1="42" x2="260" y2="182" stroke="#6f7a68" strokeWidth="4" />
              <line x1="260" y1="182" x2="560" y2="182" stroke="#6f7a68" strokeWidth="4" />

              {/* Entrance swing arc */}
              <line x1="218" y1="498" x2="314" y2="498" stroke="#f6faed" strokeWidth="9" />
              <path
                d="M218 498 A48 48 0 0 1 314 498"
                fill="none"
                stroke="#22261f"
                strokeWidth="2.5"
              />
              <text x="266" y="528" textAnchor="middle" className="fp-entrance">
                ENTRANCE
              </text>
            </svg>
            <p className="fp-note">
              Indicative plan for a 550 sq. ft. space (220 + 120 + 90 + 120). The
              final layout follows your site.
            </p>
          </div>

          <div className="zone-list">
            {CENTRE_ZONES.map((zone) => {
              const isActive = activeZone === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  className={`zone-btn${isActive ? ' active' : ''}`}
                  onClick={() => setActiveZone(zone.id)}
                  aria-pressed={isActive}
                >
                  <span className="zone-num">{zone.id}</span>
                  <span className="zone-meta">
                    <b>{zone.name}</b>
                    <small>{zone.area}</small>
                    <span>{zone.short}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="walk-head">
          <h3>
            Walk in with an idea. <span>Walk out with a plan.</span>
          </h3>
          <p>Every zone helps you turn a conversation into an order.</p>
        </div>

        <div className="zone-gallery">
          {CENTRE_ZONES.map((zone) => {
            const isActive = activeZone === zone.id;
            return (
              <figure
                key={zone.id}
                className={`zone-card${isActive ? ' active' : ''}`}
                onClick={() => setActiveZone(zone.id)}
              >
                <Picture
                  name={zone.image}
                  alt={zone.alt}
                  width={1280}
                  height={853}
                />
                <figcaption>
                  <span className="z-idx">{zone.id}</span>
                  <div>
                    <b>{zone.action}</b>
                    <span>{zone.actionDesc}</span>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
        <p className="note center-note">
          Ready samples can also reach clients within your city the same day. Concept
          images. Same-day delivery depends on stock, area and order time.
        </p>
      </div>
    </section>
  );
}

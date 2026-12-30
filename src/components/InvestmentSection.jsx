import {
  ASSET_PILLARS,
  CLIENT_LIFECYCLE,
  INVESTMENT_INCLUDED,
  REVENUE_STREAMS,
} from '../data/partnershipData';
import Icon from './Icon';
import Picture from './Picture';

export default function InvestmentSection() {
  return (
    <section className="band pale" id="investment">
      <div className="in">
        <h2>
          One investment <span>to start your business</span>
        </h2>

        <article className="invest-hero">
          <div className="invest-photo">
            <Picture
              name="investment-banner"
              alt="Concept image of the turnkey Gomzi Experience Centre setup"
              width={1600}
              height={467}
            />
          </div>
          <div className="invest-band">
            <div>
              <b className="invest-price">₹25,00,000</b>
              <p className="invest-sub">Total setup investment</p>
              <span className="invest-size">500 to 600 sq. ft. centre</span>
            </div>
            <p className="invest-copy">
              A fixed turnkey setup. The manufacturing plant is already in place at
              our end.
            </p>
          </div>
        </article>

        <h3 className="subhead dark-ink">What it covers</h3>
        <ul className="included-list">
          {INVESTMENT_INCLUDED.map((item) => (
            <li key={item.id}>
              <span className="icon-badge solid">
                <Icon name={item.id} />
              </span>
              <div>
                <b>{item.title}</b>
                <p>{item.description}</p>
              </div>
              <span className="incl-tag">Included</span>
            </li>
          ))}
        </ul>
        <p className="note center-note">
          Rent, salaries, travel, utilities, local licences and stock refills are
          paid by the partner and are not part of this amount.
        </p>

        <div className="earn-block">
          <h2>
            Every client can <span>keep ordering</span>
          </h2>
          <p className="lead">
            You earn on the orders you generate. A strong client list becomes the
            value of your business.
          </p>

          <div className="earn-grid">
            <ul className="stream-list">
              {REVENUE_STREAMS.map((item) => (
                <li key={item.id}>
                  <span className="icon-badge solid">
                    <Icon name={item.id} />
                  </span>
                  <div>
                    <b>{item.title}</b>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <aside className="lifecycle-card">
              <h3>
                One client, <span>over time</span>
              </h3>
              <ol>
                {CLIENT_LIFECYCLE.map((stage) => (
                  <li key={stage.label}>
                    <b>{stage.label}</b>
                    <span>{stage.detail}</span>
                  </li>
                ))}
              </ol>
              <span className="life-badge">A growing account</span>
            </aside>
          </div>

          <div className="building-band">
            <h3>What you are building</h3>
            <ul>
              {ASSET_PILLARS.map((item) => (
                <li key={item.title}>
                  <b>{item.title}</b>
                  <span>{item.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

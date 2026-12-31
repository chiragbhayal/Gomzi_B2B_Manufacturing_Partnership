import {
  ASSET_PILLARS,
  CLIENT_LIFECYCLE,
  INCOME_EXAMPLE,
  INVESTMENT_INCLUDED,
  REVENUE_STREAMS,
} from '../data/partnershipData';
import Icon from './Icon';
import Picture from './Picture';

export default function InvestmentSection() {
  const milestones = INCOME_EXAMPLE.milestones;
  const maxIncome = 1000000;
  const ticks = [
    { val: 1000000, label: '₹10L' },
    { val: 750000, label: '₹7.5L' },
    { val: 500000, label: '₹5L' },
    { val: 250000, label: '₹2.5L' },
    { val: 0, label: '₹0' },
  ];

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

          <div className="income-card">
            <div className="income-head">
              <div>
                <span className="income-eyebrow">{INCOME_EXAMPLE.eyebrow}</span>
                <h3>{INCOME_EXAMPLE.title}</h3>
                <p className="income-sub">
                  Estimated income scaling from 15 to 25 white-label orders (min.{' '}
                  {INCOME_EXAMPLE.minOrderValue} per order).
                </p>
              </div>
              <div className="income-key" aria-hidden="true">
                <i /> Estimated income (INR)
              </div>
            </div>

            <div
              className="exec-chart"
              role="img"
              aria-label="Column graph showing estimated income growing from ₹5,62,500 at 15 orders, to ₹7,50,000 at 20 orders, to ₹9,37,500 at 25 orders."
            >
              <div className="exec-yaxis" aria-hidden="true">
                {ticks.map((t) => (
                  <span key={t.val}>{t.label}</span>
                ))}
              </div>

              <div className="exec-plot">
                <div className="exec-gridlines" aria-hidden="true">
                  {ticks.map((t) => (
                    <span key={t.val} className={t.val === 0 ? 'base' : undefined} />
                  ))}
                </div>

                <div className="exec-columns">
                  {milestones.map((m, idx) => {
                    const heightPct = (m.income / maxIncome) * 100;
                    return (
                      <div key={m.orders} className={`exec-col tier-${idx + 1}`}>
                        <div className="exec-bar-area">
                          <span
                            className="exec-val"
                            style={{ bottom: `calc(${heightPct}% + 10px)` }}
                          >
                            {m.incomeLabel}
                          </span>
                          <div
                            className="exec-bar"
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="exec-xaxis-spacer" aria-hidden="true" />
              <div className="exec-xaxis">
                {milestones.map((m) => (
                  <div key={m.orders} className="exec-xlabel">
                    <b>{m.orders} orders</b>
                    <span>{m.orderValue} order value</span>
                  </div>
                ))}
              </div>
            </div>

            {INCOME_EXAMPLE.note && (
              <p className="income-note">{INCOME_EXAMPLE.note}</p>
            )}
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

import { MARKET_STATS } from '../data/partnershipData';
import Picture from './Picture';

export default function MarketSection() {
  return (
    <section className="band pale">
      <div className="in market">
        <div>
          <h2>
            A growing market <span>needs manufacturers</span>
          </h2>
          <p className="lead">
            India’s nutraceuticals market is estimated at {MARKET_STATS.y2025Full} in
            2025 and projected to reach {MARKET_STATS.y2033Full} by 2033. Behind
            every new brand, someone has to make the product.
          </p>
          <div className="market-card">
            <div className="market-copy">
              <span className="pill">The market</span>
              <h3>
                More than double <span>by 2033</span>
              </h3>
              <p className="source">{MARKET_STATS.source}</p>
            </div>
            <div
              className="market-bars-wrap"
              role="img"
              aria-label={`Bar chart showing India nutraceuticals market growing from ${MARKET_STATS.y2025Full} in 2025 to ${MARKET_STATS.y2033Full} in 2033`}
            >
              <div className="market-bars">
                <div className="m-col">
                  <b className="m-val">
                    {MARKET_STATS.y2025Label}
                    <span>{MARKET_STATS.unitLabel}</span>
                  </b>
                  <span className="m-bar m-2025" />
                </div>
                <div className="m-col">
                  <b className="m-val accent">
                    {MARKET_STATS.y2033Label}
                    <span>{MARKET_STATS.unitLabel}</span>
                  </b>
                  <span className="m-bar m-2033" />
                </div>
              </div>
              <div className="market-years">
                <span>2025 estimate</span>
                <span>2033 projection</span>
              </div>
            </div>
          </div>
        </div>
        <div className="market-side">
          <div className="img-wrap">
            <Picture
              name="shelves"
              alt="Concept image of supplement jars and kraft pouches arranged on Experience Centre shelves"
              width={1600}
              height={800}
            />
          </div>
          <div className="city-callout">
            <b>In your city</b>
            <p>that someone can be you, with our plant doing the production.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

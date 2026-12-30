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
            India’s nutraceuticals market is estimated at $38.8 billion in 2025 and
            projected to reach $85.0 billion by 2033. Behind every new brand,
            someone has to make the product.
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
              className="market-bars"
              role="img"
              aria-label="Bar chart showing India nutraceuticals market growing from $38.8 billion in 2025 to $85.0 billion in 2033"
            >
              <div className="m-col">
                <b className="m-val">{MARKET_STATS.y2025Label}</b>
                <span className="m-bar m-2025" />
                <span className="m-yr">2025 estimate</span>
              </div>
              <div className="m-col">
                <b className="m-val accent">{MARKET_STATS.y2033Label}</b>
                <span className="m-bar m-2033" />
                <span className="m-yr">2033 projection</span>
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

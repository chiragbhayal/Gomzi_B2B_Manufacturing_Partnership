import { GOMZI_HANDLES, YOU_BUILD } from '../data/partnershipData';

export default function RolesSection() {
  return (
    <section className="band">
      <div className="in">
        <h2>
          Two partners. <span>One growing business.</span>
        </h2>
        <p className="lead">
          Each side does what it does best, and both grow with every order.
        </p>
        <div className="two-col">
          <article className="partner-card light">
            <span className="pill">You</span>
            <h3>
              Build <span>the business</span>
            </h3>
            <ol className="num-list">
              {YOU_BUILD.map((item, idx) => (
                <li key={item.title}>
                  <span className="n">{idx + 1}</span>
                  <div>
                    <b>{item.title}</b>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
          <article className="partner-card dark">
            <span className="pill dark">Gomzi</span>
            <h3>
              Handles <span>the manufacturing</span>
            </h3>
            <ol className="num-list">
              {GOMZI_HANDLES.map((item, idx) => (
                <li key={item.title}>
                  <span className="n">{idx + 1}</span>
                  <div>
                    <b>{item.title}</b>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
        </div>
        <div className="term">
          <b>Mutual partnership</b>
          <p>
            You represent our capability in your market. We stand behind every order
            you bring.
          </p>
        </div>
      </div>
    </section>
  );
}

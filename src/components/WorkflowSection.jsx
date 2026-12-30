import { ORDER_WORKFLOW } from '../data/partnershipData';

export default function WorkflowSection() {
  return (
    <section className="band">
      <div className="in">
        <h2>
          From first meeting <span>to repeat orders</span>
        </h2>
        <p className="lead">
          You lead the client side. We run everything behind it.
        </p>

        <ol className="timeline">
          {ORDER_WORKFLOW.map((item) => (
            <li key={item.step} className={`tl-row ${item.side}`}>
              <div className="tl-card">
                <span className="tl-num">{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
              <span className={`tl-pill ${item.side}`}>{item.owner}</span>
              <span className="tl-spacer" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

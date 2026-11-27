const FLOW = [
  { tag: 'model', cls: '', title: 'RentalRequest', text: 'driver, vehicle, days, current state' },
  { tag: 'facade', cls: 'accent', title: 'RentalDesk.submit()', text: 'orchestrates, knows only interfaces' },
  { tag: 'strategy', cls: 'badge-strategy', title: 'RentalValidator', text: 'runs every ValidationRule' },
  { tag: 'state', cls: 'badge-state', title: 'RentalState', text: 'Pending → Approved / Rejected' },
  { tag: 'observer', cls: 'badge-observer', title: 'RentalObserver[]', text: 'ClientNotifier, BlacklistLog' },
];

const COMPARISON: [string, string, string][] = [
  ['Illegal transitions', 'Silently ignored (empty methods)', 'IllegalStateTransitionException with from/to states'],
  ['Blacklist log (spec #3)', 'Not implemented', 'Enum Singleton: thread-safe, append-only, read-only view'],
  ['Who owns the rules', 'The request itself (mixed responsibilities)', 'RentalValidator (SRP), injected into RentalDesk (DIP)'],
  ['Refusal feedback', 'A bare boolean', 'ValidationReport with the reason from every rule'],
  ['Licences & vehicles', 'Map<String, String> with magic strings', 'Type-safe enums; Class 3 includes Class 5'],
  ['State objects', 'A new instance on every transition', 'Stateless shared instances'],
  ['Tests & build', "None; Eclipse-only; .class files committed", '24 JUnit 5 tests, Maven wrapper, GitHub Actions CI'],
];

export default function Architecture() {
  return (
    <section id="architecture" className="section container">
      <div className="section-head">
        <p className="eyebrow">Architecture</p>
        <h2>One request, end to end</h2>
      </div>

      <div className="flow">
        {FLOW.map((n, i) => (
          <div key={n.title} className="flow-step">
            {i > 0 && <span className="flow-arrow" aria-hidden>→</span>}
            <div className={`flow-node ${n.cls === 'accent' ? 'accent' : ''}`}>
              <span className={`badge ${n.cls !== 'accent' ? n.cls : ''}`}>{n.tag}</span>
              <strong>{n.title}</strong>
              <small>{n.text}</small>
            </div>
          </div>
        ))}
      </div>

      <h3 className="sub">From exam submission to portfolio project</h3>
      <div className="table-wrap">
        <table className="compare">
          <thead>
            <tr><th>Concern</th><th>Original exam version</th><th>Refactored version</th></tr>
          </thead>
          <tbody>
            {COMPARISON.map(([concern, before, after]) => (
              <tr key={concern}>
                <td>{concern}</td>
                <td className="before">{before}</td>
                <td className="after">{after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

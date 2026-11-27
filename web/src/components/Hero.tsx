const STATS = [
  ['4', 'design patterns'],
  ['24', 'JUnit 5 tests'],
  ['0', 'if/else on state'],
  ['5', 'SOLID principles'],
];

export default function Hero() {
  return (
    <section className="hero container">
      <p className="eyebrow">Java 21 · OOP · SOLID · Design Patterns</p>
      <h1>
        A car rental desk built on
        <br />
        <span className="gradient">four design patterns.</span>
      </h1>
      <p className="lead">
        Submit a rental request and watch it travel through the system: each validation rule is a <b>Strategy</b>,
        the request's lifecycle is a <b>State</b> machine, and the decision is broadcast to <b>Observers</b>,
        including a tamper-proof <b>Singleton</b> blacklist.
      </p>
      <div className="hero-actions">
        <a href="#simulator" className="btn btn-primary">Try the simulator ↓</a>
        <a href="#code" className="btn btn-ghost">Read the Java source</a>
      </div>
      <ul className="hero-stats">
        {STATS.map(([value, label]) => (
          <li key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

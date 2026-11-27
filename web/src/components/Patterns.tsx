import { Badge } from './Panel';

interface Pattern {
  name: 'Strategy' | 'State' | 'Observer' | 'Singleton';
  requirement: string;
  solution: string;
  principle: string;
  files: string[];
}

const PATTERNS: Pattern[] = [
  {
    name: 'Strategy',
    requirement: 'The owner must be able to add new validation rules at any time without touching the core system.',
    solution: 'Every rule implements ValidationRule. RentalValidator holds a list of them and runs them all, so a new rule is one new class plus one addRule() call.',
    principle: 'Open/Closed',
    files: ['main/validation/ValidationRule.java', 'main/validation/RentalValidator.java', 'main/validation/CriminalRecordRule.java'],
  },
  {
    name: 'State',
    requirement: 'A request is Pending, Approved or Rejected, and transitions are strict: no Approved → Rejected, ever.',
    solution: 'Each state is a class that decides which transitions it allows. RentalRequest delegates to it and contains no if/else on its status. Terminal states throw.',
    principle: 'Single Responsibility',
    files: ['main/state/RentalState.java', 'main/state/PendingState.java', 'main/state/ApprovedState.java', 'main/model/RentalRequest.java'],
  },
  {
    name: 'Observer',
    requirement: 'When a decision is made, notify the customer and also a shared log, with room for more listeners later.',
    solution: 'RentalDesk publishes every decision to a list of RentalObserver. ClientNotifier and BlacklistLog subscribe, and so can a lambda.',
    principle: 'Dependency Inversion',
    files: ['main/notification/RentalObserver.java', 'main/RentalDesk.java', 'main/notification/ClientNotifier.java'],
  },
  {
    name: 'Singleton',
    requirement: 'The blacklist must be centralised, unique and secure against fraud or administrative error.',
    solution: 'BlacklistLog is an enum singleton: one instance per JVM, thread-safe, immune to reflection and serialization. Entries are append-only and exposed read-only.',
    principle: 'Encapsulation',
    files: ['main/notification/BlacklistLog.java', 'main/validation/BlacklistRule.java'],
  },
];

export default function Patterns({ onOpenFile }: { onOpenFile: (path: string) => void }) {
  return (
    <section id="patterns" className="section container">
      <div className="section-head">
        <p className="eyebrow">Under the hood</p>
        <h2>Why each pattern is there</h2>
        <p>Each pattern answers one requirement from the original specification. Open the files to see the real Java.</p>
      </div>

      <div className="pattern-grid">
        {PATTERNS.map((p) => (
          <article key={p.name} className={`pattern pattern-${p.name.toLowerCase()}`}>
            <header>
              <Badge kind={p.name} />
              <span className="principle">{p.principle}</span>
            </header>
            <h3>{p.name}</h3>
            <dl>
              <dt>Requirement</dt>
              <dd>{p.requirement}</dd>
              <dt>Solution</dt>
              <dd>{p.solution}</dd>
            </dl>
            <div className="file-links">
              {p.files.map((f) => (
                <button key={f} className="file-link" onClick={() => onOpenFile(f)}>
                  {f.split('/').pop()}
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

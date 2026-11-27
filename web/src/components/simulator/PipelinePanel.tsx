import { RULES, type RuleId } from '../../data/rules';
import { CheckIcon, CrossIcon } from '../Icons';
import Panel, { Badge } from '../Panel';

export type RowStatus = 'idle' | 'queued' | 'running' | 'pass' | 'fail';

export interface RuleRow {
  status: RowStatus;
  message?: string;
}

interface Props {
  enabled: Record<RuleId, boolean>;
  rows: Partial<Record<RuleId, RuleRow>>;
  verdict: boolean | null;
  running: boolean;
  onToggle: (id: RuleId) => void;
}

export default function PipelinePanel({ enabled, rows, verdict, running, onToggle }: Props) {
  return (
    <Panel step="2" title="Validation pipeline" subtitle={<Badge kind="Strategy" />}>
      <p className="hint">
        Each rule is its own <code>ValidationRule</code> class. Toggle them to change the agency's policy at
        runtime without editing a single existing rule.
      </p>

      <ol className="rules">
        {RULES.map((def) => {
          const row = rows[def.id] ?? { status: 'idle' };
          const on = enabled[def.id];
          return (
            <li key={def.id} className={`rule rule-${on ? row.status : 'off'}`}>
              <div className="rule-status" aria-hidden>
                {row.status === 'pass' && on && <CheckIcon />}
                {row.status === 'fail' && on && <CrossIcon />}
                {row.status === 'running' && on && <span className="spinner" />}
              </div>
              <div className="rule-body">
                <div className="rule-title">
                  <code>{def.className}</code>
                  {def.addedLater && <span className="tag">plug-in</span>}
                </div>
                <small>{on && row.message ? row.message : def.description}</small>
              </div>
              <label className="switch" title={on ? 'validator.removeRule(...)' : 'validator.addRule(...)'}>
                <input type="checkbox" checked={on} disabled={running} onChange={() => onToggle(def.id)} />
                <span />
              </label>
            </li>
          );
        })}
      </ol>

      {verdict !== null && (
        <div className={`verdict ${verdict ? 'ok' : 'ko'}`}>
          <code>report.approved()</code> → <b>{String(verdict)}</b>
        </div>
      )}
    </Panel>
  );
}

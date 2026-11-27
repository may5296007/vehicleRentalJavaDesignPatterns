import { useEffect, useRef } from 'react';
import type { BlacklistEntry } from '../../domain/notification';
import Panel, { Badge } from '../Panel';

export interface InboxMessage {
  id: string;
  text: string;
  approved: boolean;
}

export type TraceKind = 'call' | 'pass' | 'fail' | 'state' | 'notify' | 'error' | 'comment';

export interface TraceLine {
  id: number;
  kind: TraceKind;
  text: string;
}

export function ClientInbox({ messages }: { messages: InboxMessage[] }) {
  return (
    <Panel step="4" title="ClientNotifier" subtitle={<Badge kind="Observer" />}>
      <div className="phone">
        <div className="phone-bar">
          <span>RentalDesk</span>
          <span className="muted">SMS</span>
        </div>
        <ul className="inbox">
          {messages.length === 0 && <li className="empty">Customer messages will appear here.</li>}
          {messages.map((m) => (
            <li key={m.id} className={`bubble ${m.approved ? 'ok' : 'ko'}`}>{m.text}</li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}

export function BlacklistTable({ entries, flash }: { entries: readonly BlacklistEntry[]; flash: boolean }) {
  return (
    <Panel
      step="4"
      title="BlacklistLog"
      subtitle={<span className="badges"><Badge kind="Observer" /><Badge kind="Singleton" /></span>}
      className={flash ? 'flash' : ''}
    >
      <p className="hint">
        One shared, append-only log for the whole agency. Refused drivers are recorded here, and{' '}
        <code>BlacklistRule</code> reads the same instance.
      </p>
      <div className="table-wrap">
        <table className="blacklist">
          <thead>
            <tr><th>Driver</th><th>Request</th><th>Failed rules</th></tr>
          </thead>
          <tbody>
            {entries.length === 0 && (
              <tr className="empty"><td colSpan={3}>No refused drivers yet.</td></tr>
            )}
            {[...entries].reverse().map((e) => (
              <tr key={e.requestId}>
                <td>{e.driverName}</td>
                <td><code>#{e.requestId}</code></td>
                <td>{e.reasons.map((r) => <span key={r} className="reason">{r}</span>)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

export function TraceConsole({ lines }: { lines: TraceLine[] }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: 'smooth' });
  }, [lines]);

  return (
    <Panel step="⌁" title="Execution trace" subtitle={<code className="muted">method calls, in order</code>} className="panel-console">
      <ol className="console" ref={ref}>
        {lines.length === 0 && <li className="t-comment">// Submit a request to see each method call.</li>}
        {lines.map((l) => (
          <li key={l.id} className={`t-${l.kind}`}>{l.text}</li>
        ))}
      </ol>
    </Panel>
  );
}

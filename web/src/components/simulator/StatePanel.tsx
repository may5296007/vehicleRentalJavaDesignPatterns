import type { RentalStatus } from '../../domain/state';
import Panel, { Badge } from '../Panel';

interface Props {
  status: RentalStatus | null;
  edge: 'approve' | 'reject' | null;
  canForce: boolean;
  exception: { text: string; key: number } | null;
  onForce: (action: 'approve' | 'reject') => void;
}

const NODES: { id: RentalStatus; x: number; y: number; w: number }[] = [
  { id: 'PENDING', x: 10, y: 90, w: 118 },
  { id: 'APPROVED', x: 200, y: 20, w: 124 },
  { id: 'REJECTED', x: 200, y: 160, w: 124 },
];

export default function StatePanel({ status, edge, canForce, exception, onForce }: Props) {
  return (
    <Panel step="3" title="Request lifecycle" subtitle={<Badge kind="State" />}>
      <p className="hint">
        The request delegates <code>approve()</code> and <code>reject()</code> to its current state object.
        Terminal states refuse every transition.
      </p>

      <svg className="fsm" viewBox="0 0 330 230" role="img" aria-label="State machine: Pending can move to Approved or Rejected">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" className="arrow-head" />
          </marker>
        </defs>
        <path className={`edge ${edge === 'approve' ? 'edge-active ok' : ''}`} d="M128 100 C 165 100, 165 45, 198 45" markerEnd="url(#arrow)" />
        <path className={`edge ${edge === 'reject' ? 'edge-active ko' : ''}`} d="M128 130 C 165 130, 165 185, 198 185" markerEnd="url(#arrow)" />
        <path className="edge edge-forbidden" d="M262 70 L262 160" />
        <text x="156" y="64" textAnchor="end" className="edge-label">approve()</text>
        <text x="156" y="176" textAnchor="end" className="edge-label">reject()</text>
        <g className="forbidden-x" transform="translate(262 115)">
          <circle r="11" />
          <path d="M-4 -4L4 4M4 -4L-4 4" />
        </g>
        {NODES.map((n) => (
          <g key={n.id} className={`node node-${n.id.toLowerCase()} ${status === n.id ? 'active' : ''}`} transform={`translate(${n.x} ${n.y})`}>
            <rect width={n.w} height="50" rx="12" />
            <text x={n.w / 2} y="30">{n.id}</text>
          </g>
        ))}
      </svg>

      <div className="transition-lab">
        <p className="hint">Try to force a transition on the last request:</p>
        <div className="row">
          <button className="btn btn-ghost btn-sm mono" disabled={!canForce} onClick={() => onForce('approve')}>request.approve()</button>
          <button className="btn btn-ghost btn-sm mono" disabled={!canForce} onClick={() => onForce('reject')}>request.reject()</button>
        </div>
        {exception && (
          <pre key={exception.key} className="exception">{exception.text}</pre>
        )}
      </div>
    </Panel>
  );
}

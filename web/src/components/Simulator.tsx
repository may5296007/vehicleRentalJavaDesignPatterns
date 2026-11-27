import { useRef, useState } from 'react';
import { RentalDesk } from '../domain/desk';
import { RentalRequest } from '../domain/model';
import { BlacklistLog, clientNotifier, type BlacklistEntry } from '../domain/notification';
import { IllegalStateTransitionException, type RentalStatus } from '../domain/state';
import { RentalValidator } from '../domain/validation';
import { DEFAULT_FORM, type Preset, type RequestForm } from '../data/presets';
import { RULES, type RuleId } from '../data/rules';
import RequestPanel from './simulator/RequestPanel';
import PipelinePanel, { type RuleRow } from './simulator/PipelinePanel';
import StatePanel from './simulator/StatePanel';
import { BlacklistTable, ClientInbox, TraceConsole, type InboxMessage, type TraceKind, type TraceLine } from './simulator/ObserverPanels';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const blacklist = BlacklistLog.getInstance();
const initialEnabled = Object.fromEntries(RULES.map((r) => [r.id, r.enabledByDefault])) as Record<RuleId, boolean>;

/** Builds the same object graph as Main.java: a validator with rules and a desk with observers. */
function createDesk(outbox: string[]) {
  const validator = new RentalValidator();
  RULES.filter((r) => r.enabledByDefault).forEach((r) => validator.addRule(r.rule));
  const desk = new RentalDesk(validator);
  desk.subscribe(clientNotifier((message) => outbox.push(message)));
  desk.subscribe(blacklist.onDecision);
  return { validator, desk };
}

export default function Simulator() {
  const outbox = useRef<string[]>([]);
  const system = useRef<ReturnType<typeof createDesk>>(null);
  system.current ??= createDesk(outbox.current);
  const lastRequest = useRef<RentalRequest | null>(null);
  const traceId = useRef(0);

  const [form, setForm] = useState<RequestForm>(DEFAULT_FORM);
  const [enabled, setEnabled] = useState(initialEnabled);
  const [rows, setRows] = useState<Partial<Record<RuleId, RuleRow>>>({});
  const [verdict, setVerdict] = useState<boolean | null>(null);
  const [status, setStatus] = useState<RentalStatus | null>(null);
  const [edge, setEdge] = useState<'approve' | 'reject' | null>(null);
  const [exception, setException] = useState<{ text: string; key: number } | null>(null);
  const [inbox, setInbox] = useState<InboxMessage[]>([]);
  const [entries, setEntries] = useState<readonly BlacklistEntry[]>([]);
  const [flash, setFlash] = useState(false);
  const [trace, setTrace] = useState<TraceLine[]>([]);
  const [running, setRunning] = useState(false);

  const log = (kind: TraceKind, text: string) =>
    setTrace((t) => [...t.slice(-80), { id: ++traceId.current, kind, text }]);

  const toggleRule = (id: RuleId, force?: boolean) => {
    const def = RULES.find((r) => r.id === id)!;
    const next = force ?? !enabled[id];
    if (next === enabled[id]) return;
    const { validator } = system.current!;
    if (next) validator.addRule(def.rule);
    else validator.removeRule(def.rule);
    log('call', `validator.${next ? 'addRule' : 'removeRule'}(${def.className})`);
    setEnabled((e) => ({ ...e, [id]: next }));
    setRows((r) => ({ ...r, [id]: { status: 'idle' } }));
  };

  const applyPreset = (preset: Preset) => {
    setForm(preset.form);
    if (preset.enables) toggleRule(preset.enables, true);
  };

  const submit = async () => {
    if (running) return;
    const { desk } = system.current!;
    const request = new RentalRequest(form.name, form.age, form.license, form.vehicle, form.days);
    outbox.current.length = 0;

    // The domain runs synchronously; the UI then replays each step so you can follow it.
    const report = desk.submit(request);
    const approved = report.approved();
    const active = RULES.filter((r) => enabled[r.id]);

    setRunning(true);
    setException(null);
    setVerdict(null);
    setEdge(null);
    setStatus('PENDING');
    setRows(Object.fromEntries(active.map((r) => [r.id, { status: 'queued' }])));
    log('comment', `// ── request #${request.id} ──`);
    log('call', `new RentalRequest("${request.driverName}", ${form.age}, ${form.license}, ${form.vehicle}, ${form.days})`);
    log('call', 'desk.submit(request)');
    await sleep(350);

    for (const def of active) {
      setRows((r) => ({ ...r, [def.id]: { status: 'running' } }));
      await sleep(420);
      const result = report.results.find((res) => res.ruleName === def.rule.name())!;
      setRows((r) => ({ ...r, [def.id]: { status: result.passed ? 'pass' : 'fail', message: result.message } }));
      log(result.passed ? 'pass' : 'fail', `  ${def.className}.validate() → ${result.passed ? 'PASS' : 'FAIL'}`);
    }
    if (active.length === 0) log('comment', '  // no rules registered: everything is approved');

    await sleep(300);
    setVerdict(approved);
    setEdge(approved ? 'approve' : 'reject');
    log('state', `  request.${approved ? 'approve' : 'reject'}()  // PENDING → ${request.status()}`);
    await sleep(550);
    setStatus(request.status());

    await sleep(350);
    const message = outbox.current[0];
    setInbox((m) => [{ id: request.id, text: message, approved }, ...m].slice(0, 6));
    log('notify', '  ClientNotifier.onDecision()  → SMS sent');
    await sleep(300);
    setEntries(blacklist.getEntries());
    log('notify', `  BlacklistLog.onDecision()  → ${approved ? 'ignored (approved)' : 'entry appended'}`);
    if (!approved) {
      setFlash(true);
      setTimeout(() => setFlash(false), 900);
    }

    lastRequest.current = request;
    setRunning(false);
  };

  const force = (action: 'approve' | 'reject') => {
    const request = lastRequest.current;
    if (!request) return;
    log('call', `request.${action}()`);
    try {
      request[action]();
    } catch (e) {
      if (!(e instanceof IllegalStateTransitionException)) throw e;
      const stateClass = `${e.from.charAt(0)}${e.from.slice(1).toLowerCase()}State`;
      setException({
        key: Date.now(),
        text: `${e.name}: ${e.message}\n    at ${stateClass}.${action}(${stateClass}.java)\n    at RentalRequest.${action}(RentalRequest.java)`,
      });
      log('error', `  ✗ ${e.name}`);
    }
  };

  return (
    <section id="simulator" className="section container">
      <div className="section-head">
        <p className="eyebrow">Interactive</p>
        <h2>The rental desk simulator</h2>
        <p>
          This page runs a TypeScript port of the Java domain model with the same classes and rules. Pick a scenario
          or build your own request.
        </p>
      </div>

      <div className="sim-grid">
        <RequestPanel form={form} running={running} onChange={setForm} onPreset={applyPreset} onSubmit={submit} />
        <PipelinePanel enabled={enabled} rows={rows} verdict={verdict} running={running} onToggle={(id) => toggleRule(id)} />
        <StatePanel status={status} edge={edge} canForce={!running && lastRequest.current !== null} exception={exception} onForce={force} />
      </div>

      <div className="observers">
        <ClientInbox messages={inbox} />
        <BlacklistTable entries={entries} flash={flash} />
        <TraceConsole lines={trace} />
      </div>
    </section>
  );
}

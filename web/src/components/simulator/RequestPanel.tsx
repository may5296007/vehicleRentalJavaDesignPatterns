import type { FormEvent } from 'react';
import { VEHICLES, type LicenseClass, type VehicleType } from '../../domain/model';
import { PRESETS, type Preset, type RequestForm } from '../../data/presets';
import { VehicleIcon } from '../Icons';
import Panel from '../Panel';

interface Props {
  form: RequestForm;
  running: boolean;
  onChange: (form: RequestForm) => void;
  onPreset: (preset: Preset) => void;
  onSubmit: () => void;
}

const LICENSE_OPTIONS: [LicenseClass, string][] = [
  ['CLASS_5', 'Class 5 · Car'],
  ['CLASS_3', 'Class 3 · Truck'],
];

export default function RequestPanel({ form, running, onChange, onPreset, onSubmit }: Props) {
  const set = <K extends keyof RequestForm>(key: K, value: RequestForm[K]) => onChange({ ...form, [key]: value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <Panel step="1" title="New request" subtitle={<code className="muted">new RentalRequest(...)</code>}>
      <div className="presets" aria-label="Scenarios">
        {PRESETS.map((p) => (
          <button key={p.label} type="button" className="chip" onClick={() => onPreset(p)} disabled={running}>
            {p.label}
          </button>
        ))}
      </div>

      <form className="form" onSubmit={submit} autoComplete="off">
        <label className="field">
          <span>Driver name</span>
          <input type="text" value={form.name} maxLength={40} required onChange={(e) => set('name', e.target.value)} />
        </label>

        <label className="field">
          <span>
            Driver age <output>{form.age}</output>
          </span>
          <input type="range" min={16} max={80} value={form.age} onChange={(e) => set('age', +e.target.value)} />
        </label>

        <fieldset className="field">
          <legend>Driver's licence</legend>
          <div className="segmented">
            {LICENSE_OPTIONS.map(([value, label]) => (
              <label key={value}>
                <input type="radio" name="license" checked={form.license === value} onChange={() => set('license', value)} />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="field">
          <legend>Vehicle</legend>
          <div className="vehicles">
            {(Object.keys(VEHICLES) as VehicleType[]).map((type) => (
              <label key={type} className="vehicle">
                <input type="radio" name="vehicle" checked={form.vehicle === type} onChange={() => set('vehicle', type)} />
                <span>
                  <VehicleIcon type={type} />
                  <b>{VEHICLES[type].displayName}</b>
                  <small>{VEHICLES[type].requiredLicense.replace('CLASS_', 'Class ')}</small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="field">
          <span>
            Rental duration <output>{form.days} {form.days === 1 ? 'day' : 'days'}</output>
          </span>
          <input type="range" min={0} max={45} value={form.days} onChange={(e) => set('days', +e.target.value)} />
        </label>

        <button type="submit" className="btn btn-primary btn-block" disabled={running || !form.name.trim()}>
          <code>{running ? 'processing…' : 'desk.submit(request)'}</code>
        </button>
      </form>
    </Panel>
  );
}

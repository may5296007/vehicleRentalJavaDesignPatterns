import type { ReactNode } from 'react';

interface Props {
  step: string;
  title: string;
  subtitle?: ReactNode;
  className?: string;
  children: ReactNode;
}

export default function Panel({ step, title, subtitle, className = '', children }: Props) {
  return (
    <article className={`panel ${className}`}>
      <header className="panel-head">
        <span className="step">{step}</span>
        <div>
          <h3>{title}</h3>
          {subtitle}
        </div>
      </header>
      {children}
    </article>
  );
}

export const Badge = ({ kind }: { kind: 'Strategy' | 'State' | 'Observer' | 'Singleton' }) => (
  <span className={`badge badge-${kind.toLowerCase()}`}>{kind}</span>
);

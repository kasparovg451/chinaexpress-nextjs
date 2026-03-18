import { ReactNode } from 'react';

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  muted = false,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  muted?: boolean;
}) {
  return (
    <section id={id} className={muted ? 'section section-muted' : 'section'}>
      <div className="container">
        <div className="section-header">
          {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

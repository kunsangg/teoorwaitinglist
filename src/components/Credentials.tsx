import React from 'react';
import { BadgeCheck } from 'lucide-react';
import { CREDENTIALS } from '../data/credentials';

export const Credentials: React.FC = () => {
  const active = CREDENTIALS.filter((c) => c.active);
  if (active.length === 0) return null;

  return (
    <section className="creds reveal-up" aria-label="Programmes Teoor is part of">
      <p className="creds__label">Backed by</p>
      <ul className="creds__list">
        {active.map((c) => (
          <li key={c.id}>
            <a
              className="creds__item"
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.badge ? (
                <img src={c.badge} alt={c.name} className="creds__badge" loading="lazy" />
              ) : (
                <BadgeCheck size={18} strokeWidth={1.75} className="creds__icon" />
              )}
              <span>
                <strong>{c.name}</strong>
                <em>{c.detail}</em>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

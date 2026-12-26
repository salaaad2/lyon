import type { Era } from '../data/eras';

interface NarrativePanelProps {
  era: Era;
  open: boolean;
  onToggle: () => void;
}

export function NarrativePanel({ era, open, onToggle }: NarrativePanelProps) {
  return (
    <aside className={`narrative${open ? ' open' : ''}`} aria-label="Récit de l’époque">
      <button
        className="narrative-toggle"
        onClick={onToggle}
        aria-expanded={open}
        aria-label={open ? 'Masquer le récit' : 'Afficher le récit'}
      >
        {open ? 'Masquer le récit ▾' : 'Lire le récit ▴'}
      </button>
      <div className="narrative-body">
        <p className="narrative-period" style={{ color: era.accent }}>
          {era.period}
        </p>
        <h2 className="narrative-title" style={{ color: era.accent }}>
          {era.name}
        </h2>
        <p className="narrative-tagline">{era.tagline}</p>
        <div className="narrative-text" key={era.id}>
          {era.narrative.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    </aside>
  );
}

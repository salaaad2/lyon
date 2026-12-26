import type { ViewId } from '../data/geography';

const VIEW_LABELS: Record<ViewId, string> = {
  overview: 'Ensemble',
  oblique: 'Oblique',
  fourviere: 'Fourvière',
  confluence: 'Confluence',
};

interface ViewControlsProps {
  view: ViewId;
  showLabels: boolean;
  onView: (view: ViewId) => void;
  onToggleLabels: () => void;
  onOpenGuide: () => void;
}

export function ViewControls({
  view,
  showLabels,
  onView,
  onToggleLabels,
  onOpenGuide,
}: ViewControlsProps) {
  return (
    <div className="view-controls" role="group" aria-label="Commandes de vue">
      {(Object.keys(VIEW_LABELS) as ViewId[]).map((v) => (
        <button
          key={v}
          className={v === view ? 'active' : ''}
          onClick={() => onView(v)}
          title={`Vue ${VIEW_LABELS[v]}`}
        >
          {VIEW_LABELS[v]}
        </button>
      ))}
      <button
        className={showLabels ? 'active' : ''}
        onClick={onToggleLabels}
        title="Afficher ou masquer les étiquettes"
        aria-pressed={showLabels}
      >
        Étiquettes
      </button>
      <button onClick={onOpenGuide} title="Aide et guide d’utilisation">
        ?
      </button>
    </div>
  );
}

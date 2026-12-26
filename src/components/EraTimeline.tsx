import { ERAS, type EraId } from '../data/eras';

export const AUTO_PLAY_MS = 9000;

interface EraTimelineProps {
  era: EraId;
  playing: boolean;
  onSelect: (id: EraId) => void;
  onTogglePlay: () => void;
}

export function EraTimeline({ era, playing, onSelect, onTogglePlay }: EraTimelineProps) {
  const activeIndex = ERAS.findIndex((e) => e.id === era);

  return (
    <div className="timeline" role="group" aria-label="Curseur des époques">
      <button
        className="timeline-play"
        onClick={onTogglePlay}
        aria-label={playing ? 'Mettre la lecture en pause' : 'Lancer la lecture automatique'}
        title={playing ? 'Pause' : 'Lecture automatique'}
      >
        {playing ? '❚❚' : '▶'}
      </button>
      <div className="timeline-track">
        {ERAS.map((e, i) => (
          <button
            key={e.id}
            className={`timeline-era${e.id === era ? ' active' : ''}`}
            style={e.id === era ? { borderColor: e.color, color: e.accent } : undefined}
            onClick={() => onSelect(e.id)}
            aria-current={e.id === era ? 'true' : undefined}
          >
            <span className="timeline-era-index">{i + 1}</span>
            <span className="timeline-era-name">{e.name}</span>
            <span className="timeline-era-period">{e.period}</span>
            {e.id === era && playing && (
              <span
                key={`${e.id}-${activeIndex}`}
                className="timeline-progress"
                style={{
                  animationDuration: `${AUTO_PLAY_MS}ms`,
                  background: e.color,
                }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

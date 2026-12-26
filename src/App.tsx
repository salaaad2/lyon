import { useCallback, useEffect, useState } from 'react';
import { Scene } from './components/Scene';
import { EraTimeline, AUTO_PLAY_MS } from './components/EraTimeline';
import { NarrativePanel } from './components/NarrativePanel';
import { ViewControls } from './components/ViewControls';
import { Guide } from './components/Guide';
import { ERAS, getEra, type EraId } from './data/eras';
import type { ViewId } from './data/geography';

function nextEra(id: EraId): EraId {
  const idx = ERAS.findIndex((e) => e.id === id);
  return ERAS[(idx + 1) % ERAS.length].id;
}

function App() {
  const [era, setEra] = useState<EraId>('lugdunum');
  const [playing, setPlaying] = useState(false);
  const [view, setView] = useState<ViewId>('overview');
  const [viewNonce, setViewNonce] = useState(0);
  const [showLabels, setShowLabels] = useState(true);
  const [guideOpen, setGuideOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(() => window.innerWidth >= 768);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setEra((current) => nextEra(current));
    }, AUTO_PLAY_MS);
    return () => window.clearInterval(id);
  }, [playing]);

  const handleSelectEra = useCallback((id: EraId) => {
    setEra(id);
    setPlaying(false);
  }, []);

  const handleView = useCallback((v: ViewId) => {
    setView(v);
    setViewNonce((n) => n + 1);
  }, []);

  const currentEra = getEra(era);

  return (
    <main className="app" style={{ ['--era-accent' as string]: currentEra.accent }}>
      <div className="scene-wrap">
        <Scene era={era} view={view} viewNonce={viewNonce} showLabels={showLabels} />
      </div>

      <header className="app-header">
        <h1>Lyon</h1>
        <p>À travers le temps</p>
      </header>

      <NarrativePanel
        era={currentEra}
        open={panelOpen}
        onToggle={() => setPanelOpen((o) => !o)}
      />

      <ViewControls
        view={view}
        showLabels={showLabels}
        onView={handleView}
        onToggleLabels={() => setShowLabels((s) => !s)}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <EraTimeline
        era={era}
        playing={playing}
        onSelect={handleSelectEra}
        onTogglePlay={() => setPlaying((p) => !p)}
      />

      <Guide open={guideOpen} onClose={() => setGuideOpen(false)} />
    </main>
  );
}

export default App;

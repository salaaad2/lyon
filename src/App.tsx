import { useState } from 'react';
import { Scene } from './components/Scene';
import { ERAS, type EraId } from './data/eras';
import type { ViewId } from './data/geography';

function App() {
  const [era, setEra] = useState<EraId>('lugdunum');
  const [view, setView] = useState<ViewId>('overview');
  const [viewNonce, setViewNonce] = useState(0);
  const [showLabels] = useState(true);

  return (
    <main className="app">
      <div className="scene-wrap">
        <Scene era={era} view={view} viewNonce={viewNonce} showLabels={showLabels} />
      </div>
      <div className="dev-bar">
        {ERAS.map((e) => (
          <button key={e.id} onClick={() => setEra(e.id)} disabled={e.id === era}>
            {e.name}
          </button>
        ))}
        <button
          onClick={() => {
            setView('overview');
            setViewNonce((n) => n + 1);
          }}
        >
          Vue
        </button>
      </div>
    </main>
  );
}

export default App;

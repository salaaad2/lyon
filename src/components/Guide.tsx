interface GuideProps {
  open: boolean;
  onClose: () => void;
}

export function Guide({ open, onClose }: GuideProps) {
  if (!open) return null;

  return (
    <div className="guide-overlay" onClick={onClose} role="presentation">
      <div
        className="guide-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Guide d’utilisation"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Lyon — À travers le temps</h2>
        <p className="guide-intro">
          Explorez la ville de Lyon et ses monuments à travers quatre époques, de la
          colonie romaine de Lugdunum au Lyon contemporain.
        </p>
        <ul className="guide-list">
          <li>
            <strong>Curseur des époques</strong> — sélectionnez une période en bas de
            l’écran : les monuments apparaissent et se transforment dans la scène.
          </li>
          <li>
            <strong>Lecture automatique</strong> — le bouton ▶ enchaîne les quatre
            époques toutes les neuf secondes.
          </li>
          <li>
            <strong>Pivoter</strong> — glissez à la souris ou à un doigt pour tourner
            autour de la carte.
          </li>
          <li>
            <strong>Zoomer</strong> — molette, pincement à deux doigts, ou boutons de
            vue pour des cadrages prédéfinis.
          </li>
          <li>
            <strong>Déplacer</strong> — clic droit ou deux doigts pour glisser la vue.
          </li>
          <li>
            <strong>Étiquettes</strong> — affichez ou masquez les noms des monuments.
          </li>
        </ul>
        <button className="guide-close" onClick={onClose}>
          Commencer l’exploration
        </button>
      </div>
    </div>
  );
}

'use client';

import MenuCard from './MenuCard';

const CATEGORY_LABELS = {
  gustari: 'Aperitiv / Gustare',
  sarmale: 'Sarmale',
  'fel-principal': 'Fel Principal',
};

const CATEGORY_KEYS = [
  { id: 'gustari', key: 'gustare' },
  { id: 'sarmale', key: 'sarmale' },
  { id: 'fel-principal', key: 'felPrincipal' },
];

export default function Recommendations({
  recommendations,
  selections,
  onSelect,
  onViewFullMenu,
  onContinue,
  onBack,
}) {
  const allSelected = CATEGORY_KEYS.every(({ key }) => selections[key]);

  return (
    <div className="animate-fade-in px-4">
      <div className="text-center mb-8">
        <p className="text-xs text-amber-600 font-medium tracking-widest uppercase mb-2">
          Recomandate pentru dumneavoastră
        </p>
        <h2 className="font-playfair text-2xl text-stone-900 mb-3">
          Selecția Noastră
        </h2>
        <p className="text-stone-500 text-sm max-w-xs mx-auto leading-relaxed">
          Pe baza preferințelor dvs., am ales variantele care vi se potrivesc cel mai bine.
          Puteți accepta sau personaliza oricare dintre ele.
        </p>
      </div>

      <div className="space-y-6">
        {CATEGORY_KEYS.map(({ id, key }) => {
          const variant = selections[key] || recommendations[key];
          const isSelected = !!selections[key];

          return (
            <div key={id}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-px bg-amber-400" />
                <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
                  {CATEGORY_LABELS[id]}
                </span>
                <div className="flex-1 h-px bg-stone-100" />
                {isSelected && (
                  <span className="text-xs text-amber-600 font-medium">✓ Confirmat</span>
                )}
              </div>
              <MenuCard
                variant={variant}
                categoryLabel={CATEGORY_LABELS[id]}
                isSelected={isSelected}
                showSelectButton={!isSelected}
                showFullMenuButton={!isSelected}
                onSelect={(v) => onSelect(key, v)}
                onViewFullMenu={() => onViewFullMenu(id)}
              />
              {isSelected && (
                <button
                  type="button"
                  onClick={() => onViewFullMenu(id)}
                  className="w-full text-center text-xs text-stone-400 hover:text-stone-600 py-1.5 mt-1 transition-colors underline underline-offset-2"
                >
                  Schimbați selecția
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="mt-8 space-y-3">
        {!allSelected && (
          <p className="text-center text-xs text-stone-400">
            Confirmați fiecare categorie pentru a continua
          </p>
        )}
        <button
          type="button"
          onClick={onContinue}
          disabled={!allSelected}
          className={`w-full py-4 rounded-xl font-medium text-sm transition-all duration-200
            ${allSelected
              ? 'bg-stone-900 text-white hover:bg-stone-800 active:bg-stone-900'
              : 'bg-stone-100 text-stone-400 cursor-not-allowed'
            }`}
        >
          Continuați cu selecția confirmată
          {allSelected && (
            <svg className="w-4 h-4 ml-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          )}
        </button>
        <button type="button" onClick={onBack} className="w-full text-center text-sm text-stone-400 hover:text-stone-600 py-2 transition-colors">
          ← Modificați preferințele
        </button>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import MenuCard from './MenuCard';

const CATEGORY_LABELS = {
  gustari: 'Aperitiv / Gustare',
  sarmale: 'Sarmale',
  'fel-principal': 'Fel Principal',
};

export default function FullMenu({ categoryId, menuData, currentSelection, onConfirm, onBack, directMode, directStep }) {
  const category = menuData.categories.find((c) => c.id === categoryId);
  const [selected, setSelected] = useState(currentSelection || null);

  function handleSelect(variant) {
    setSelected(variant);
  }

  function handleConfirm() {
    if (selected) onConfirm(selected);
  }

  if (!category) return null;

  const backLabel = directMode ? 'Înapoi' : 'Înapoi la recomandări';

  return (
    <div className="animate-fade-in px-4">
      {/* Header */}
      <div className="mb-6">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-stone-400 hover:text-stone-600 transition-colors mb-4"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          {backLabel}
        </button>

        {directMode && directStep && (
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs text-stone-400 font-medium">
              Categoria {directStep.step} din {directStep.total}
            </span>
            <div className="flex-1 h-px bg-stone-100" />
          </div>
        )}

        <p className="text-xs text-amber-600 font-medium tracking-widest uppercase mb-1">
          {CATEGORY_LABELS[categoryId]}
        </p>
        <h2 className="font-playfair text-2xl text-stone-900 mb-2">
          {directMode ? 'Alegeți varianta' : 'Meniu Complet'}
        </h2>
        <p className="text-stone-500 text-sm">
          Alegeți varianta preferată din toate opțiunile disponibile.
        </p>
      </div>

      {/* Grid of all variants */}
      <div className="space-y-5">
        {category.variants.map((variant) => {
          const isSelected = selected?.id === variant.id;
          return (
            <MenuCard
              key={variant.id}
              variant={variant}
              categoryLabel={CATEGORY_LABELS[categoryId]}
              isSelected={isSelected}
              showSelectButton
              showFullMenuButton={false}
              onSelect={handleSelect}
            />
          );
        })}
      </div>

      {/* Confirm button */}
      <div className="sticky bottom-0 bg-white border-t border-stone-100 -mx-4 px-4 py-4 mt-6">
        <button
          type="button"
          onClick={handleConfirm}
          disabled={!selected}
          className={`w-full py-4 rounded-xl font-medium text-sm transition-all duration-200
            ${selected
              ? 'bg-amber-600 text-white hover:bg-amber-700'
              : 'bg-stone-100 text-stone-400 cursor-not-allowed'
            }`}
        >
          {selected
            ? `Confirmați: ${selected.name}`
            : 'Selectați o variantă pentru a continua'}
        </button>
      </div>
    </div>
  );
}

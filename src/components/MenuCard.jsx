'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function MenuCard({
  variant,
  categoryLabel,
  isSelected,
  onSelect,
  showSelectButton,
  showFullMenuButton,
  onViewFullMenu,
}) {
  const [checkedSubs, setCheckedSubs] = useState([]);
  const [imgError, setImgError] = useState(false);

  function toggleSub(idx) {
    setCheckedSubs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  }

  function handleSelect() {
    const selectedSubs = (variant.substitutions || []).map((sub, idx) => ({
      ...sub,
      selected: checkedSubs.includes(idx),
    }));
    onSelect({ ...variant, selectedSubstitutions: selectedSubs });
  }

  const hasSubs = variant.substitutions && variant.substitutions.length > 0;

  return (
    <div
      className={`rounded-2xl overflow-hidden border transition-all duration-300 bg-white
        ${isSelected ? 'border-amber-500 shadow-amber' : 'border-stone-200 shadow-sm hover:shadow-md'}`}
    >
      {/* Image */}
      <div className="relative h-48 bg-stone-100 overflow-hidden">
        {!imgError ? (
          <Image
            src={variant.image}
            alt={variant.name}
            fill
            className="object-cover"
            onError={() => setImgError(true)}
            unoptimized
          />
        ) : (
          <PlaceholderImage name={variant.name} categoryLabel={categoryLabel} />
        )}
        {isSelected && (
          <div className="absolute top-3 right-3 bg-amber-500 text-white rounded-full p-1.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {categoryLabel && (
          <p className="text-xs text-amber-600 font-medium tracking-widest uppercase mb-1">
            {categoryLabel}
          </p>
        )}
        <h3 className="font-playfair text-lg text-stone-900 mb-3">{variant.name}</h3>

        <ul className="space-y-1.5 mb-4">
          {variant.items.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-stone-600">
              <span className="text-amber-500 mt-0.5 flex-shrink-0">◆</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Substitutions */}
        {hasSubs && (
          <div className="border-t border-stone-100 pt-3 mb-4">
            <p className="text-xs font-semibold text-stone-700 mb-2 flex items-center gap-1">
              <span className="text-amber-500">★</span>
              Modificări disponibile la degustare:
            </p>
            <div className="space-y-2">
              {variant.substitutions.map((sub, idx) => (
                <label
                  key={idx}
                  className="flex items-start gap-2.5 cursor-pointer group"
                >
                  <div
                    className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center transition-colors
                      ${checkedSubs.includes(idx) ? 'border-amber-500 bg-amber-500' : 'border-stone-300 group-hover:border-stone-400'}`}
                    onClick={() => toggleSub(idx)}
                  >
                    {checkedSubs.includes(idx) && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={checkedSubs.includes(idx)}
                    onChange={() => toggleSub(idx)}
                  />
                  <span className="text-xs text-stone-600 leading-relaxed">
                    Doresc să înlocuiesc{' '}
                    <span className="font-medium text-stone-800">{sub.original}</span>
                    {' '}cu{' '}
                    <span className="font-medium text-amber-700">{sub.replacement}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-2">
          {showSelectButton && (
            <button
              type="button"
              onClick={handleSelect}
              className={isSelected ? 'btn-secondary w-full text-sm' : 'btn-primary w-full text-sm'}
            >
              {isSelected ? '✓ Selectat' : 'Selectați această variantă'}
            </button>
          )}
          {showFullMenuButton && (
            <button
              type="button"
              onClick={onViewFullMenu}
              className="w-full text-center text-xs text-stone-400 hover:text-stone-600 py-1.5 transition-colors underline underline-offset-2"
            >
              Nu mă convinge, vreau să văd tot meniul
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function PlaceholderImage({ name, categoryLabel }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-stone-100 p-4">
      <div className="text-amber-400 mb-2">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
      </div>
      <p className="font-playfair text-stone-600 text-center text-sm leading-tight">{name}</p>
      {categoryLabel && <p className="text-xs text-stone-400 mt-1">{categoryLabel}</p>}
    </div>
  );
}

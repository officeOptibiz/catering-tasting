'use client';

import { useState } from 'react';
import Image from 'next/image';

const CATEGORY_CONFIG = [
  { key: 'gustare', label: 'Aperitiv / Gustare', emoji: '🍽' },
  { key: 'sarmale', label: 'Sarmale', emoji: '🥘' },
  { key: 'felPrincipal', label: 'Fel Principal', emoji: '🥩' },
];

export default function ReviewAndSubmit({ clientData, selections, onSubmit, onBack, isLoading, error }) {
  const [mentiuni, setMentiuni] = useState('');

  function handleSubmit() {
    onSubmit(mentiuni);
  }

  return (
    <div className="animate-fade-in px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <p className="text-xs text-amber-600 font-medium tracking-widest uppercase mb-2">
          Pasul final
        </p>
        <h2 className="font-playfair text-2xl text-stone-900 mb-3">
          Rezumat Selecție
        </h2>
        <p className="text-stone-500 text-sm max-w-xs mx-auto">
          Verificați selecția înainte de trimitere.
        </p>
      </div>

      {/* Client info */}
      <div className="bg-stone-50 rounded-xl p-4 mb-6 border border-stone-100">
        <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-3">
          Date personale
        </p>
        <div className="space-y-1.5">
          <InfoRow label="Nume" value={`${clientData.prenume} ${clientData.nume}`} />
          <InfoRow label="Eveniment" value={`${clientData.tipEveniment} — ${formatDate(clientData.dataEveniment)}`} />
          <InfoRow label="Telefon" value={clientData.telefon} />
        </div>
      </div>

      {/* Selections */}
      <div className="space-y-4 mb-6">
        {CATEGORY_CONFIG.map(({ key, label, emoji }) => {
          const sel = selections[key];
          if (!sel) return null;
          const activeSubs = (sel.selectedSubstitutions || []).filter((s) => s.selected);
          return (
            <div key={key} className="bg-white rounded-xl border border-stone-200 overflow-hidden">
              {/* Card image strip */}
              <div className="relative h-24 bg-stone-100">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-800/80 to-stone-800/60 flex items-center px-4 gap-3">
                  <span className="text-2xl">{emoji}</span>
                  <div>
                    <p className="text-xs text-amber-200 font-medium uppercase tracking-wider">{label}</p>
                    <p className="font-playfair text-white text-base">{sel.name}</p>
                  </div>
                </div>
              </div>

              {/* Items */}
              <div className="p-4">
                <ul className="space-y-1">
                  {sel.items.map((item, i) => (
                    <li key={i} className="text-xs text-stone-500 flex items-start gap-1.5">
                      <span className="text-amber-400 flex-shrink-0 mt-0.5">◆</span>
                      {item}
                    </li>
                  ))}
                </ul>

                {activeSubs.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-stone-100">
                    <p className="text-xs font-semibold text-stone-600 mb-1.5">
                      ★ Modificări solicitate:
                    </p>
                    <ul className="space-y-1">
                      {activeSubs.map((sub, i) => (
                        <li key={i} className="text-xs text-stone-500">
                          <span className="text-stone-700 font-medium">{sub.original}</span>
                          {' → '}
                          <span className="text-amber-700 font-medium">{sub.replacement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Notes */}
      <div className="mb-6">
        <label className="form-label">Mențiuni suplimentare</label>
        <textarea
          value={mentiuni}
          onChange={(e) => setMentiuni(e.target.value)}
          placeholder="ex: Aș vrea să văd și o variantă vegetariană la degustare..."
          rows={4}
          className="form-input resize-none"
        />
        <p className="text-xs text-stone-400 mt-1">
          Orice preferință sau cerință specială pentru echipa noastră.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Submit */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isLoading}
          className="btn-primary w-full py-4 text-base flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Spinner />
              Se trimite...
            </>
          ) : (
            <>
              Trimiteți selecția
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={onBack}
          disabled={isLoading}
          className="w-full text-center text-sm text-stone-400 hover:text-stone-600 py-2 transition-colors"
        >
          ← Modificați selecția
        </button>
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs text-stone-400">{label}</span>
      <span className="text-sm text-stone-700 font-medium">{value}</span>
    </div>
  );
}

function Spinner() {
  return (
    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
    </svg>
  );
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('ro-RO', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

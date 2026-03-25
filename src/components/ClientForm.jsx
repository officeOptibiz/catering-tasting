'use client';

import { useState } from 'react';

const EVENT_TYPES = ['Nunta', 'Botez', 'Aniversare', 'Corporate', 'Altul'];

export default function ClientForm({ onSubmit }) {
  const [data, setData] = useState({
    nume: '',
    prenume: '',
    tipEveniment: '',
    dataEveniment: '',
    telefon: '',
  });
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!data.nume.trim()) e.nume = 'Numele este obligatoriu';
    if (!data.prenume.trim()) e.prenume = 'Prenumele este obligatoriu';
    if (!data.tipEveniment) e.tipEveniment = 'Selectati tipul evenimentului';
    if (!data.dataEveniment) e.dataEveniment = 'Data evenimentului este obligatorie';
    if (!data.telefon.trim()) e.telefon = 'Numarul de telefon este obligatoriu';
    else if (!/^\+?[0-9\s\-()]{7,20}$/.test(data.telefon.trim())) {
      e.telefon = 'Numar de telefon invalid';
    }
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    onSubmit(data);
  }

  function handleChange(field, value) {
    setData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="text-center mb-8 px-4">
        <div className="w-16 h-px bg-amber-500 mx-auto mb-6" />
        <h1 className="font-playfair text-3xl text-stone-900 mb-3">
          Degustare Meniu
        </h1>
        <p className="text-stone-500 text-sm leading-relaxed max-w-xs mx-auto">
          Vă invităm să descoperiți meniul perfect pentru evenimentul dumneavoastră.
          Completați datele de mai jos pentru a începe.
        </p>
        <div className="w-16 h-px bg-amber-500 mx-auto mt-6" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 px-4">
        {/* Nume + Prenume */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="form-label">Nume *</label>
            <input
              type="text"
              value={data.nume}
              onChange={(e) => handleChange('nume', e.target.value)}
              placeholder="ex: Popescu"
              className={`form-input ${errors.nume ? 'border-red-400' : ''}`}
            />
            {errors.nume && <p className="form-error">{errors.nume}</p>}
          </div>
          <div>
            <label className="form-label">Prenume *</label>
            <input
              type="text"
              value={data.prenume}
              onChange={(e) => handleChange('prenume', e.target.value)}
              placeholder="ex: Maria"
              className={`form-input ${errors.prenume ? 'border-red-400' : ''}`}
            />
            {errors.prenume && <p className="form-error">{errors.prenume}</p>}
          </div>
        </div>

        {/* Tip eveniment */}
        <div>
          <label className="form-label">Tip eveniment *</label>
          <select
            value={data.tipEveniment}
            onChange={(e) => handleChange('tipEveniment', e.target.value)}
            className={`form-input ${errors.tipEveniment ? 'border-red-400' : ''} ${!data.tipEveniment ? 'text-stone-400' : ''}`}
          >
            <option value="" disabled>Selectați tipul evenimentului</option>
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.tipEveniment && <p className="form-error">{errors.tipEveniment}</p>}
        </div>

        {/* Data eveniment */}
        <div>
          <label className="form-label">Data evenimentului *</label>
          <input
            type="date"
            value={data.dataEveniment}
            onChange={(e) => handleChange('dataEveniment', e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className={`form-input ${errors.dataEveniment ? 'border-red-400' : ''}`}
          />
          {errors.dataEveniment && <p className="form-error">{errors.dataEveniment}</p>}
        </div>

        {/* Telefon */}
        <div>
          <label className="form-label">Număr telefon (WhatsApp) *</label>
          <input
            type="tel"
            value={data.telefon}
            onChange={(e) => handleChange('telefon', e.target.value)}
            placeholder="+40 7XX XXX XXX"
            className={`form-input ${errors.telefon ? 'border-red-400' : ''}`}
          />
          {errors.telefon && <p className="form-error">{errors.telefon}</p>}
          <p className="text-xs text-stone-400 mt-1">
            Veți primi confirmarea selectiei pe WhatsApp.
          </p>
        </div>

        <button type="submit" className="btn-primary w-full mt-6">
          Continuați
          <svg className="w-4 h-4 ml-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </form>
    </div>
  );
}

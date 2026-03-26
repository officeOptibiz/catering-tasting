'use client';

import { useState } from 'react';

const EVENT_TYPES = ['Nunta', 'Botez', 'Aniversare', 'Corporate', 'Altul'];

// Țări relevante pentru clientela românească (diaspora + vecini + intern.)
// digits = numărul exact de cifre așteptat după eliminarea lui 0 (null = orice 6-12)
const COUNTRY_PREFIXES = [
  { code: '+40', flag: '🇷🇴', name: 'România',    digits: 9  },
  { code: '+49', flag: '🇩🇪', name: 'Germania',   digits: null },
  { code: '+39', flag: '🇮🇹', name: 'Italia',     digits: 10 },
  { code: '+44', flag: '🇬🇧', name: 'UK',         digits: 10 },
  { code: '+33', flag: '🇫🇷', name: 'Franța',     digits: 9  },
  { code: '+34', flag: '🇪🇸', name: 'Spania',     digits: 9  },
  { code: '+43', flag: '🇦🇹', name: 'Austria',    digits: null },
  { code: '+32', flag: '🇧🇪', name: 'Belgia',     digits: 9  },
  { code: '+41', flag: '🇨🇭', name: 'Elveția',    digits: 9  },
  { code: '+31', flag: '🇳🇱', name: 'Olanda',     digits: 9  },
  { code: '+353', flag: '🇮🇪', name: 'Irlanda',   digits: 9  },
  { code: '+48', flag: '🇵🇱', name: 'Polonia',    digits: 9  },
  { code: '+30', flag: '🇬🇷', name: 'Grecia',     digits: 10 },
  { code: '+36', flag: '🇭🇺', name: 'Ungaria',    digits: 9  },
  { code: '+359', flag: '🇧🇬', name: 'Bulgaria',  digits: 9  },
  { code: '+373', flag: '🇲🇩', name: 'Moldova',   digits: 8  },
  { code: '+380', flag: '🇺🇦', name: 'Ucraina',   digits: 9  },
  { code: '+1',  flag: '🇺🇸', name: 'SUA / Canada', digits: 10 },
];

/** Elimină tot ce nu e cifră. */
function digitsOnly(str) {
  return str.replace(/\D/g, '');
}

/**
 * Curăță numărul introdus de utilizator:
 * - elimină spații, cratime, paranteze
 * - dacă începe cu 0, îl elimină (format internațional)
 */
function cleanNumber(raw) {
  const stripped = raw.replace(/[\s\-().]/g, '');
  return stripped.startsWith('0') ? stripped.slice(1) : stripped;
}

/**
 * Returnează { warning, error } pentru combinația prefix + număr.
 * warning = mesaj galben (prea multe cifre etc.)
 * error   = mesaj roșu (blocat la submit)
 */
function validatePhone(prefix, rawNumber) {
  if (!rawNumber.trim()) return { error: 'Numărul de telefon este obligatoriu' };

  const clean = cleanNumber(rawNumber);
  const digits = digitsOnly(clean);
  const country = COUNTRY_PREFIXES.find((c) => c.code === prefix);
  const expectedDigits = country?.digits ?? null;

  // Cifre non-numerice rămase după curățare
  if (/[^\d]/.test(clean)) {
    return { error: 'Introduceți doar cifre' };
  }

  if (digits.length < 6) {
    return { error: 'Numărul este prea scurt' };
  }

  if (digits.length > 12) {
    return { error: `Numărul are prea multe cifre (${digits.length}). Verificați că nu ați inclus prefixul și în câmpul de număr.` };
  }

  if (expectedDigits !== null) {
    if (digits.length > expectedDigits) {
      return {
        warning: `Numărul are ${digits.length} cifre, dar pentru ${country.name} sunt așteptate ${expectedDigits}. Verificați că nu ați inclus un 0 sau prefixul de țară în plus.`,
      };
    }
    if (digits.length < expectedDigits) {
      return {
        warning: `Numărul pare incomplet — pentru ${country.name} sunt așteptate ${expectedDigits} cifre (ați introdus ${digits.length}).`,
      };
    }
  }

  return {};
}

/** Construiește numărul final în format internațional. */
function buildFinalPhone(prefix, rawNumber) {
  const digits = digitsOnly(cleanNumber(rawNumber));
  return `${prefix}${digits}`;
}

export default function ClientForm({ onSubmit }) {
  const [data, setData] = useState({
    nume: '',
    prenume: '',
    tipEveniment: '',
    dataEveniment: '',
    phonePrefix: '+40',
    phoneNumber: '',
  });
  const [errors, setErrors] = useState({});

  const phoneValidation = data.phoneNumber.trim()
    ? validatePhone(data.phonePrefix, data.phoneNumber)
    : {};

  function validate() {
    const e = {};
    if (!data.nume.trim()) e.nume = 'Numele este obligatoriu';
    if (!data.prenume.trim()) e.prenume = 'Prenumele este obligatoriu';
    if (!data.tipEveniment) e.tipEveniment = 'Selectați tipul evenimentului';
    if (!data.dataEveniment) e.dataEveniment = 'Data evenimentului este obligatorie';

    const phoneErr = validatePhone(data.phonePrefix, data.phoneNumber);
    if (phoneErr.error) e.telefon = phoneErr.error;
    // warning nu blochează submit-ul

    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});

    const { phonePrefix, phoneNumber, ...rest } = data;
    onSubmit({ ...rest, telefon: buildFinalPhone(phonePrefix, phoneNumber) });
  }

  function handleChange(field, value) {
    setData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (field === 'phoneNumber' || field === 'phonePrefix') {
      if (errors.telefon) setErrors((prev) => ({ ...prev, telefon: undefined }));
    }
  }

  const selectedCountry = COUNTRY_PREFIXES.find((c) => c.code === data.phonePrefix);
  const finalPreview = data.phoneNumber.trim()
    ? buildFinalPhone(data.phonePrefix, data.phoneNumber)
    : null;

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

          {/* Combined prefix + number input */}
          <div className={`flex rounded-xl border-[1.5px] overflow-hidden transition-colors
            ${errors.telefon ? 'border-red-400' : phoneValidation.warning ? 'border-amber-400' : 'border-stone-200'}
            focus-within:border-amber-600 focus-within:shadow-[0_0_0_3px_rgba(217,119,6,0.12)]`}
          >
            {/* Prefix selector */}
            <div className="relative flex-shrink-0">
              <select
                value={data.phonePrefix}
                onChange={(e) => handleChange('phonePrefix', e.target.value)}
                className="h-full pl-3 pr-7 py-3 bg-stone-50 text-stone-700 text-sm font-medium border-r border-stone-200 outline-none appearance-none cursor-pointer hover:bg-stone-100 transition-colors"
                style={{ backgroundImage: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e\")", backgroundPosition: 'right 0.25rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.1em' }}
              >
                {COUNTRY_PREFIXES.map((c) => (
                  <option key={c.code + c.name} value={c.code}>
                    {c.flag} {c.code}
                  </option>
                ))}
              </select>
            </div>

            {/* Number input */}
            <input
              type="tel"
              value={data.phoneNumber}
              onChange={(e) => handleChange('phoneNumber', e.target.value)}
              placeholder={data.phonePrefix === '+40' ? '712 345 678' : 'Număr telefon'}
              className="flex-1 px-3 py-3 bg-white text-stone-900 text-sm outline-none placeholder:text-stone-400"
              inputMode="numeric"
            />
          </div>

          {/* Error */}
          {errors.telefon && (
            <p className="form-error mt-1">{errors.telefon}</p>
          )}

          {/* Warning (yellow) */}
          {!errors.telefon && phoneValidation.warning && (
            <div className="flex items-start gap-1.5 mt-1.5">
              <svg className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
              <p className="text-xs text-amber-600 leading-relaxed">{phoneValidation.warning}</p>
            </div>
          )}

          {/* Preview număr final */}
          {finalPreview && !errors.telefon && !phoneValidation.warning && (
            <p className="text-xs text-stone-400 mt-1">
              Număr WhatsApp: <span className="font-medium text-stone-600">{finalPreview}</span>
            </p>
          )}

          {/* Hint pentru România */}
          {!data.phoneNumber && data.phonePrefix === '+40' && (
            <p className="text-xs text-stone-400 mt-1">
              Introduceți numărul fără 0 la început (ex: 712 345 678) sau cu 0 (ex: 0712 345 678) — îl ajustăm automat.
            </p>
          )}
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

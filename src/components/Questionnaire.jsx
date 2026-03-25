'use client';

import { useState } from 'react';

const QUESTIONS = [
  {
    id: 'preferintaCarne',
    title: 'Ce tipuri de carne preferați pentru eveniment?',
    type: 'multiselect',
    options: [
      { value: 'pasare', label: 'Pui / Curcan (pasăre)' },
      { value: 'porc', label: 'Porc' },
      { value: 'vita', label: 'Vită' },
      { value: 'rata', label: 'Rață / Gâscă' },
      { value: 'peste', label: 'Pește / Fructe de mare' },
      { value: 'mix', label: 'Mix variat (puțin din toate)' },
    ],
    required: true,
  },
  {
    id: 'stilCulinar',
    title: 'Ce stil culinar vi se potrivește cel mai bine?',
    type: 'single',
    options: [
      { value: 'traditional', label: 'Tradițional românesc', sub: 'Sarmale clasice, pată, preparate de casă' },
      { value: 'modern', label: 'Modern / Fusion', sub: 'Combinații neobișnuite, prezentare rafinată' },
      { value: 'international', label: 'Internațional', sub: 'Influențe franceze, italiene, etc.' },
      { value: 'niciuna', label: 'Nu am o preferință clară' },
    ],
    required: true,
  },
  {
    id: 'garnituri',
    title: 'Ce tip de garnitură preferați?',
    type: 'single',
    options: [
      { value: 'cartofi', label: 'Cartofi', sub: 'Piure, împrăștiați, butoi, copți' },
      { value: 'legume', label: 'Legume', sub: 'Spanac, broccoli, sparanghel, zucchini' },
      { value: 'combinatii', label: 'Combinații', sub: 'Cartofi + legume' },
      { value: 'mamaliguta', label: 'Mămăligă' },
      { value: 'niciuna', label: 'Nu am o preferință' },
    ],
    required: true,
  },
  {
    id: 'sofisticare',
    title: 'Cât de îndrăzneț doriți să fie meniul?',
    type: 'single',
    options: [
      { value: 'clasic', label: 'Clasic și familiar', sub: 'Preparate tradiționale, pe placul tuturor' },
      { value: 'moderat', label: 'Moderat', sub: 'Câteva elemente surpriză, dar în general accesibil' },
      { value: 'aventuros', label: 'Aventuros', sub: 'Ingrediente premium, combinații unice' },
    ],
    required: true,
  },
  {
    id: 'preferintaSarmale',
    title: 'Ce tip de sarmale preferați?',
    type: 'single',
    options: [
      { value: 'varza', label: 'Sarmale clasice în foi de varză' },
      { value: 'vita', label: 'Sarmale în foi de viță de vie' },
      { value: 'mix', label: 'Mix (varză + viță)' },
      { value: 'jambon', label: 'Sarmale în crustă de jambon', sub: 'Variantă premium' },
      { value: 'portofel', label: 'Portofel de varză', sub: 'Cu carne de porc și afumătură' },
      { value: 'recomandare', label: 'Nu am preferință, vreau recomandare' },
    ],
    required: true,
  },
  {
    id: 'alergii',
    title: 'Există alergii sau restricții alimentare de care să ținem cont?',
    type: 'multiselect',
    options: [
      { value: 'niciunul', label: 'Fără alergii / restricții', exclusive: true },
      { value: 'lactoza', label: 'Alergie la lactoză' },
      { value: 'gluten', label: 'Alergie la gluten' },
      { value: 'nuci', label: 'Alergie la nuci / arahide' },
      { value: 'peste', label: 'Alergie la pește / fructe de mare' },
      { value: 'vegetarian', label: 'Vegetarian / Vegan' },
    ],
    required: false,
  },
  {
    id: 'tolerantaPicant',
    title: 'Cum vă raportați la preparatele picante?',
    type: 'single',
    options: [
      { value: 'place', label: 'Îmi place picantul' },
      { value: 'usor', label: 'Prefer ușor picant', sub: 'Dulceața de ardei iute e ok' },
      { value: 'fara', label: 'Fără picant deloc' },
    ],
    required: true,
  },
  {
    id: 'preferintaAperitiv',
    title: 'Ce tip de aperitiv vă atrage cel mai mult?',
    type: 'single',
    options: [
      { value: 'carne', label: 'Aperitive cu carne și mezeluri', sub: 'Pată, jambon, carne crudă uscată' },
      { value: 'peste', label: 'Aperitive cu pește și fructe de mare', sub: 'Somon, icre, creveți, ton' },
      { value: 'branza', label: 'Aperitive cu brânză și legume' },
      { value: 'mix', label: 'Mix variat' },
    ],
    required: true,
  },
];

export default function Questionnaire({ onSubmit, onBack }) {
  const [answers, setAnswers] = useState({
    preferintaCarne: [],
    stilCulinar: '',
    garnituri: '',
    sofisticare: '',
    preferintaSarmale: '',
    alergii: [],
    tolerantaPicant: '',
    preferintaAperitiv: '',
  });
  const [errors, setErrors] = useState({});
  const [currentQ, setCurrentQ] = useState(0);

  const q = QUESTIONS[currentQ];
  const isLast = currentQ === QUESTIONS.length - 1;

  function toggleMulti(field, value, exclusive) {
    setAnswers((prev) => {
      const cur = prev[field];
      if (exclusive) {
        return { ...prev, [field]: cur.includes(value) ? [] : [value] };
      }
      const withoutExclusive = cur.filter((v) => {
        const opt = QUESTIONS.find((qu) => qu.id === field)?.options.find((o) => o.value === v);
        return !opt?.exclusive;
      });
      if (withoutExclusive.includes(value)) {
        return { ...prev, [field]: withoutExclusive.filter((v) => v !== value) };
      }
      return { ...prev, [field]: [...withoutExclusive, value] };
    });
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function setSingle(field, value) {
    setAnswers((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate() {
    const e = {};
    if (q.required) {
      if (q.type === 'multiselect' && answers[q.id].length === 0) {
        e[q.id] = 'Selectați cel puțin o opțiune';
      }
      if (q.type === 'single' && !answers[q.id]) {
        e[q.id] = 'Selectați o opțiune';
      }
    }
    return e;
  }

  function handleNext() {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    if (isLast) {
      onSubmit(answers);
    } else {
      setCurrentQ((c) => c + 1);
    }
  }

  function handlePrev() {
    if (currentQ === 0) { onBack(); return; }
    setCurrentQ((c) => c - 1);
    setErrors({});
  }

  const value = answers[q.id];

  return (
    <div className="animate-fade-in px-4">
      {/* Question counter */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-stone-400 font-medium tracking-widest uppercase">
          Întrebarea {currentQ + 1} din {QUESTIONS.length}
        </span>
        <span className="text-xs text-amber-600 font-medium">
          {Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%
        </span>
      </div>

      {/* Mini progress */}
      <div className="h-0.5 bg-stone-100 rounded mb-6">
        <div
          className="h-full bg-amber-500 rounded transition-all duration-300"
          style={{ width: `${((currentQ + 1) / QUESTIONS.length) * 100}%` }}
        />
      </div>

      <h2 className="font-playfair text-xl text-stone-900 mb-6 leading-snug">
        {q.title}
      </h2>

      <div className="space-y-2.5">
        {q.options.map((opt) => {
          const selected =
            q.type === 'multiselect'
              ? value.includes(opt.value)
              : value === opt.value;

          return (
            <button
              key={opt.value}
              type="button"
              onClick={() =>
                q.type === 'multiselect'
                  ? toggleMulti(q.id, opt.value, opt.exclusive)
                  : setSingle(q.id, opt.value)
              }
              className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-200
                ${selected
                  ? 'border-amber-500 bg-amber-50 text-stone-900'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50'
                }`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded-${q.type === 'multiselect' ? 'sm' : 'full'} border-2 flex items-center justify-center transition-colors
                  ${selected ? 'border-amber-500 bg-amber-500' : 'border-stone-300'}`}>
                  {selected && (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div>
                  <div className="font-medium text-sm">{opt.label}</div>
                  {opt.sub && <div className="text-xs text-stone-400 mt-0.5">{opt.sub}</div>}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {errors[q.id] && (
        <p className="form-error mt-2">{errors[q.id]}</p>
      )}

      {/* Navigation */}
      <div className="flex gap-3 mt-8">
        <button
          type="button"
          onClick={handlePrev}
          className="btn-secondary flex-1"
        >
          <svg className="w-4 h-4 mr-1 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Înapoi
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="btn-primary flex-1"
        >
          {isLast ? 'Vezi recomandările' : 'Continuați'}
          <svg className="w-4 h-4 ml-1 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

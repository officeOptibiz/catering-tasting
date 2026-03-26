'use client';

const STEPS_QUESTIONNAIRE = [
  { id: 'client', label: 'Date personale' },
  { id: 'questionnaire', label: 'Preferințe' },
  { id: 'recommendations', label: 'Recomandări' },
  { id: 'review', label: 'Rezumat' },
];

const STEPS_DIRECT = [
  { id: 'client', label: 'Date personale' },
  { id: 'fullmenu', label: 'Selectie meniu' },
  { id: 'review', label: 'Rezumat' },
];

function getStepIndex(step, steps) {
  // Map choice → client, fullmenu sub-steps → fullmenu
  const normalized = step === 'choice' ? 'client' : step;
  const idx = steps.findIndex((s) => s.id === normalized);
  return idx === -1 ? 0 : idx;
}

export default function ProgressBar({ step, flow }) {
  const steps = flow === 'direct' ? STEPS_DIRECT : STEPS_QUESTIONNAIRE;
  const activeIdx = getStepIndex(step, steps);
  const pct = (activeIdx / (steps.length - 1)) * 100;

  return (
    <div className="w-full px-4 pt-6 pb-4">
      <div className="relative h-1 bg-stone-200 rounded-full mb-4">
        <div
          className="absolute inset-y-0 left-0 bg-amber-600 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
        {steps.map((s, i) => {
          const left = `${(i / (steps.length - 1)) * 100}%`;
          const done = activeIdx > i;
          const active = activeIdx === i;
          return (
            <div
              key={s.id}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
              style={{ left }}
            >
              <div
                className={`w-4 h-4 rounded-full border-2 transition-all duration-300 flex items-center justify-center
                  ${done ? 'bg-amber-600 border-amber-600' : active ? 'bg-white border-amber-600' : 'bg-white border-stone-300'}`}
              >
                {done && (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between">
        {steps.map((s, i) => {
          const done = activeIdx > i;
          const active = activeIdx === i;
          return (
            <span
              key={s.id}
              className={`text-xs font-medium transition-colors duration-300
                ${done ? 'text-amber-600' : active ? 'text-stone-900' : 'text-stone-400'}`}
            >
              {s.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}

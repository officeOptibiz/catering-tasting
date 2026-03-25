'use client';

const STEPS = [
  { num: 1, label: 'Date personale' },
  { num: 2, label: 'Preferinte' },
  { num: 3, label: 'Recomandari' },
  { num: 4, label: 'Rezumat' },
];

// Map internal steps to progress steps
function getProgressStep(step) {
  if (step <= 1) return 1;
  if (step === 2) return 2;
  if (step === 3 || step === 4) return 3;
  if (step >= 5) return 4;
  return 1;
}

export default function ProgressBar({ currentStep }) {
  const progressStep = getProgressStep(currentStep);
  const pct = ((progressStep - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="w-full px-4 pt-6 pb-4">
      {/* Bar */}
      <div className="relative h-1 bg-stone-200 rounded-full mb-4">
        <div
          className="absolute inset-y-0 left-0 bg-amber-600 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
        {STEPS.map((s, i) => {
          const left = `${(i / (STEPS.length - 1)) * 100}%`;
          const done = progressStep > s.num;
          const active = progressStep === s.num;
          return (
            <div
              key={s.num}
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

      {/* Labels */}
      <div className="flex justify-between">
        {STEPS.map((s) => {
          const done = progressStep > s.num;
          const active = progressStep === s.num;
          return (
            <span
              key={s.num}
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

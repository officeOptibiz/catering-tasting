'use client';

export default function Confirmation({ clientData }) {
  return (
    <div className="animate-fade-in px-4 flex flex-col items-center justify-center min-h-[60vh] text-center">
      {/* Success animation */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full bg-amber-50 flex items-center justify-center mx-auto">
          <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center">
            <svg
              className="w-9 h-9 text-amber-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        {/* Decorative dots */}
        <div className="absolute top-0 right-0 w-3 h-3 rounded-full bg-amber-300 animate-ping" />
        <div className="absolute bottom-0 left-2 w-2 h-2 rounded-full bg-amber-200" />
      </div>

      <p className="text-xs text-amber-600 font-medium tracking-widest uppercase mb-3">
        Selecție trimisă
      </p>

      <h2 className="font-playfair text-3xl text-stone-900 mb-4 leading-snug">
        Vă mulțumim,<br />
        {clientData?.prenume}!
      </h2>

      <p className="text-stone-500 text-sm leading-relaxed max-w-xs mb-8">
        Selecția dumneavoastră a fost înregistrată cu succes. Veți primi o confirmare
        pe WhatsApp în câteva momente.
      </p>

      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 w-full max-w-xs text-left">
        <div className="flex items-start gap-3">
          <span className="text-2xl">📱</span>
          <div>
            <p className="text-sm font-semibold text-stone-800 mb-1">
              Confirmarea pe WhatsApp
            </p>
            <p className="text-xs text-stone-500 leading-relaxed">
              Un rezumat al selecției a fost trimis la numărul{' '}
              <span className="font-medium text-stone-700">{clientData?.telefon}</span>.
              Echipa noastră vă va contacta curând pentru a stabili data degustării.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 w-16 h-px bg-amber-300 mx-auto" />
      <p className="mt-4 text-xs text-stone-400 font-medium tracking-wide">
        Cu drag, WeDoWow Events
      </p>
    </div>
  );
}

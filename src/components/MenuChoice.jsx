'use client';

export default function MenuChoice({ clientData, onChooseQuestionnaire, onChooseDirect }) {
  return (
    <div className="animate-fade-in px-4">
      <div className="text-center mb-8">
        <div className="w-16 h-px bg-amber-500 mx-auto mb-6" />
        <h2 className="font-playfair text-2xl text-stone-900 mb-3">
          Bună, {clientData?.prenume}!
        </h2>
        <p className="text-stone-500 text-sm leading-relaxed max-w-xs mx-auto">
          Cum preferați să alegeți meniul pentru degustare?
        </p>
        <div className="w-16 h-px bg-amber-500 mx-auto mt-6" />
      </div>

      <div className="space-y-4">
        {/* Option A: Questionnaire */}
        <button
          type="button"
          onClick={onChooseQuestionnaire}
          className="w-full text-left rounded-2xl border-2 border-stone-200 hover:border-amber-400 bg-white hover:bg-amber-50 p-5 transition-all duration-200 group"
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-100 group-hover:bg-amber-200 flex items-center justify-center transition-colors">
              <svg className="w-6 h-6 text-amber-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-stone-900 mb-1">
                Completez un scurt chestionar
              </p>
              <p className="text-sm text-stone-500 leading-relaxed">
                Răspundeți la 8 întrebări despre preferințele dvs. și vă sugerăm variantele
                care vi se potrivesc cel mai bine.
              </p>
              <p className="text-xs text-amber-600 font-medium mt-2">
                ★ Puteți vedea și restul variantelor oricând
              </p>
            </div>
            <svg className="w-5 h-5 text-stone-300 group-hover:text-amber-500 flex-shrink-0 mt-0.5 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>

        {/* Option B: Direct menu */}
        <button
          type="button"
          onClick={onChooseDirect}
          className="w-full text-left rounded-2xl border-2 border-stone-200 hover:border-stone-400 bg-white hover:bg-stone-50 p-5 transition-all duration-200 group"
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-stone-100 group-hover:bg-stone-200 flex items-center justify-center transition-colors">
              <svg className="w-6 h-6 text-stone-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-stone-900 mb-1">
                Văd direct tot meniul
              </p>
              <p className="text-sm text-stone-500 leading-relaxed">
                Răsfoiți toate variantele disponibile pentru fiecare categorie
                și alegeți singur ce doriți să degustați.
              </p>
            </div>
            <svg className="w-5 h-5 text-stone-300 group-hover:text-stone-500 flex-shrink-0 mt-0.5 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
}

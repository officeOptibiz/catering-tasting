'use client';

import { useState } from 'react';
import ProgressBar from '../components/ProgressBar';
import ClientForm from '../components/ClientForm';
import Questionnaire from '../components/Questionnaire';
import Recommendations from '../components/Recommendations';
import FullMenu from '../components/FullMenu';
import ReviewAndSubmit from '../components/ReviewAndSubmit';
import Confirmation from '../components/Confirmation';
import { calculateRecommendations } from '../lib/recommendation-engine';
import menuData from '../data/menu-data.json';

// Steps: 1=ClientForm, 2=Questionnaire, 3=Recommendations, 4=FullMenu, 5=ReviewAndSubmit, 6=Confirmation
const SHOW_PROGRESS = [1, 2, 3, 5];

export default function Home() {
  const [step, setStep] = useState(1);
  const [clientData, setClientData] = useState(null);
  const [answers, setAnswers] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [selections, setSelections] = useState({
    gustare: null,
    sarmale: null,
    felPrincipal: null,
  });
  const [fullMenuCategory, setFullMenuCategory] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  // ── Handlers ──────────────────────────────────────────────────────────────

  function handleClientSubmit(data) {
    setClientData(data);
    setStep(2);
  }

  function handleQuestionnaireSubmit(ans) {
    setAnswers(ans);
    const recs = calculateRecommendations(ans, menuData);
    setRecommendations(recs);
    setSelections({ gustare: null, sarmale: null, felPrincipal: null });
    setStep(3);
  }

  function handleSelect(categoryKey, variant) {
    setSelections((prev) => ({ ...prev, [categoryKey]: variant }));
  }

  function handleViewFullMenu(categoryId) {
    setFullMenuCategory(categoryId);
    setStep(4);
  }

  function handleFullMenuConfirm(variant) {
    // Map categoryId → selection key
    const keyMap = {
      gustari: 'gustare',
      sarmale: 'sarmale',
      'fel-principal': 'felPrincipal',
    };
    const key = keyMap[fullMenuCategory];
    setSelections((prev) => ({ ...prev, [key]: variant }));
    setFullMenuCategory(null);
    setStep(3);
  }

  function handleRecommendationsContinue() {
    setStep(5);
  }

  async function handleSubmit(mentiuni) {
    setIsLoading(true);
    setSubmitError(null);

    const payload = {
      client: clientData,
      selections: {
        gustare: buildSelectionPayload(selections.gustare),
        sarmale: buildSelectionPayload(selections.sarmale),
        felPrincipal: buildSelectionPayload(selections.felPrincipal),
      },
      mentiuni,
      questionnaireAnswers: answers,
    };

    try {
      const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;
      if (!webhookUrl) {
        throw new Error('Webhook URL not configured. Set NEXT_PUBLIC_N8N_WEBHOOK_URL.');
      }
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      setStep(6);
    } catch (err) {
      setSubmitError(
        'A apărut o eroare la trimitere. Vă rugăm încercați din nou sau contactați-ne direct.'
      );
    } finally {
      setIsLoading(false);
    }
  }

  // ── Current selection for full menu ───────────────────────────────────────

  function getCurrentSelectionForFullMenu() {
    const keyMap = {
      gustari: 'gustare',
      sarmale: 'sarmale',
      'fel-principal': 'felPrincipal',
    };
    const key = keyMap[fullMenuCategory];
    return selections[key] || recommendations?.[key] || null;
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <main className="min-h-screen bg-stone-50">
      <div className="max-w-lg mx-auto bg-white min-h-screen flex flex-col shadow-xl">
        {/* Logo bar */}
        <header className="flex items-center justify-center pt-8 pb-2 px-4">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-amber-600 flex items-center justify-center mb-2">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0L3 16.5m15-3.38a48.474 48.474 0 00-6-.37c-2.032 0-4.034.125-6 .37m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.049 1.837 2.13v4.215c0 1.103-.89 2-1.992 2H6.992C5.89 21.75 5 20.853 5 19.75v-4.215c0-1.08.768-1.97 1.837-2.13.386-.058.773-.111 1.163-.16" />
              </svg>
            </div>
            <p className="font-playfair text-sm text-stone-600 tracking-wide">WeDoWow Events</p>
          </div>
        </header>

        {/* Progress bar (not on full menu or confirmation) */}
        {SHOW_PROGRESS.includes(step) && <ProgressBar currentStep={step} />}

        {/* Content */}
        <div className="flex-1 pb-8">
          {step === 1 && (
            <ClientForm onSubmit={handleClientSubmit} />
          )}

          {step === 2 && (
            <Questionnaire
              onSubmit={handleQuestionnaireSubmit}
              onBack={() => setStep(1)}
            />
          )}

          {step === 3 && recommendations && (
            <Recommendations
              recommendations={recommendations}
              selections={selections}
              onSelect={handleSelect}
              onViewFullMenu={handleViewFullMenu}
              onContinue={handleRecommendationsContinue}
              onBack={() => setStep(2)}
            />
          )}

          {step === 4 && fullMenuCategory && (
            <FullMenu
              categoryId={fullMenuCategory}
              menuData={menuData}
              currentSelection={getCurrentSelectionForFullMenu()}
              onConfirm={handleFullMenuConfirm}
              onBack={() => setStep(3)}
            />
          )}

          {step === 5 && (
            <ReviewAndSubmit
              clientData={clientData}
              selections={selections}
              onSubmit={handleSubmit}
              onBack={() => setStep(3)}
              isLoading={isLoading}
              error={submitError}
            />
          )}

          {step === 6 && (
            <Confirmation clientData={clientData} />
          )}
        </div>
      </div>
    </main>
  );
}

function buildSelectionPayload(sel) {
  if (!sel) return null;
  return {
    variantaId: sel.id,
    variantaName: sel.name,
    items: sel.items,
    substitutions: (sel.selectedSubstitutions || []).filter((s) => s.selected),
  };
}

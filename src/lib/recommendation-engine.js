/**
 * Recommendation Engine — Catering Tasting System
 * Calculates best-fit menu variants based on questionnaire answers.
 */

// ─── GUSTARI SCORING ────────────────────────────────────────────────────────

const GUSTARI_RULES = [
  // Preferinta carne: pasare → I, IV, V
  { criterion: (a) => a.preferintaCarne.includes('pasare'), variants: [1, 4, 5], score: 3 },
  // Preferinta carne: peste/fructe de mare → III, VI, VII, VIII, IX
  { criterion: (a) => a.preferintaCarne.includes('peste'), variants: [3, 6, 7, 8, 9], score: 3 },
  // Preferinta carne: mix → III, VI, VIII
  { criterion: (a) => a.preferintaCarne.includes('mix'), variants: [3, 6, 8], score: 2 },

  // Stil: traditional → I, II, IV, V
  { criterion: (a) => a.stilCulinar === 'traditional', variants: [1, 2, 4, 5], score: 3 },
  // Stil: modern/fusion → VII, VIII, IX
  { criterion: (a) => a.stilCulinar === 'modern', variants: [7, 8, 9], score: 3 },
  // Stil: international → III, VI, VII
  { criterion: (a) => a.stilCulinar === 'international', variants: [3, 6, 7], score: 3 },

  // Aperitiv: carne/mezeluri → I, II, IV, V, VIII
  { criterion: (a) => a.preferintaAperitiv === 'carne', variants: [1, 2, 4, 5, 8], score: 3 },
  // Aperitiv: peste/fructe de mare → III, VI, VII, VIII, IX
  { criterion: (a) => a.preferintaAperitiv === 'peste', variants: [3, 6, 7, 8, 9], score: 3 },
  // Aperitiv: branza/legume → III, V, VII, IX
  { criterion: (a) => a.preferintaAperitiv === 'branza', variants: [3, 5, 7, 9], score: 3 },
  // Aperitiv: mix → III, VI, VIII
  { criterion: (a) => a.preferintaAperitiv === 'mix', variants: [3, 6, 8], score: 2 },

  // Sofisticare: clasic → I, II, IV, V
  { criterion: (a) => a.sofisticare === 'clasic', variants: [1, 2, 4, 5], score: 2 },
  // Sofisticare: moderat → III, IV, VI
  { criterion: (a) => a.sofisticare === 'moderat', variants: [3, 4, 6], score: 2 },
  // Sofisticare: aventuros → VII, VIII, IX
  { criterion: (a) => a.sofisticare === 'aventuros', variants: [7, 8, 9], score: 3 },

  // Garnituri: legume → favorizeaza IX (zucchini grill, morcov caramelizat)
  { criterion: (a) => a.garnituri === 'legume', variants: [9], score: 2 },

  // PENALITATI
  // Alergie peste → penalizeaza III, VI, VII, VIII, IX
  { criterion: (a) => a.alergii.includes('peste'), variants: [3, 6, 7, 8, 9], score: -10 },
  // Alergie nuci → penalizeaza III (mini dobos cu nuca), VI
  { criterion: (a) => a.alergii.includes('nuci'), variants: [3, 6], score: -10 },
  // Alergie lactoza → penalizeaza III, V, VII, IX
  { criterion: (a) => a.alergii.includes('lactoza'), variants: [3, 5, 7, 9], score: -5 },
  // Alergie gluten → penalizeaza I, V, VI
  { criterion: (a) => a.alergii.includes('gluten'), variants: [1, 5, 6], score: -5 },
];

// ─── SARMALE SCORING ─────────────────────────────────────────────────────────

// Direct preference mapping (questionnaire Q5)
const SARMALE_DIRECT_MAP = {
  'varza': 1,       // Sarmale clasice in foi de varza
  'vita': 2,        // Sarmale in foi de vita de vie
  'mix': 2,         // Mix (varza + vita) → Varianta II (duo)
  'jambon': 3,      // Sarmale in crusta de jambon
  'portofel': 4,    // Portofel de varza
};

const SARMALE_RULES = [
  { criterion: (a) => a.stilCulinar === 'traditional', variants: [1, 2], score: 3 },
  { criterion: (a) => a.stilCulinar === 'modern', variants: [3], score: 3 },
  { criterion: (a) => a.sofisticare === 'clasic', variants: [1], score: 3 },
  { criterion: (a) => a.sofisticare === 'moderat', variants: [2], score: 3 },
  { criterion: (a) => a.sofisticare === 'aventuros', variants: [3, 4], score: 3 },
  { criterion: (a) => a.preferintaCarne.includes('porc'), variants: [4], score: 3 },
  { criterion: (a) => a.preferintaCarne.includes('pasare'), variants: [1], score: 3 },
];

// ─── FEL PRINCIPAL SCORING ────────────────────────────────────────────────────

const FEL_PRINCIPAL_RULES = [
  // Carne
  { criterion: (a) => a.preferintaCarne.includes('pasare'), variants: [1, 2, 3, 4, 5, 11], score: 3 },
  { criterion: (a) => a.preferintaCarne.includes('porc'), variants: [6, 7, 12], score: 3 },
  { criterion: (a) => a.preferintaCarne.includes('vita'), variants: [10, 13, 14, 15], score: 3 },
  { criterion: (a) => a.preferintaCarne.includes('rata'), variants: [8, 9], score: 3 },
  { criterion: (a) => a.preferintaCarne.includes('mix'), variants: [11, 14], score: 2 },

  // Garnituri
  { criterion: (a) => a.garnituri === 'cartofi', variants: [1, 2, 3, 6, 7, 11, 12, 14, 15], score: 3 },
  { criterion: (a) => a.garnituri === 'legume', variants: [5, 7, 8, 10, 13, 15], score: 3 },
  // Combinatii include III (cartofi cu ingrediente alese) si XV (piure cartofi + sfecla coapta)
  { criterion: (a) => a.garnituri === 'combinatii', variants: [3, 7, 11, 13, 14, 15], score: 2 },

  // Stil
  { criterion: (a) => a.stilCulinar === 'traditional', variants: [1, 2, 3, 6, 14], score: 2 },
  { criterion: (a) => a.stilCulinar === 'modern', variants: [4, 5, 9, 12], score: 3 },
  { criterion: (a) => a.stilCulinar === 'international', variants: [8, 9, 10, 13, 15], score: 3 },

  // Sofisticare
  { criterion: (a) => a.sofisticare === 'clasic', variants: [1, 2, 3, 6], score: 2 },
  { criterion: (a) => a.sofisticare === 'moderat', variants: [4, 5, 7, 11, 12], score: 2 },
  { criterion: (a) => a.sofisticare === 'aventuros', variants: [8, 9, 10, 13, 15], score: 3 },

  // PENALITATI
  // Fara picant → penalizeaza II, III, VI, XII, XIII
  { criterion: (a) => a.tolerantaPicant === 'fara', variants: [2, 3, 6, 12, 13], score: -3 },
  // Alergie lactoza → penalizeaza I (blue cheese), IV (cascaval)
  { criterion: (a) => a.alergii.includes('lactoza'), variants: [1, 4], score: -10 },
  // Alergie nuci → penalizeaza I (nuci), IV (migdale, fistic), XIII (nuca)
  { criterion: (a) => a.alergii.includes('nuci'), variants: [1, 4, 13], score: -10 },
];

// ─── SCORING ENGINE ──────────────────────────────────────────────────────────

function scoreVariants(rules, variantCount, answers) {
  const scores = new Array(variantCount + 1).fill(0); // 1-indexed
  for (const rule of rules) {
    if (rule.criterion(answers)) {
      for (const v of rule.variants) {
        if (v >= 1 && v <= variantCount) {
          scores[v] += rule.score;
        }
      }
    }
  }
  return scores;
}

function bestVariant(scores) {
  let best = 1;
  for (let i = 2; i < scores.length; i++) {
    if (scores[i] > scores[best]) {
      best = i;
    }
    // Tie → prefer lower number (already handled by iterating in order)
  }
  return best;
}

/**
 * Main recommendation function.
 * @param {object} answers - questionnaire answers
 * @param {object} menuData - full menu data JSON
 * @returns {{ gustare: object, sarmale: object, felPrincipal: object }}
 */
export function calculateRecommendations(answers, menuData) {
  const categories = menuData.categories;
  const gustariCat = categories.find((c) => c.id === 'gustari');
  const sarmaleCat = categories.find((c) => c.id === 'sarmale');
  const felPrincipalCat = categories.find((c) => c.id === 'fel-principal');

  // GUSTARI
  const gustariScores = scoreVariants(GUSTARI_RULES, gustariCat.variants.length, answers);
  const bestGustareIdx = bestVariant(gustariScores) - 1;
  const recommendedGustare = gustariCat.variants[bestGustareIdx];

  // SARMALE — check direct preference first
  let recommendedSarmale;
  const directSarmalePref = answers.preferintaSarmale;
  if (directSarmalePref && directSarmalePref !== 'recomandare' && SARMALE_DIRECT_MAP[directSarmalePref]) {
    const directIdx = SARMALE_DIRECT_MAP[directSarmalePref] - 1;
    recommendedSarmale = sarmaleCat.variants[directIdx];
  } else {
    const sarmaleScores = scoreVariants(SARMALE_RULES, sarmaleCat.variants.length, answers);
    const bestSarmaleIdx = bestVariant(sarmaleScores) - 1;
    recommendedSarmale = sarmaleCat.variants[bestSarmaleIdx];
  }

  // FEL PRINCIPAL
  const felScores = scoreVariants(FEL_PRINCIPAL_RULES, felPrincipalCat.variants.length, answers);
  const bestFelIdx = bestVariant(felScores) - 1;
  const recommendedFel = felPrincipalCat.variants[bestFelIdx];

  return {
    gustare: recommendedGustare,
    sarmale: recommendedSarmale,
    felPrincipal: recommendedFel,
  };
}

# Logica de Recomandare a Meniului

Acest document explică în detaliu cum răspunsurile clientului determină recomandarea fiecărei variante de meniu. Sistemul funcționează pe baza unui **sistem de puncte (scoring)**: fiecare răspuns adaugă sau scade puncte pentru anumite variante, iar varianta cu cele mai multe puncte câștigă.

> **Regulă de departajare:** La punctaj egal, se preferă varianta cu numărul mai mic (mai „clasică").

---

## 1. APERITIV / GUSTARE

### Cum se acumulează punctele

| Răspuns client | Variante care câștigă puncte | Puncte |
|---|---|---|
| **Carne preferată: Pui / Curcan** | I, IV, V | +3 |
| **Carne preferată: Pește / Fructe de mare** | III, VI, VII, VIII, IX | +3 |
| **Carne preferată: Mix variat** | III, VI, VIII | +2 |
| **Stil culinar: Tradițional** | I, II, IV, V | +3 |
| **Stil culinar: Modern / Fusion** | VII, VIII, IX | +3 |
| **Stil culinar: Internațional** | III, VI, VII | +3 |
| **Aperitiv preferat: Carne și mezeluri** | I, II, IV, V, VIII | +3 |
| **Aperitiv preferat: Pește și fructe de mare** | III, VI, VII, VIII, IX | +3 |
| **Aperitiv preferat: Brânză și legume** | III, V, VII, IX | +3 |
| **Aperitiv preferat: Mix variat** | III, VI, VIII | +2 |
| **Sofisticare: Clasic și familiar** | I, II, IV, V | +2 |
| **Sofisticare: Moderat** | III, IV, VI | +2 |
| **Sofisticare: Aventuros** | VII, VIII, IX | +3 |
| **Garnitură preferată: Legume** | IX | +2 |

### Penalizări (eliminări)

| Alergie / Restricție | Variante penalizate | Puncte |
|---|---|---|
| **Alergie la pește** | III, VI, VII, VIII, IX | −10 |
| **Alergie la nuci** | III (mini dobos cu nucă), VI | −10 |
| **Alergie la lactoză** | III, V, VII, IX | −5 |
| **Alergie la gluten** | I, V, VI | −5 |

---

### De ce se recomandă fiecare variantă

**Varianta I** — _Cuib de salinate, pate de casă, plăcintă cu ciuperci și jambon_
> Profil clasic românesc cu mezeluri și produse de casă. Se recomandă când clientul preferă **pui/curcan**, stil **tradițional**, aperitiv cu **carne și mezeluri** și nivel **clasic**. Scor maxim posibil: **11 puncte**.
> ⚠️ Penalizată de alergia la **gluten** (−5).

**Varianta II** — _Jambon de curcan, icre de casă, ruladă cu pate, brânzeturi afumate_
> Aperitiv complet tradițional, fără elemente de pasăre distincte față de variantele I/IV/V. Se recomandă când clientul preferă stil **tradițional** și aperitiv cu **carne**, dar are **alergie la gluten** (care elimină Varianta I). Scor maxim posibil: **8 puncte**.

**Varianta III** — _Ruladă de somon, icre de crap, bulgăre de carne cu cașcaval, mini dobos cu nucă_
> Combinație internațională cu accent pe pește și brânzeturi. Se recomandă când clientul preferă **pește**, stil **internațional**, aperitiv cu **pește sau brânză** și nivel **moderat**.
> ⚠️ Penalizată de alergia la **pește** (−10), **nuci** (−10) și **lactoză** (−5).

**Varianta IV** — _Mini brioșă de curcan, carne crud uscată, ruladă de cașcaval, vinete_
> Aperitiv cu accent pe pui/curcan și mezeluri rafinate. Se recomandă când clientul preferă **pui/curcan**, stil **tradițional**, aperitiv cu **carne** și nivel **clasic sau moderat**. Scor maxim posibil: **13 puncte** (cel mai mare din categorie când gluten activ).
> ⚠️ Penalizată de alergia la **gluten** nu — dar beneficiază de penalizarea concurenților.

**Varianta V** — _Cuib de salinate, rulon cu pastă de ciuperci în jambon, ruladă de cașcaval, icre de știucă_
> Aperitiv tradițional cu accent pe brânzeturi și ceva pește. Se recomandă când clientul preferă **pui/curcan**, stil **tradițional**, aperitiv cu **brânză și legume** și nivel **clasic**. Scor maxim posibil: **11 puncte**.
> ⚠️ Penalizată de alergia la **gluten** (−5) și **lactoză** (−5).

**Varianta VI** — _Ruladă de somon, ton cu icre roșii, bulgăre de carne, terină de vânat cu fructe de pădure_
> Aperitiv de vânătoare și pește, cu caracter internațional. Se recomandă când clientul preferă **pește**, stil **internațional**, nivel **moderat** și nu are alergii la pește sau nuci.
> ⚠️ Penalizată de alergia la **pește** (−10), **nuci** (−10) și **gluten** (−5).

**Varianta VII** — _Chochettes cu ton și creveți, barcuță cu pate și arpagic caramelizat, cuib italian, ruladă cu brânză de capră_
> Fusion internațional-modern cu fructe de mare și brânzeturi fine. Se recomandă când clientul preferă **pește**, stil **modern sau internațional**, aperitiv cu **pește sau brânză** și nivel **aventuros**. Scor maxim posibil: **12–15 puncte**.
> ⚠️ Penalizată de alergia la **pește** (−10) și **lactoză** (−5).

**Varianta VIII** — _Chochettes cu cremă de somon și creveți, specialități provinciale, mille-feuille cu terină, carrot cake sărat_
> Cel mai complex aperitiv modern, cu elemente de pește, carne și prezentare rafinată. Se recomandă când clientul preferă **pește și carne (mix)**, stil **modern**, aperitiv cu **pește sau carne** și nivel **aventuros**.
> ⚠️ Penalizată de alergia la **pește** (−10).

**Varianta IX** — _Macarons dobos cu somon fumé, coșuleț cu pastramă de pește, bulgăre cu carrot cake și brânză de capră, mămăligă grill, zucchini cu curcan_
> Aperitiv modern cu cele mai multe elemente vegetale (zucchini, morcov, mămăligă) și pește afumat. Se recomandă când clientul preferă **pește**, stil **modern**, aperitiv cu **pește sau brânză**, nivel **aventuros** și garnitură **legume**. Punctul de diferențiere față de VII și VIII este preferința pentru **legume**. Scor maxim posibil: **14 puncte** (cu legume + aventuros + modern + pește).
> ⚠️ Penalizată de alergia la **pește** (−10) și **lactoză** (−5).

---

## 2. SARMALE

### Regulă specială: alegerea directă

Sarmalele au o logică diferită față de celelalte categorii. Dacă clientul **alege explicit** un tip de sarmalute în chestionar (întrebarea 5), acel răspuns **ignoră complet scorul** și selectează direct varianta corespunzătoare:

| Răspuns client | Varianta recomandată |
|---|---|
| Sarmale clasice în foi de varză | **Varianta I** |
| Sarmale în foi de viță de vie | **Varianta II** |
| Mix (varză + viță) | **Varianta II** (duo de sarmaluțe) |
| Sarmale în crustă de jambon | **Varianta III** |
| Portofel de varză | **Varianta IV** |
| Nu am preferință, vreau recomandare | → se calculează scorul |

### Calculul scorului (doar când clientul spune „vreau recomandare")

| Răspuns client | Variante care câștigă puncte | Puncte |
|---|---|---|
| **Stil culinar: Tradițional** | I, II | +3 |
| **Stil culinar: Modern / Fusion** | III | +3 |
| **Sofisticare: Clasic și familiar** | I | +3 |
| **Sofisticare: Moderat** | II | +3 |
| **Sofisticare: Aventuros** | III, IV | +3 |
| **Carne preferată: Porc** | IV | +3 |
| **Carne preferată: Pui / Curcan** | I | +3 |

### De ce se recomandă fiecare variantă

**Varianta I** — _Sarmaluțe de curcan în foi de varză cu mămăligă_
> Varianta cea mai clasică. Se recomandă direct (dacă clientul alege „foi de varză") sau prin scor când preferă stil **tradițional**, nivel **clasic** și carne de **pui/curcan**. Scor maxim posibil prin calcul: **9 puncte**.

**Varianta II** — _Duo de sarmaluțe în foi de varză și foi de viță_
> Varianta de mijloc, echilibrată. Se recomandă direct (dacă alege „mix" sau „viță de vie") sau prin scor când preferă stil **tradițional** și nivel **moderat**. Scor maxim posibil prin calcul: **6 puncte**.

**Varianta III** — _Sarmaluțe în crustă de jambon_
> Varianta premium, cea mai rafinată. Se recomandă direct (dacă alege „crustă de jambon") sau prin scor când preferă stil **modern** și nivel **aventuros**. Scor maxim posibil prin calcul: **6 puncte**.

**Varianta IV** — _Portofel de varză cu porc și afumătură_
> Varianta cea mai diferită, rustică și consistentă. Se recomandă direct (dacă alege „portofel") sau prin scor când preferă carne de **porc** și nivel **aventuros**. Scor maxim posibil prin calcul: **6 puncte**.

---

## 3. FEL PRINCIPAL

### Cum se acumulează punctele

| Răspuns client | Variante care câștigă puncte | Puncte |
|---|---|---|
| **Carne: Pui / Curcan** | I, II, III, IV, V, XI | +3 |
| **Carne: Porc** | VI, VII, XII | +3 |
| **Carne: Vită** | X, XIII, XIV | +3 |
| **Carne: Rată / Gâscă** | VIII, IX | +3 |
| **Carne: Mix variat** | XI, XIV | +2 |
| **Garnitură: Cartofi** | I, II, III, VI, VII, XI, XII, XIV | +3 |
| **Garnitură: Legume** | V, VII, VIII, X, XIII | +3 |
| **Garnitură: Combinații** | III, VII, XI, XIII, XIV | +2 |
| **Stil: Tradițional** | I, II, III, VI, XIV | +2 |
| **Stil: Modern / Fusion** | IV, V, IX, XII | +3 |
| **Stil: Internațional** | VIII, IX, X, XIII | +3 |
| **Sofisticare: Clasic** | I, II, III, VI | +2 |
| **Sofisticare: Moderat** | IV, V, VII, XI, XII | +2 |
| **Sofisticare: Aventuros** | VIII, IX, X, XIII | +3 |

### Penalizări (eliminări)

| Condiție | Variante penalizate | Puncte |
|---|---|---|
| **Fără picant deloc** | II, III, VI, XII, XIII | −3 |
| **Alergie la lactoză** | I (blue cheese), IV (cașcaval) | −10 |
| **Alergie la nuci** | I (nuci), IV (migdale/fistic), XIII (nucă) | −10 |

---

### De ce se recomandă fiecare variantă

**Varianta I** — _Portofel de pui cu blue cheese și nucă, brioșă de cartofi_
> Pui cu garnitură cremosă de cartofi, stil tradițional-rafinat. Se recomandă cu **pui + cartofi + tradițional + clasic**. Scor maxim: **10 puncte**.
> ⚠️ Penalizată de **lactoză** (−10) și **nuci** (−10).

**Varianta II** — _Rulou de pui Kievskaia cu unt și mărar, cartofi împrăștiați_
> Clasic francez cu pui și cartofi. Se recomandă cu **pui + cartofi + tradițional + clasic + lactoză** (care elimină Varianta I). Scor maxim: **10 puncte**.
> ⚠️ Penalizată de **fără picant** (−3, are dulceață de ardei iute).

**Varianta III** — _Rulou de pui Pădurar cu ciuperci și cașcaval, cartofi cu ingrediente_
> Pui în stil românesc rustic, cu accent pe ciuperci. Se recomandă cu **pui + cartofi + combinații + tradițional + clasic**. Punctul de diferențiere față de II: preferința pentru **garnitură combinații** (+2 în plus). Scor maxim: **12 puncte** (cu combinații active).
> ⚠️ Penalizată de **fără picant** (−3).

**Varianta IV** — _Brioșă de curcan cu migdale și fistic, spanac cremos cu bacon_
> Curcan premium cu prezentare modernă, garnitură de legume. Se recomandă cu **pui/curcan + modern + moderat + cartofi**. Scor maxim: **8 puncte**.
> ⚠️ Penalizată de **lactoză** (−10) și **nuci/arahide** (−10).

**Varianta V** — _Carpaccio de curcan cu dressing de kefir, broccoli și morcovi caramelizați_
> Curcan ușor, modern, cu garnitură de legume — cel mai „light" din categorie. Se recomandă cu **pui + legume + modern + moderat**. Scor maxim: **11 puncte**.

**Varianta VI** — _Rulou de ceafă de porc cu butoi de cartofi și ardei copt_
> Porc tradițional cu cartofi clasici. Se recomandă cu **porc + cartofi + tradițional + clasic**. Scor maxim: **10 puncte**.
> ⚠️ Penalizată de **fără picant** (−3, are dulceață de ardei iute).

**Varianta VII** — _Medalion de mușchiuleț de porc grill, păstăi în crustă de jambon, barcuță de cartofi cu mozzarella_
> Porc rafinat cu garnitură mixtă (cartofi + legume). Se recomandă cu **porc + cartofi sau legume + moderat**. Scor maxim: **8–10 puncte** (nu este penalizat de picant).

**Varianta VIII** — _Pulpă de rață confitată, varză roșie cu măr și stafide, piure de măr cu chili_
> Rață în stil internațional, garnitură de legume/fructe. Se recomandă cu **rață + legume + internațional + aventuros**. Scor maxim: **12 puncte**.
> ⚠️ Penalizată de **lactoză** (−10) dacă este cazul.

**Varianta IX** — _Piept de rață caramelizat, piure de castane, sos de cireșe amare_
> Rață elegantă cu prezentare modernă sau internațională. Se recomandă cu **rață + modern sau internațional + aventuros**. Scor maxim: **9 puncte**.

**Varianta X** — _Medalion de vită grill, piure de păstârnac, sparanghel gratintat, sos Porto_
> Vită premium în stil internațional cu legume fine. Se recomandă cu **vită + legume + internațional + aventuros**. Scor maxim: **9 puncte**.

**Varianta XI** — _Duo de butoiașe curcan și porc, butoiaș de cartofi, rondele de zucchini grill, sos Porto_
> Combinație pui+porc (mix), cu cartofi. Se recomandă cu **pui + mix + cartofi + moderat**. Scor maxim: **10 puncte** (beneficiază de ambii: pui +3 și mix +2).

**Varianta XII** — _Ceafă de mangalița, butoiaș de cartofi, fidea de ardei copt_
> Porc de calitate superioară (mangalița) cu cartofi, stil modern. Se recomandă cu **porc + cartofi + modern + moderat sau clasic**. Scor maxim: **9–11 puncte**.
> ⚠️ Penalizată de **fără picant** (−3).

**Varianta XIII** — _Antricot de vită fript la jar cu whisky, sparanghel, cartof dulce cu nucă_
> Vită premium cu prezentare de restaurant fine dining, internațional. Se recomandă cu **vită + legume + internațional + aventuros**. Scor maxim: **11 puncte**.
> ⚠️ Penalizată de **nuci** (−10, are nucă) și **fără picant** (−3, are chili).

**Varianta XIV** — _Mixed grill (curcan, porc, cârnaciori Pleșcoi), cartofi umpluți, sfeclă roșie_
> Cel mai variat — este o selecție pentru mese tradiționale generoase. Se recomandă cu **vită sau mix + cartofi + tradițional + clasic**. Scor maxim: **10 puncte** (mai ales cu vită + mix + cartofi + tradițional).

**Varianta XV** — _Carpaccio de rasol alb de vită cu dressing special, sfeclă coaptă și piure aerat de cartofi_
> Vită în prezentare rafinată de tip carpaccio, cu garnitură dublă (sfeclă coaptă + piure de cartofi). Singurul preparat care acumulează puncte atât la **cartofi** cât și la **legume**, deci câștigă clar când clientul preferă **combinații**. Se recomandă cu **vită + internațional + aventuros + cartofi sau combinații**. Scor maxim: **14 puncte** (vită + cartofi + internațional + aventuros).

---

## Rezumat vizual: „Ce răspuns duce unde"

### Aperitiv — hartă simplificată

```
Preferi PEȘTE →
  + Modern + Aventuros + Brânză + Legume  → Varianta IX
  + Modern + Aventuros + Pește/Mix        → Varianta VIII
  + Modern/International + Aventuros      → Varianta VII
  + Internațional + Moderat               → Varianta VI (fără alergii pește/nuci)
  + Internațional + Moderat + alergie nuci/pește → Varianta III

Preferi PUI / CURCAN →
  + Tradițional + Clasic + Brânză         → Varianta V
  + Tradițional + Clasic + Carne          → Varianta I / IV (IV dacă gluten)
  + Tradițional + Clasic + gluten         → Varianta II / IV

Fără preferință specifică sau MIX →
  + Tradițional + Clasic                  → Varianta II
  + Internațional/Moderat                 → Varianta VI
  + Modern + Aventuros                    → Varianta VIII
```

### Sarmale — decizie directă

```
Client alege explicit → selectie directa (scorul nu contează)
Client spune „vreau recomandare" →
  Tradițional + Clasic + Pui     → Varianta I
  Tradițional + Moderat          → Varianta II
  Modern + Aventuros             → Varianta III
  Aventuros + Porc               → Varianta IV
```

### Fel Principal — hartă simplificată

```
RATĂ →
  + Internațional/Modern + Aventuros + Legume → Varianta VIII
  + Modern + Aventuros                        → Varianta IX

VITĂ →
  + Internațional + Aventuros + Cartofi/Combinații → Varianta XV
  + Internațional + Aventuros + Legume        → Varianta X / XIII
  + Tradițional + Cartofi + Clasic            → Varianta XIV

PORC →
  + Tradițional + Cartofi + Clasic            → Varianta VI
  + Moderat + Cartofi sau Legume              → Varianta VII
  + Modern + Cartofi                          → Varianta XII

PUI / CURCAN →
  + Modern + Legume + Moderat                 → Varianta V
  + Modern + Cartofi/Clasic + Moderat         → Varianta IV (fără lactoză/nuci)
  + Tradițional + Cartofi + Combinații        → Varianta III
  + Tradițional + Cartofi + Clasic + Lactoză  → Varianta II
  + Tradițional + Cartofi + Clasic            → Varianta I (fără lactoză/nuci)

MIX (pui + altele) →
  + Cartofi + Moderat                         → Varianta XI
  + Cartofi + Tradițional                     → Varianta XIV (cu vită)
```

---

## Note pentru echipa de catering

1. **Alergiile au prioritate absolută** — o alergie la pește elimină complet 5 variante de aperitiv (−10 puncte fiecare), indiferent de celelalte preferințe.

2. **Sarmalele sunt singura categorie cu alegere directă** — dacă clientul știe ce vrea, sistemul respectă alegerea fără calcul.

3. **La egalitate de punctaj, câștigă varianta mai „clasică"** (cu numărul mai mic) — filosofia este că e mai sigur să recomanzi ceva familiar decât ceva nou dacă nu există o preferință clară.

4. **Varianta II de gustare apare rar** — este recomandată doar când Varianta I este eliminată de alergia la gluten și clientul preferă stil tradițional cu mezeluri.

5. **Variantele aventuroase (VII, VIII, IX la gustări; VIII, IX, X, XIII la fel principal) necesită că clientul să bifeze explicit „Aventuros"** — nu se recomandă implicit niciodată.

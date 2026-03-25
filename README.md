# Sistem Pre-Degustare Catering — WeDoWow Events

Sistem complet pentru selectarea meniului înaintea degustării. Clienții completează un chestionar online, primesc recomandări personalizate și trimit selecția — care ajunge automat pe WhatsApp.

## Setup rapid

### 1. Instalare dependențe
```bash
npm install
```

### 2. Configurare variabile de mediu
```bash
cp .env.example .env.local
# Editați .env.local cu URL-ul webhook-ului n8n
```

### 3. Pornire dev
```bash
npm run dev
```

### 4. Deploy pe Vercel
```bash
npx vercel deploy
```
Adăugați `NEXT_PUBLIC_N8N_WEBHOOK_URL` în Vercel dashboard → Settings → Environment Variables.

## Setup n8n

1. Import `n8n/workflow.json` în instanța n8n
2. Configurați variabilele de mediu în n8n:
   - `WASENDER_API_KEY` — API key Wasender
   - `ORGANIZER_PHONE` — telefonul organizatorului
   - `COMPANY_NAME` — numele firmei
3. Copiați URL-ul din nodul Webhook în `.env.local`

## Actualizare meniu

Editați `src/data/menu-data.json`. Câmpul `substitutions` acceptă:
```json
{ "original": "element original", "replacement": "element nou", "appliesToItem": 2 }
```

## Imagini reale

Înlocuiți SVG-urile din `public/images/` cu JPEG/PNG (800×500px) și actualizați câmpul `"image"` din `menu-data.json`.

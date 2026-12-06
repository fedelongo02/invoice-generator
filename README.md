# 🧾 Invoice Studio — Generatore di Fatture Local-First

Un'applicazione web moderna, veloce e **100% client-side** per creare, visualizzare in anteprima ed esportare fatture professionali in formato PDF.

Progettata con un'architettura **zero-backend**, garantisce la massima privacy dei dati fiscali: nessuna informazione lascia mai il browser dell'utente.

---

## ✨ Funzionalità Principali

- **Anteprima in Tempo Reale (Split-Screen):** Editor intuitivo a sinistra e anteprima a destra con aggiornamento istantaneo a ogni modifica.
- **Motore di Calcolo Fiscale Italiano:**
- **Export PDF Vettoriale:** Generazione di PDF puliti.
- **Persistenza & Backup JSON:**
  - Salvataggio automatico della bozza corrente in `localStorage`.
  - Esportazione e ripristino dei dati tramite file `.json` (incluso un dataset di esempio precaricato).

---

## 🛠️ Stack Tecnologico

- **[React 18](https://react.dev)** — Libreria UI
- **[TypeScript](https://typescriptlang.org)** — Tipizzazione statica per modelli dati e calcoli fiscali
- **[Vite](https://vitejs.dev)** — Build tool e dev server ultra-rapido
- **[Styled Components](https://styled-components.com)** — CSS-in-JS con gestione isolata degli stili di stampa
- **[React-to-Print](https://github.com)** — Gestione della stampa vettoriale del componente A4
- **[Lucide React](https://lucide.dev)** — Set di icone minimali

---

## 📂 Struttura del Progetto

```
src/
├── components/
│   └── index.tsx    # Componente foglio A4 e regole @media print
├── data/
│   └── mockInvoice.json      # Dati JSON precompilati per test e reset rapido
├── types/
│   └── invoice.ts            # Interfacce TypeScript (InvoiceData, LineItem, PartyInfo)
├── utils/
│   └── taxCalculations.ts    # Funzioni pure per il calcolo di imponibile, IVA, INPS e bollo
├── App.tsx                   # Layout split-screen, gestione stato e localStorage
└── main.tsx                  # Entry point dell'applicazione
```

---

## 🚀 Installazione e Avvio Locale

### Prerequisiti

- **Node.js** (versione 18 o superiore)
- **npm** o **yarn**

### Passaggi

1. **Clona il repository:**

   ```bash
   git clone https://github.com
   cd invoice-generator
   ```

2. **Installa le dipendenze:**

   ```bash
   npm install
   ```

3. **Avvia il server di sviluppo:**

   ```bash
   npm run dev
   ```

4. Apri il browser all'indirizzo indicato nel terminale (solitamente `http://localhost:5173`).

---

## 📦 Build per la Produzione

Per generare i file statici ottimizzati pronti per il deploy (su Vercel, Netlify o GitHub Pages):

```bash
npm run build
```

I file compilati verranno generati nella cartella `dist/`.

---

## 📄 Licenza

Distribuito sotto licenza **MIT**. Sentiti libero di usarlo, modificarlo e adattarlo alle tue esigenze.

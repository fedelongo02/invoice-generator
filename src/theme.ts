export const theme = {
  colors: {
    // Sfondi principali dell'interfaccia (Editor & Workspace)
    background: {
      app: "#F8FAFC", // Grigio ghiaccio chiarissimo (sfondo editor)
      surface: "#FFFFFF", // Bianco puro (card, input, foglio A4)
      canvas: "#E2E8F0", // Grigio medio-chiaro (sfondo dietro al foglio A4)
      subtle: "#F1F5F9", // Evidenziazione righe tabella o sezioni secondarie
    },

    // Gerarchia dei testi
    text: {
      primary: "#0F172A", // Nero ardesia profondo (titoli, importi, testo principale)
      secondary: "#475569", // Grigio scuro (etichette, descrizioni)
      muted: "#94A3B8", // Grigio chiaro (placeholder, note a piè di pagina)
      inverse: "#FFFFFF", // Testo su bottoni primari
    },

    // Colori del Brand & Azioni
    brand: {
      primary: "#1E40AF", // Blu cobalto istituzionale (bottone Scarica PDF, accenti)
      primaryHover: "#1D4ED8", // Blu più vivo al passaggio del mouse
      primaryLight: "#EFF6FF", // Sfondo tinteggiato per badge o selezioni attive
      accent: "#0F766E", // Verde ottanio (utile per badge "Forfettario" o totali)
    },

    // Bordi e divisori
    border: {
      light: "#E2E8F0", // Divisori sottili e bordi card
      default: "#CBD5E1", // Bordi input a riposo
      focus: "#2563EB", // Bordo input attivo
    },

    // Stati semantici
    status: {
      success: "#15803D",
      successBg: "#DCFCE7",
      danger: "#B91C1C", // Bottone elimina voce
      dangerBg: "#FEE2E2",
      warning: "#B45309",
      warningBg: "#FEF3C7",
    },
  },

  typography: {
    fontFamily:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    monoFamily: "'JetBrains Mono', 'Fira Code', monospace", // Ottimo per IBAN, P.IVA e numeri fattura
  },

  radii: {
    sm: "4px",
    md: "8px",
    lg: "12px",
    full: "9999px",
  },

  shadows: {
    sm: "0 1px 2px 0 rgba(15, 23, 42, 0.05)",
    md: "0 4px 6px -1px rgba(15, 23, 42, 0.08), 0 2px 4px -2px rgba(15, 23, 42, 0.04)",
    sheet:
      "0 20px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.1)", // Ombra realistica per il foglio A4
  },

  spacing: {
    small: "0.5rem",
    medium: "1rem",
    large: "1.5rem",
  },
};

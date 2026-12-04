import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// English translations
const enTranslations = {
  translation: {
    app: {
      title: "Structorizer - NSS Diagram Editor",
      file: "File",
      newProject: "New Project",
      openProject: "Open Project",
      saveProject: "Save Project",
      export: "Export",
      help: "Help",
      about: "About",
      diagram: "Diagram",
      code: "Code",
      simulation: "Simulation",
      projects: "Projects",
      language: "Language"
    },
    elements: {
      while: "While Loop",
      doWhile: "Do-While Loop",
      for: "For Loop",
      if: "If Statement",
      switch: "Switch Statement",
      instruction: "Instruction",
      call: "Call"
    }
  }
};

// German translations
const deTranslations = {
  translation: {
    app: {
      title: "Structorizer - NSS Diagramm Editor",
      file: "Datei",
      newProject: "Neues Projekt",
      openProject: "Projekt öffnen",
      saveProject: "Projekt speichern",
      export: "Exportieren",
      help: "Hilfe",
      about: "Über",
      diagram: "Diagramm",
      code: "Code",
      simulation: "Simulation",
      projects: "Projekte",
      language: "Sprache"
    },
    elements: {
      while: "While-Schleife",
      doWhile: "Do-While-Schleife",
      for: "For-Schleife",
      if: "If-Anweisung",
      switch: "Switch-Anweisung",
      instruction: "Anweisung",
      call: "Aufruf"
    }
  }
};

// French translations
const frTranslations = {
  translation: {
    app: {
      title: "Structorizer - Éditeur de diagrammes NSS",
      file: "Fichier",
      newProject: "Nouveau projet",
      openProject: "Ouvrir un projet",
      saveProject: "Sauvegarder le projet",
      export: "Exporter",
      help: "Aide",
      about: "À propos",
      diagram: "Diagramme",
      code: "Code",
      simulation: "Simulation",
      projects: "Projets",
      language: "Langue"
    },
    elements: {
      while: "Boucle While",
      doWhile: "Boucle Do-While",
      for: "Boucle For",
      if: "Instruction If",
      switch: "Instruction Switch",
      instruction: "Instruction",
      call: "Appel"
    }
  }
};

// Italian translations
const itTranslations = {
  translation: {
    app: {
      title: "Structorizer - Editor di Diagrammi NSS",
      file: "File",
      newProject: "Nuovo Progetto",
      openProject: "Apri Progetto",
      saveProject: "Salva Progetto",
      export: "Esporta",
      help: "Aiuto",
      about: "Informazioni",
      diagram: "Diagramma",
      code: "Codice",
      simulation: "Simulazione",
      projects: "Progetti",
      language: "Lingua"
    },
    elements: {
      while: "Ciclo While",
      doWhile: "Ciclo Do-While",
      for: "Ciclo For",
      if: "Istruzione If",
      switch: "Istruzione Switch",
      instruction: "Istruzione",
      call: "Chiamata"
    }
  }
};

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources: {
      en: enTranslations,
      de: deTranslations,
      fr: frTranslations,
      it: itTranslations
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
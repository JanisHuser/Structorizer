import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSelector: React.FC = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="language-selector">
      <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'active' : ''}>
        English
      </button>
      <button onClick={() => changeLanguage('de')} className={i18n.language === 'de' ? 'active' : ''}>
        Deutsch
      </button>
      <button onClick={() => changeLanguage('fr')} className={i18n.language === 'fr' ? 'active' : ''}>
        Français
      </button>
      <button onClick={() => changeLanguage('it')} className={i18n.language === 'it' ? 'active' : ''}>
        Italiano
      </button>
    </div>
  );
};

export default LanguageSelector;
import { createContext, useContext, useState } from 'react';

// A tiny context in one file: the current language, available everywhere below the provider
const LanguageContext = createContext('en');

const texts = {
  en: { hello: 'Hello', bye: 'Goodbye' },
  ur: { hello: 'Assalam o Alaikum', bye: 'Khuda Hafiz' },
};

// These components receive NO props, but they can still read the language: no "prop drilling"
function Greeting() {
  const language = useContext(LanguageContext);
  return <p>{texts[language].hello}</p>;
}

function Farewell() {
  const language = useContext(LanguageContext);
  return <p>{texts[language].bye}</p>;
}

function Middle() {
  // Middle does not know about the language at all
  return (
    <div>
      <Greeting />
      <Farewell />
    </div>
  );
}

function ContextDemo() {
  const [language, setLanguage] = useState('en');

  return (
    <LanguageContext.Provider value={language}>
      <div className="demo">
        <h3>useContext</h3>
        <button onClick={() => setLanguage('en')}>English</button>
        <button onClick={() => setLanguage('ur')}>Urdu (Roman)</button>
        <Middle />
      </div>
    </LanguageContext.Provider>
  );
}

export default ContextDemo;

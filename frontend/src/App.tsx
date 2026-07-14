import { useState, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Plans from './components/Plans';
import WhySahyog from './components/WhySahyog';
import Claims from './components/Claims';
import Faq from './components/Faq';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import Chatbot from './components/Chatbot';

type QuotePrefill = { members?: string; sumInsured?: string; planId?: string };

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [prefill, setPrefill] = useState<QuotePrefill | null>(null);

  const openQuote = useCallback((opts?: QuotePrefill) => {
    setPrefill(opts ?? null);
    setQuoteOpen(true);
  }, []);

  const closeQuote = useCallback(() => setQuoteOpen(false), []);

  return (
    <div className="min-h-screen bg-white">
      <Header onGetQuote={() => openQuote()} />
      <main>
        <Hero onGetQuote={(opts) => openQuote(opts)} />
        <Plans onGetQuote={(planId) => openQuote({ planId })} />
        <WhySahyog />
        <Claims />
        <Faq />
      </main>
      <Footer onGetQuote={() => openQuote()} />
      <QuoteModal open={quoteOpen} prefill={prefill} onClose={closeQuote} />
      <Chatbot onGetQuote={() => openQuote()} />
    </div>
  );
}

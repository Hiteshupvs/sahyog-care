import { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Plans from './components/Plans';
import WhySahyog from './components/WhySahyog';
import Claims from './components/Claims';
import Faq from './components/Faq';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import Chatbot from './components/Chatbot';
import AuthModal from './components/AuthModal';
import { getSession, signOut, type AppUser } from './lib/Auth';

type QuotePrefill = { members?: string; sumInsured?: string; planId?: string };

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [prefill, setPrefill] = useState<QuotePrefill | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState<AppUser | null>(null);

  useEffect(() => {
    setUser(getSession());
  }, []);

  const openQuote = useCallback((opts?: QuotePrefill) => {
    setPrefill(opts ?? null);
    setQuoteOpen(true);
  }, []);

  const closeQuote = useCallback(() => setQuoteOpen(false), []);

  const handleSignOut = useCallback(() => {
    signOut();
    setUser(null);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header
        onGetQuote={() => openQuote()}
        onMemberLogin={() => setAuthOpen(true)}
        user={user}
        onSignOut={handleSignOut}
      />
      <main>
        <Hero onGetQuote={(opts) => openQuote(opts)} />
        <Plans onGetQuote={(planId) => openQuote({ planId })} />
        <WhySahyog />
        <Claims />
        <Faq />
      </main>
<Footer
  onGetQuote={() => openQuote()}
  onLogin={() => setAuthOpen(true)}
/>      <QuoteModal open={quoteOpen} prefill={prefill} onClose={closeQuote} />
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthed={(u) => {
          setUser(u);
          setAuthOpen(false);
        }}
      />
      <Chatbot onGetQuote={() => openQuote()} />
    </div>
  );
}

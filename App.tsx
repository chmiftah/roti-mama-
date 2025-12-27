
import React from 'react';
import AiAssistant from './components/AiAssistant';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBadges from './components/TrustBadges';
import WhyChooseUs from './components/WhyChooseUs';
import Menu from './components/Menu';
import Promo from './components/Promo';
import Steps from './components/Steps';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <AiAssistant />
      <Header />
      <Hero />
      <TrustBadges />
      <WhyChooseUs />
      <Menu />
      <Promo />
      <Steps />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default App;

import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import BotAndAudit from './components/BotAndAudit.jsx';
import Trusted from './components/Trusted.jsx';
import Testimonials from './components/Testimonials.jsx';
import Pricing from './components/Pricing.jsx';
import Footer from './components/Footer.jsx';
import AuthModal from './components/AuthModel.jsx';

export default function App(){
  return (
    <>
      <Header />
      <Hero />          {/* id="home" */}
      <BotAndAudit />   {/* id="audit" */}
      <Trusted />
      <Testimonials />  {/* id="faq" */}
      <Pricing />       {/* id="pricing" */}
      <Footer />
      <AuthModal />     {/* Modal stays mounted once */}
    </>
  )
}

import React from 'react';
import { motion } from 'framer-motion';

export default function Pricing(){
  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <h2 style={{textAlign:'center', marginBottom:18}}>Simple, Transparent Pricing</h2>
        <div className="pricing-grid">
          <motion.div whileHover={{scale:1.01}} className="plan card">
            <h3>Free Audit</h3>
            <div className="muted" style={{fontSize:22, fontWeight:700}}>Free</div>
            <div className="checks">
              <div className="check"><i></i><span>Limited features</span></div>
              <div className="check"><i></i><span>1 audit/month</span></div>
              <div className="check"><i></i><span>Basic report</span></div>
              <div className="check"><i></i><span>Email support</span></div>
              <div className="check"><i></i><span>No commitment</span></div>
            </div>
            <button className="btn secondary" onClick={(e)=>{e.preventDefault(); window.openAuth?.('signup')}}>
              Upgrade Now
            </button>
          </motion.div>

          <motion.div whileHover={{scale:1.01}} className="plan card" style={{outline:'2px solid var(--brand)'}}>
            <h3>Pro Plan</h3>
            <div className="muted" style={{fontSize:22, fontWeight:700}}>$49/month</div>
            <div className="checks">
              <div className="check"><i></i><span>Unlimited audits</span></div>
              <div className="check"><i></i><span>Full detailed reports</span></div>
              <div className="check"><i></i><span>Competitor analysis</span></div>
              <div className="check"><i></i><span>Keyword tracking</span></div>
              <div className="check"><i></i><span>Dedicated support</span></div>
            </div>
            <button className="btn" onClick={(e)=>{e.preventDefault(); window.openAuth?.('signup')}}>
              Upgrade Now
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

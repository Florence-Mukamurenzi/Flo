import React from 'react';
import { motion } from 'framer-motion';
import heroImg from '../assets/Screenshot 2025-09-24 000613.png';

export default function Hero(){
  return (
    <section id="home" className="hero">
      <div className="container hero-wrap">
        <div>
          <motion.span initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="tag">
            Instant audits. Actionable fixes.
          </motion.span>
          <motion.h1 initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} transition={{delay:.05}} className="headline">
            AI-Powered SEO<br/>Bot for Local<br/>Businesses
          </motion.h1>
          <p className="lead">Instant audits. Actionable fixes. More customers.</p>
          <a href="#pricing" className="btn">Run Free Audit</a>
        </div>

        <motion.div initial={{opacity:0, scale:.96}} whileInView={{opacity:1, scale:1}} transition={{type:"spring", stiffness:120}} className="hero-visual">
          <img src={heroImg} alt="SEO Bot preview" style={{width:'100%', height:'100%', objectFit:'cover', borderRadius:'20px'}} />
        </motion.div>
      </div>
    </section>
  )
}

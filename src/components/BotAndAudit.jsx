import React from 'react';
import { motion } from 'framer-motion';

export default function BotAndAudit(){
  return (
    <section id="audit" className="section">
      <div className="container two-col">
        <motion.div initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} className="chat card">
          <h2>Bot Interaction</h2>
          <p className="muted">Enter your business URL or keyword for an instant audit.</p>
          <div className="bubble">Analyzing <strong>mybusiness.com</strong> for SEO health…</div>
          <div className="bubble">Audit Complete! Score: <strong>78/100</strong>. Let's look at the details.</div>
          <div className="bubble">Issues: Missing meta descriptions, slow page load (3.5s), no alt tags on images, low keyword density.</div>
          <div className="bubble">Fixes: Add unique meta descriptions, optimize images, enable browser caching, target long-tail keywords.</div>
          <div className="input-row">
            <input placeholder="mybusiness.com" />
            <button className="btn">Run Audit</button>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} className="summary card">
          <h2>Audit Summary</h2>
          <p className="muted">Key findings and recommendations.</p>
          <div className="donut" aria-label="SEO Score"></div>
          <p style={{textAlign:'center', marginTop:6}}>SEO Score</p>
          <h3>Key Issues:</h3>
          <ul className="list">
            <li>Missing Meta Descriptions</li>
            <li>Slow Page Load (3.5s)</li>
            <li>No Alt Tags on Images</li>
            <li>Low Keyword Density</li>
          </ul>
          <h3>Suggested Fixes:</h3>
          <ul className="list">
            <li>Implement unique meta descriptions for all pages.</li>
            <li>Optimize image sizes and formats.</li>
            <li>Add descriptive alt tags to all images.</li>
            <li>Research and integrate relevant long-tail keywords.</li>
          </ul>
          <div className="cta-bar">
            <a className="btn" href="#" onClick={(e)=>{e.preventDefault(); window.openAuth?.('signup')}}>Get Full Report (Sign Up)</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

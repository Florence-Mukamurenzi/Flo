import React from 'react';
import { motion } from 'framer-motion';

export default function Testimonials(){
  return (
    <section  className="testi">
      <div className="container">
        <h2 style={{textAlign:'center', marginBottom:22}}>Client Testimonials</h2>
        <motion.div initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} className="testi-card card">
          <div className="avatar" />
          <div>
            <p style={{fontSize:22, lineHeight:1.6}}>“Lorem ipsum dolor sit amet consectetur. In enim cursus odio accumsan…”</p>
            <div style={{marginTop:20}}>
              <div style={{fontWeight:800, fontSize:20}}>Name</div>
              <div className="muted">CEO</div>
            </div>
          </div>
        </motion.div>
        <div className="dots">
          <div className="dot"></div>
          <div className="dot active"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      </div>
    </section>
  )
}

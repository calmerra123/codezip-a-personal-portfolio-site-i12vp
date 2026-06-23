import { useEffect, useState } from 'react';

export default function Hero({ navigate }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <section className="hero">
      <div className="hero__bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?ixid=M3w5ODEwOTF8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzcGFjZSUyMGRlc2slMjBtaW5pbWFsfGVufDF8fHx8MTc4MjI1MzcwOHww&ixlib=rb-4.1.0&w=1600&h=900&fit=crop&crop=entropy&q=80&auto=format')" }} />
      <div className="hero__overlay" />
      <div className={`hero__content ${visible ? 'hero__content--visible' : ''}`}>
        <p className="hero__eyebrow">Available for freelance</p>
        <h1 className="hero__title">I design &amp; build<br />digital experiences<br /><em>people love.</em></h1>
        <p className="hero__sub">Full-stack product designer &amp; developer based in Portland, OR</p>
        <div className="hero__actions">
          <button className="btn btn--primary" onClick={() => navigate('projects')}>View My Work</button>
          <button className="btn btn--ghost" onClick={() => navigate('contact')}>Get in Touch</button>
        </div>
        <div className="hero__stats">
          <div className="hero__stat"><span className="hero__stat-num">7+</span><span className="hero__stat-label">Years Experience</span></div>
          <div className="hero__stat-divider" />
          <div className="hero__stat"><span className="hero__stat-num">52</span><span className="hero__stat-label">Projects Delivered</span></div>
          <div className="hero__stat-divider" />
          <div className="hero__stat"><span className="hero__stat-num">98%</span><span className="hero__stat-label">Client Satisfaction</span></div>
        </div>
      </div>
      <div className="hero__scroll-hint">scroll ↓</div>
    </section>
  );
}

export default function About() {
  return (
    <section className="about section">
      <div className="container about__grid">
        <div className="about__image-wrap">
          <img src="https://images.unsplash.com/photo-1506863530036-1efeddceb993?ixid=M3w5ODEwOTF8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwc3R1ZGlvJTIwbGlnaHR8ZW58MXx8fHwxNzgyMjUzNzA4fDA&ixlib=rb-4.1.0&w=600&h=700&fit=crop&crop=entropy&q=80&auto=format" alt="Jordan Avery" className="about__img" />
          <div className="about__badge">✦ Open to Work</div>
        </div>
        <div className="about__text">
          <p className="section__eyebrow">About Me</p>
          <h2 className="section__title">Crafting thoughtful products from concept to code</h2>
          <p className="about__body">Hi, I'm Jordan — a product designer and full-stack developer with a passion for building things that are both beautiful and technically robust. I believe the best digital experiences live at the intersection of empathy, aesthetics, and engineering.</p>
          <p className="about__body">I've worked with early-stage startups, Fortune 500 companies, and independent brands to turn fuzzy ideas into polished products. When I'm not at a keyboard, I'm hiking the Cascades or hunting for the best pour-over in Portland.</p>
          <div className="about__chips">
            {['Product Design','React / Next.js','Node.js','Figma','PostgreSQL','Motion Design'].map(c => (
              <span key={c} className="chip">{c}</span>
            ))}
          </div>
          <a href="#contact" className="btn btn--primary about__btn">Download CV</a>
        </div>
      </div>
    </section>
  );
}

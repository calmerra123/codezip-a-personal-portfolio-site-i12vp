const skills = [
  { label: 'UI / UX Design', pct: 95, icon: '🎨' },
  { label: 'React & Next.js', pct: 92, icon: '⚛️' },
  { label: 'Node & Express', pct: 85, icon: '🛠️' },
  { label: 'TypeScript', pct: 88, icon: '📘' },
  { label: 'PostgreSQL', pct: 80, icon: '🗄️' },
  { label: 'Motion & Animation', pct: 78, icon: '✨' },
];

export default function Skills() {
  return (
    <section className="skills section section--alt">
      <div className="container">
        <p className="section__eyebrow">Expertise</p>
        <h2 className="section__title">Skills &amp; Tools</h2>
        <div className="skills__grid">
          {skills.map(s => (
            <div key={s.label} className="skill-card">
              <div className="skill-card__icon">{s.icon}</div>
              <div className="skill-card__label">{s.label}</div>
              <div className="skill-card__bar-bg">
                <div className="skill-card__bar" style={{ '--pct': s.pct + '%' }} />
              </div>
              <span className="skill-card__pct">{s.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

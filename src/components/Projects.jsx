const projects = [
  {
    title: 'Bloom — Plant Care App',
    category: 'Mobile App · UI Design · React Native',
    desc: 'An AI-powered plant care companion that reminds users when to water, fertilize, and re-pot. Grew to 40 k users in 3 months post-launch.',
    img: 'https://images.unsplash.com/photo-1592249320068-e48abec82f03?ixid=M3w5ODEwOTF8MHwxfHNlYXJjaHwxfHxwbGFudCUyMGNhcmUlMjBtb2JpbGUlMjBhcHAlMjBncmVlbnxlbnwxfHx8fDE3ODIyNTM3MDl8MA&ixlib=rb-4.1.0&w=800&h=600&fit=crop&crop=entropy&q=80&auto=format',
    tags: ['React Native', 'Node.js', 'AI'],
    color: '#3d7a5e',
  },
  {
    title: 'Comet Dashboard',
    category: 'SaaS · Product Design · Full-stack',
    desc: 'Real-time analytics dashboard for e-commerce brands. Reduced time-to-insight by 60% through smart data visualisation and a clean design system.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixid=M3w5ODEwOTF8MHwxfHNlYXJjaHwxfHxhbmFseXRpY3MlMjBkYXNoYm9hcmQlMjBkYXJrJTIwdWklMjBzY3JlZW58ZW58MXx8fHwxNzgyMjUzNzA4fDA&ixlib=rb-4.1.0&w=800&h=600&fit=crop&crop=entropy&q=80&auto=format',
    tags: ['Next.js', 'PostgreSQL', 'Figma'],
    color: '#2a4a7f',
  },
  {
    title: 'Hearth — Food Delivery',
    category: 'Web App · Branding · Full-stack',
    desc: 'Farm-to-table meal kit delivery service. Designed the full brand identity, marketing site, and customer portal from scratch.',
    img: 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?ixid=M3w5ODEwOTF8MHwxfHNlYXJjaHwxfHxmYXJtJTIwdG8lMjB0YWJsZSUyMGZyZXNoJTIwZm9vZCUyMGluZ3JlZGllbnRzfGVufDF8fHx8MTc4MjI1MzcwOHww&ixlib=rb-4.1.0&w=800&h=600&fit=crop&crop=entropy&q=80&auto=format',
    tags: ['React', 'Stripe', 'Branding'],
    color: '#a0522d',
  },
  {
    title: 'Vault — Fintech Wallet',
    category: 'iOS App · UX Research · Design',
    desc: 'A privacy-first digital wallet that helps users track spending without sharing data with third parties. Winner of the 2023 Fintech UX Award.',
    img: 'https://images.unsplash.com/photo-1559028006-448665bd7c7f?ixid=M3w5ODEwOTF8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwYXBwJTIwd2FsbGV0JTIwZGFyayUyMGludGVyZmFjZXxlbnwxfHx8fDE3ODIyNTM3MDh8MA&ixlib=rb-4.1.0&w=800&h=600&fit=crop&crop=entropy&q=80&auto=format',
    tags: ['Figma', 'Prototyping', 'UX Research'],
    color: '#4a2c6e',
  },
  {
    title: 'Nomad — Travel Planning',
    category: 'Web App · Full-stack · Maps',
    desc: 'Collaborative trip planner with real-time itinerary syncing, budget tracking, and curated recommendations powered by a custom ML model.',
    img: 'https://images.unsplash.com/photo-1516546453174-5e1098a4b4af?ixid=M3w5ODEwOTF8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBwbGFubmluZyUyMG1hcCUyMGFkdmVudHVyZXxlbnwxfHx8fDE3ODIyNTM3MDh8MA&ixlib=rb-4.1.0&w=800&h=600&fit=crop&crop=entropy&q=80&auto=format',
    tags: ['Next.js', 'Maps API', 'ML'],
    color: '#1a5c70',
  },
  {
    title: 'Pulse — Health Tracker',
    category: 'Wearable · iOS · Dashboard',
    desc: 'Companion app for a wearable health monitor. Surfaces actionable health insights from raw sensor data through elegant, readable charts.',
    img: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?ixid=M3w5ODEwOTF8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjBmaXRuZXNzJTIwdHJhY2tlciUyMGFwcCUyMHdlYXJhYmxlfGVufDF8fHx8MTc4MjI1MzcwOHww&ixlib=rb-4.1.0&w=800&h=600&fit=crop&crop=entropy&q=80&auto=format',
    tags: ['Swift UI', 'HealthKit', 'Charts'],
    color: '#7a1c3e',
  },
];

export default function Projects({ navigate, full }) {
  const displayed = full ? projects : projects.slice(0, 3);
  return (
    <section className={`projects section ${full ? 'projects--full' : ''}`}>
      <div className="container">
        {!full && <p className="section__eyebrow">Selected Work</p>}
        {!full && <h2 className="section__title">Projects I'm proud of</h2>}
        {full && <h1 className="projects__full-title">All Projects</h1>}
        <div className="projects__grid">
          {displayed.map((p, i) => (
            <div key={p.title} className="project-card" style={{ '--accent': p.color }}>
              <div className="project-card__img-wrap">
                <img src={p.img} alt={p.title} className="project-card__img" />
                <div className="project-card__overlay" />
              </div>
              <div className="project-card__body">
                <p className="project-card__category">{p.category}</p>
                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__desc">{p.desc}</p>
                <div className="project-card__tags">
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
        {!full && (
          <div className="projects__more">
            <button className="btn btn--outline" onClick={() => navigate('projects')}>See All Projects →</button>
          </div>
        )}
      </div>
    </section>
  );
}

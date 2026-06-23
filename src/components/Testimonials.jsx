const testimonials = [
  {
    quote: "Jordan completely transformed how we think about our product. The new interface reduced churn by 28% in the first quarter alone. Truly exceptional work.",
    name: "Sarah Kimani",
    role: "CEO, Comet Analytics",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixid=M3w5ODEwOTF8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGJ1c2luZXNzJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzgyMjUzNzA4fDA&ixlib=rb-4.1.0&w=200&h=200&fit=crop&crop=entropy&q=80&auto=format",
  },
  {
    quote: "We hired Jordan to redesign our checkout flow and the results were staggering — a 41% lift in conversion. The attention to detail is second to none.",
    name: "Marcus Chen",
    role: "CTO, Hearth Foods",
    avatar: "https://images.unsplash.com/photo-1701980889802-55ff39e2e973?ixid=M3w5ODEwOTF8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBhc2lhbiUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzgyMjUzNzA4fDA&ixlib=rb-4.1.0&w=200&h=200&fit=crop&crop=entropy&q=80&auto=format",
  },
  {
    quote: "I've worked with a lot of freelancers and Jordan is in a different league. Fast, communicative, and the final product was exactly what we envisioned.",
    name: "Priya Nair",
    role: "Founder, Bloom App",
    avatar: "https://images.unsplash.com/photo-1581065178047-8ee15951ede6?ixid=M3w5ODEwOTF8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGluZGlhbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc4MjI1MzcwOHww&ixlib=rb-4.1.0&w=200&h=200&fit=crop&crop=entropy&q=80&auto=format",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials section section--alt">
      <div className="container">
        <p className="section__eyebrow">Kind Words</p>
        <h2 className="section__title">What clients say</h2>
        <div className="testi__grid">
          {testimonials.map(t => (
            <div key={t.name} className="testi-card">
              <p className="testi-card__quote">"{t.quote}"</p>
              <div className="testi-card__author">
                <img src={t.avatar} alt={t.name} className="testi-card__avatar" />
                <div>
                  <p className="testi-card__name">{t.name}</p>
                  <p className="testi-card__role">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

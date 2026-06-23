import { useState } from 'react';

export default function Contact({ full }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className={`contact section ${full ? 'contact--full' : ''}`}>
      <div className="container contact__grid">
        <div className="contact__left">
          <p className="section__eyebrow">Get In Touch</p>
          <h2 className="section__title">Let's build something great together</h2>
          <p className="contact__body">Whether you have a project in mind, a question, or just want to say hi — my inbox is always open.</p>
          <div className="contact__links">
            <a href="mailto:jordan@avery.design" className="contact__link">✉ jordan@avery.design</a>
            <a href="tel:+15035550192" className="contact__link">📞 (503) 555-0192</a>
            <span className="contact__link">📍 Portland, OR</span>
          </div>
          <div className="contact__socials">
            {['Twitter', 'Dribbble', 'GitHub', 'LinkedIn'].map(s => (
              <a key={s} href="#" className="contact__social-btn">{s}</a>
            ))}
          </div>
        </div>
        <div className="contact__right">
          {sent ? (
            <div className="contact__success">
              <div className="contact__success-icon">🎉</div>
              <h3>Message sent!</h3>
              <p>Thanks for reaching out — I'll reply within 24 hours.</p>
              <button className="btn btn--primary" onClick={() => setSent(false)}>Send another</button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input id="name" type="text" placeholder="Your full name" required
                  value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" placeholder="you@example.com" required
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Tell me about your project..." required
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
              </div>
              <button className="btn btn--primary btn--full" type="submit">Send Message ✦</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

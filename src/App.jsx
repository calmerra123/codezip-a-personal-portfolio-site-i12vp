import './styles.css';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Nav from './components/Nav';
import { useEffect, useMemo, useState } from 'react';
import { supabase, configured } from './supabaseClient';

const views = new Set(['home', 'projects', 'contact', 'signup', 'admin']);
const ADMIN_EMAIL = 'grossavi85@gmail.com';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterName, setNewsletterName] = useState('');
  const [newsletterMessage, setNewsletterMessage] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('');
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [session, setSession] = useState(null);
  const [adminRows, setAdminRows] = useState([]);
  const [adminStatus, setAdminStatus] = useState('');
  const [adminLoading, setAdminLoading] = useState(false);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      setActiveSection(views.has(hash) ? hash : 'home');
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  useEffect(() => {
    if (!configured) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session ?? null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!configured || activeSection !== 'admin') return;
    loadAdminRows();
  }, [activeSection, session]);

  const navigate = (section) => {
    window.location.hash = section;
    setActiveSection(section);
  };

  const isAdmin = session?.user?.email === ADMIN_EMAIL;

  const loadAdminRows = async () => {
    if (!configured) return;
    const { data, error } = await supabase
      .from('app_rxjxy0_broadcast_signups')
      .select('id, created_at, email, name, message')
      .order('created_at', { ascending: false });
    if (error) {
      setAdminStatus(error.message);
      return;
    }
    setAdminRows(data ?? []);
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setNewsletterStatus('');
    if (!configured) {
      setNewsletterStatus('Broadcast signup is not configured yet.');
      return;
    }
    setNewsletterLoading(true);
    const { error } = await supabase.from('app_rxjxy0_broadcast_signups').insert([
      {
        email: newsletterEmail.trim(),
        name: newsletterName.trim() || null,
        message: newsletterMessage.trim() || null,
      },
    ]);
    setNewsletterLoading(false);
    if (error) {
      setNewsletterStatus(error.message);
      return;
    }
    setNewsletterEmail('');
    setNewsletterName('');
    setNewsletterMessage('');
    setNewsletterStatus("Thanks — you're on the broadcast list!");
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!configured) {
      setAdminStatus('Authentication is not configured yet.');
      return;
    }
    setAdminLoading(true);
    setAdminStatus('');
    const { error } = await supabase.auth.signInWithPassword({
      email: adminEmail,
      password: adminPassword,
    });
    setAdminLoading(false);
    if (error) setAdminStatus(error.message);
  };

  const adminHasAccess = useMemo(() => session?.user?.email === ADMIN_EMAIL, [session]);

  return (
    <div className="app">
      <Nav activeSection={activeSection} navigate={navigate} />
      {activeSection === 'home' && <Hero navigate={navigate} />}
      {activeSection === 'home' && <About />}
      {activeSection === 'home' && <Skills />}
      {activeSection === 'home' && <Projects navigate={navigate} />}
      {activeSection === 'home' && <Testimonials />}
      {activeSection === 'home' && <Contact full />}
      {activeSection === 'projects' && <Projects navigate={navigate} full />}
      {activeSection === 'contact' && <Contact full />}
      {activeSection === 'signup' && (
        <section className="newsletter section">
          <div className="container newsletter__grid">
            <div>
              <p className="section__eyebrow">Broadcast List</p>
              <h1 className="projects__full-title">Sign up for email updates</h1>
              <p className="contact__body">Join the broadcast list to receive updates, launch announcements, and occasional project notes.</p>
            </div>
            <form className="contact__form newsletter__form" onSubmit={handleNewsletterSubmit}>
              <div className="form-group">
                <label htmlFor="newsletter-name">Name</label>
                <input id="newsletter-name" type="text" placeholder="Your name" value={newsletterName} onChange={(e) => setNewsletterName(e.target.value)} />
              </div>
              <div className="form-group">
                <label htmlFor="newsletter-email">Email</label>
                <input id="newsletter-email" type="email" placeholder="you@example.com" required value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)} />
              </div>
              <div className="form-group">
                <label htmlFor="newsletter-message">Message</label>
                <textarea id="newsletter-message" rows="4" placeholder="Optional note" value={newsletterMessage} onChange={(e) => setNewsletterMessage(e.target.value)} />
              </div>
              <button className="btn btn--primary btn--full" type="submit" disabled={newsletterLoading}>
                {newsletterLoading ? 'Joining...' : 'Join Broadcast List'}
              </button>
              {newsletterStatus && <p className="form-status">{newsletterStatus}</p>}
            </form>
          </div>
        </section>
      )}
      {activeSection === 'admin' && (
        <section className="admin section">
          <div className="container admin__grid">
            <div>
              <p className="section__eyebrow">Admin Panel</p>
              <h1 className="projects__full-title">Broadcast signups</h1>
              <p className="contact__body">View the emails collected from the broadcast list signup form.</p>
            </div>
            {!configured ? (
              <p className="form-status">Admin access is not configured yet.</p>
            ) : !session ? (
              <form className="contact__form admin__login" onSubmit={handleAdminLogin}>
                <div className="form-group">
                  <label htmlFor="admin-email">Admin email</label>
                  <input id="admin-email" type="email" value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} placeholder="grossavi85@gmail.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="admin-password">Password</label>
                  <input id="admin-password" type="password" value={adminPassword} onChange={(e) => setAdminPassword(e.target.value)} placeholder="Your password" required />
                </div>
                <button className="btn btn--primary btn--full" type="submit" disabled={adminLoading}>{adminLoading ? 'Signing in...' : 'Sign in'}</button>
                {adminStatus && <p className="form-status">{adminStatus}</p>}
              </form>
            ) : !adminHasAccess ? (
              <p className="form-status">Not authorized</p>
            ) : (
              <div className="admin__panel">
                <button className="btn btn--outline admin__refresh" onClick={loadAdminRows}>Refresh</button>
                {adminRows.length === 0 ? (
                  <p className="form-status">No broadcast signups yet.</p>
                ) : (
                  <div className="admin__table-wrap">
                    <table className="admin__table">
                      <thead>
                        <tr>
                          <th>Email</th>
                          <th>Name</th>
                          <th>Message</th>
                          <th>Signed up</th>
                        </tr>
                      </thead>
                      <tbody>
                        {adminRows.map((row) => (
                          <tr key={row.id}>
                            <td>{row.email}</td>
                            <td>{row.name || '—'}</td>
                            <td>{row.message || '—'}</td>
                            <td>{new Date(row.created_at).toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {adminStatus && <p className="form-status">{adminStatus}</p>}
              </div>
            )}
          </div>
        </section>
      )}
      <Footer navigate={navigate} />
    </div>
  );
}

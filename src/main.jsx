import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, BarChart3, Bot, CheckCircle2, Clock3, DollarSign, ShieldCheck, Sparkles, Target, Workflow, Zap } from 'lucide-react';
import './styles.css';

const ctaHref = 'mailto:shiva.techservices@gmail.com?subject=Free%20AI%20Growth%20Strategy%20Session&body=Hi%20Shiva%2C%20I%20would%20like%20to%20book%20a%20free%20AI%20Growth%20Strategy%20Session.%0A%0AMy%20business%3A%0AMain%20workflow%20challenge%3A%0ABest%20time%20to%20connect%3A';

const outcomes = [
  { icon: Clock3, title: 'Save time', copy: 'Remove repetitive work from lead follow-up, reporting, scheduling, customer response, and operations.' },
  { icon: DollarSign, title: 'Reduce costs', copy: 'Identify manual tasks, delays, and duplicated effort that quietly increase operating costs.' },
  { icon: Target, title: 'Improve lead flow', copy: 'Use practical automation to capture, qualify, route, and follow up with better prospects faster.' },
  { icon: BarChart3, title: 'Scale smarter', copy: 'Build workflow systems that make growth more predictable without adding unnecessary complexity.' },
];

const process = [
  { step: '01', title: 'Assess', copy: 'Map your current processes, bottlenecks, cost leaks, and automation readiness.' },
  { step: '02', title: 'Implement', copy: 'Design narrow, supervised AI agents and workflow automations around one valuable business process.' },
  { step: '03', title: 'Multiply', copy: 'Measure the outcome, improve the workflow, and scale the system across sales, operations, and delivery.' },
];

const fit = [
  'You rely on manual follow-up, spreadsheets, inboxes, or disconnected tools.',
  'You want AI adoption tied to business outcomes, not random tool experiments.',
  'You need a practical roadmap before investing in software, ads, or more staff.',
  'You are a business owner, consultant, entrepreneur, or financial professional ready to improve operations.'
];

const automationIdeas = [
  'Lead capture and qualification',
  'CRM updates and sales alerts',
  'Customer response workflows',
  'Appointment reminders and follow-up',
  'Operations reporting and summaries',
  'Internal knowledge and support agents'
];

function App() {
  return (
    <main>
      <section className="hero section-pad">
        <div className="glow glow-one" />
        <div className="glow glow-two" />
        <nav className="nav container" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Shiva BM home">
            <span className="brand-mark">SBM</span>
            <span>Shiva BM</span>
          </a>
          <a className="nav-cta" href={ctaHref}>Book free session</a>
        </nav>

        <div id="top" className="hero-grid container">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={16} /> AI Automation Consulting for Business Growth</div>
            <h1>Turn manual business processes into practical AI-powered workflows.</h1>
            <p className="hero-subtitle">
              I help business owners, consultants, entrepreneurs, and financial professionals identify where AI agents and workflow automation can save time, reduce costs, improve efficiency, generate better leads, and support profitable growth.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={ctaHref}>Book a Free AI Growth Strategy Session <ArrowRight size={18} /></a>
              <a className="button button-secondary" href="#assessment">See what we assess</a>
            </div>
            <div className="trust-strip" aria-label="Credibility points">
              <span><ShieldCheck size={18} /> 20+ years IT and financial services experience</span>
              <span><Workflow size={18} /> Enterprise-grade thinking for SMB growth</span>
            </div>
          </div>

          <aside className="hero-card" aria-label="AI readiness snapshot">
            <div className="card-topline">Free AI Business Readiness Assessment</div>
            <h2>Find your highest-value workflow to automate first.</h2>
            <div className="score-card">
              <div>
                <span className="mini-label">Focus</span>
                <strong>One painful process</strong>
              </div>
              <div>
                <span className="mini-label">Goal</span>
                <strong>Measurable efficiency</strong>
              </div>
            </div>
            <ul className="check-list compact">
              <li><CheckCircle2 size={18} /> Process bottleneck review</li>
              <li><CheckCircle2 size={18} /> Automation opportunity map</li>
              <li><CheckCircle2 size={18} /> Practical next-step recommendation</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="section-pad problem-section">
        <div className="container narrow center">
          <p className="section-kicker">The real problem</p>
          <h2>Most businesses do not need more AI tools. They need one workflow that works better.</h2>
          <p>
            Manual handoffs, slow follow-up, disconnected data, and repetitive operations create hidden costs. The right AI automation strategy starts with your business process, then applies the right technology only where it creates measurable value.
          </p>
        </div>
      </section>

      <section className="section-pad" id="assessment">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">What the session is designed to uncover</p>
            <h2>Clear business outcomes before technical implementation.</h2>
          </div>
          <div className="outcome-grid">
            {outcomes.map(({ icon: Icon, title, copy }) => (
              <article className="outcome-card" key={title}>
                <div className="icon-wrap"><Icon size={24} /></div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad framework-section">
        <div className="container framework-grid">
          <div>
            <p className="section-kicker">The A.I.M. Framework</p>
            <h2>A practical path from automation idea to business impact.</h2>
            <p>
              Shiva BM combines enterprise technology leadership, financial services experience, and business growth consulting to simplify AI adoption into a practical, outcome-led implementation path.
            </p>
          </div>
          <div className="process-stack">
            {process.map((item) => (
              <article className="process-card" key={item.step}>
                <span>{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad offer-section">
        <div className="container offer-grid">
          <div className="offer-panel">
            <div className="eyebrow dark"><Bot size={16} /> Clear offer</div>
            <h2>Book a Free AI Growth Strategy Session</h2>
            <p>
              A focused conversation to identify your best first automation opportunity and decide whether AI automation consulting or done-for-you implementation makes sense for your business.
            </p>
            <a className="button button-primary dark-button" href={ctaHref}>Request the free session <ArrowRight size={18} /></a>
          </div>
          <div className="fit-panel">
            <h3>This is a strong fit if:</h3>
            <ul className="check-list">
              {fit.map((item) => <li key={item}><CheckCircle2 size={18} /> {item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad automation-section">
        <div className="container automation-grid">
          <div>
            <p className="section-kicker">Example workflow opportunities</p>
            <h2>Start small. Prove value. Then scale.</h2>
          </div>
          <div className="tag-grid">
            {automationIdeas.map((item) => <span key={item}><Zap size={16} /> {item}</span>)}
          </div>
        </div>
      </section>

      <section className="section-pad proof-section">
        <div className="container proof-grid">
          <div>
            <p className="section-kicker">Credibility without hype</p>
            <h2>Built on real enterprise and financial-services experience.</h2>
          </div>
          <div className="proof-list">
            <p><strong>20+ years</strong> in IT, financial services, enterprise architecture, digital transformation, and AI strategy.</p>
            <p><strong>Practical implementation focus</strong> for business owners who need clarity, not AI hype.</p>
            <p><strong>Proof placeholders:</strong> Add client testimonials, case studies, logos, or quantified outcomes here only after they are verified.</p>
          </div>
        </div>
      </section>

      <section className="final-cta section-pad">
        <div className="container narrow center">
          <p className="section-kicker">Next step</p>
          <h2>Ready to find the first workflow your business should automate?</h2>
          <p>
            Book a free AI Growth Strategy Session and walk away with a clearer view of where automation can save time, reduce costs, and improve performance.
          </p>
          <a className="button button-primary" href={ctaHref}>Book a Free AI Growth Strategy Session <ArrowRight size={18} /></a>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© 2026 Shiva BM. AI Automation Consulting.</span>
          <span>Practical AI implementation for business growth.</span>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

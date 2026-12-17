import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Building2,
  Check,
  FileSpreadsheet,
  Lock,
  Mail,
  MessageCircle,
  ShieldCheck,
  User,
  UsersRound,
} from 'lucide-react';

const CLIENT_OPTIONS = [
  { value: '1-25', label: '1–25' },
  { value: '25-100', label: '25–100' },
  { value: '100-300', label: '100–300' },
  { value: '300+', label: '300+' },
];

const TOOL_OPTIONS = [
  { value: 'Tally Prime', label: 'Tally Prime / ERP 9' },
  { value: 'Zoho Books', label: 'Zoho Books' },
  { value: 'Busy Accounting', label: 'Busy' },
  { value: 'Excel Spreadsheets', label: 'Excel / CSV' },
];

const FEATURES = [
  {
    icon: FileSpreadsheet,
    title: 'Works with what you use',
    text: 'Tally, Zoho, Busy and Excel exports. No migration.',
  },
  {
    icon: UsersRound,
    title: 'Your team stays in control',
    text: 'Explainable matches with maker-checker sign-off.',
  },
  {
    icon: ShieldCheck,
    title: 'Client data kept separate',
    text: 'Each firm’s data is isolated and never shared.',
  },
];

const STEPS = [
  { n: '01', title: 'Apply', text: 'Two minutes, right here.' },
  { n: '02', title: '15-min call', text: 'With the founders, to see if it fits.' },
  { n: '03', title: '30-day pilot', text: 'Full access plus a few short feedback sessions.' },
];

export const PilotApply: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [formData, setFormData] = useState({
    partnerName: '',
    firmName: '',
    email: '',
    whatsapp: '',
    clientCount: '25-100',
    software: 'Tally Prime',
    agreeTerms: false,
  });

  const set = <K extends keyof typeof formData>(key: K, value: (typeof formData)[K]) =>
    setFormData((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!formData.agreeTerms) {
      setError('Please confirm you’d like to join the pilot.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/ca-firm-pilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, _honeypot: honeypot }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || 'Something went wrong. Please try again.');
      }

      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#ffffff', '#fcf6f4', '#a1a1aa'],
      });
      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pilot reveal-up" id="pilot-apply">
      <div className="pilot__glow" aria-hidden="true" />

      <div className="pilot__grid">
        {/* ---------- Left: the offer ---------- */}
        <div className="pilot__intro">
          <span className="pilot__badge">
            <span className="pilot__pulse" aria-hidden="true" />
            Free 30-day pilot · Small cohort
          </span>

          <h3 className="pilot__heading">Apply for the CA Close Pilot</h3>
          <p className="pilot__sub">
            Run a full monthly Purchase Register vs GSTR-2B cycle for up to 5 client GSTINs, with file
            validation, exception resolution and reviewer controls built in.
          </p>

          <ul className="pilot__features">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="pilot__icon">
                  <Icon size={16} strokeWidth={1.75} />
                </span>
                <span>
                  <strong>{title}</strong>
                  <em>{text}</em>
                </span>
              </li>
            ))}
          </ul>

          <ol className="pilot__steps">
            {STEPS.map((s) => (
              <li key={s.n}>
                <span className="pilot__step-n">{s.n}</span>
                <strong>{s.title}</strong>
                <em>{s.text}</em>
              </li>
            ))}
          </ol>

          <p className="pilot__terms">No cost · No card · No commitment after 30 days</p>
        </div>

        {/* ---------- Right: the form card ---------- */}
        <div className="pilot__card">
          {submitted ? (
            <div className="pilot__done" role="status">
              <div className="pilot__done-check">
                <Check size={26} strokeWidth={2.25} />
              </div>
              <h4>You’re on the list, {formData.partnerName.split(' ').slice(-1)[0] || 'Partner'}.</h4>
              <p>
                Thanks for applying on behalf of <strong>{formData.firmName || 'your firm'}</strong>. Here’s
                what happens next:
              </p>
              <ol className="pilot__next">
                <li>
                  <MessageCircle size={16} strokeWidth={1.75} />
                  We’ll message you on WhatsApp at <strong>{formData.whatsapp}</strong> within one working day.
                </li>
                <li>
                  <User size={16} strokeWidth={1.75} />
                  A 15-minute call with the founders to understand your reconciliation workflow.
                </li>
                <li>
                  <Check size={16} strokeWidth={1.75} />
                  If it’s a fit, your 30-day pilot starts right after.
                </li>
              </ol>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="pilot__form" noValidate={false}>
              <div className="pilot__card-head">
                <h4>Reserve a pilot slot</h4>
                <span>Takes about 2 minutes</span>
              </div>

              {/* Honeypot: hidden from people, catches bots */}
              <div className="pilot__hp" aria-hidden="true">
                <label htmlFor="company_url">Company URL</label>
                <input
                  type="text"
                  id="company_url"
                  name="company_url"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="pilot__row">
                <Field id="pf-name" label="Partner name" icon={User}>
                  <input
                    id="pf-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="CA Rajesh Singhania"
                    value={formData.partnerName}
                    onChange={(e) => set('partnerName', e.target.value)}
                  />
                </Field>
                <Field id="pf-firm" label="Firm name" icon={Building2}>
                  <input
                    id="pf-firm"
                    type="text"
                    required
                    autoComplete="organization"
                    placeholder="Singhania & Associates"
                    value={formData.firmName}
                    onChange={(e) => set('firmName', e.target.value)}
                  />
                </Field>
              </div>

              <div className="pilot__row">
                <Field id="pf-email" label="Work email" icon={Mail}>
                  <input
                    id="pf-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="partner@firm.com"
                    value={formData.email}
                    onChange={(e) => set('email', e.target.value)}
                  />
                </Field>
                <Field id="pf-wa" label="WhatsApp number" icon={MessageCircle}>
                  <input
                    id="pf-wa"
                    type="tel"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    pattern="^\+?[0-9\s\-]{10,15}$"
                    title="10-digit mobile number, optionally with +91"
                    placeholder="+91 98765 43210"
                    value={formData.whatsapp}
                    onChange={(e) => set('whatsapp', e.target.value)}
                  />
                </Field>
              </div>

              <fieldset className="pilot__chips">
                <legend>GST clients your firm handles</legend>
                <div role="radiogroup">
                  {CLIENT_OPTIONS.map((o) => (
                    <label key={o.value} className={formData.clientCount === o.value ? 'is-on' : ''}>
                      <input
                        type="radio"
                        name="clientCount"
                        value={o.value}
                        checked={formData.clientCount === o.value}
                        onChange={() => set('clientCount', o.value)}
                      />
                      {o.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="pilot__chips">
                <legend>Main accounting software</legend>
                <div role="radiogroup">
                  {TOOL_OPTIONS.map((o) => (
                    <label key={o.value} className={formData.software === o.value ? 'is-on' : ''}>
                      <input
                        type="radio"
                        name="software"
                        value={o.value}
                        checked={formData.software === o.value}
                        onChange={() => set('software', o.value)}
                      />
                      {o.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="pilot__consent" htmlFor="pilot-agree">
                <input
                  type="checkbox"
                  id="pilot-agree"
                  checked={formData.agreeTerms}
                  onChange={(e) => set('agreeTerms', e.target.checked)}
                />
                <span className="pilot__box" aria-hidden="true">
                  <Check size={13} strokeWidth={3} />
                </span>
                <span>
                  I’d like to join Teoor’s 30-day pilot for up to 5 client GSTINs, and I’m happy to be contacted on
                  WhatsApp and email about it.
                </span>
              </label>

              {error && (
                <div className="pilot__error" role="alert">
                  {error}
                </div>
              )}

              <button type="submit" className="pilot__submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span className="pilot__spinner" aria-hidden="true" /> Sending…
                  </>
                ) : (
                  <>
                    Apply for the pilot
                    <ArrowRight size={18} strokeWidth={2} className="pilot__arrow" />
                  </>
                )}
              </button>

              <p className="pilot__privacy">
                <Lock size={12} strokeWidth={2} /> We only use these details to contact you about the pilot.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface FieldProps {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  children: React.ReactNode;
}

const Field: React.FC<FieldProps> = ({ id, label, icon: Icon, children }) => (
  <div className="pilot__field">
    <label htmlFor={id}>{label}</label>
    <div className="pilot__control">
      <Icon size={16} strokeWidth={1.75} />
      {children}
    </div>
  </div>
);

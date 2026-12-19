import { useId, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CircleCheck, RefreshCw } from 'lucide-react';

import { company } from '../../data/company';
import { services } from '../../data/services';
import { accent } from '../../lib/style';

type Fields = { name: string; phone: string; email: string; hospital: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const topics = [...services.map((s) => ({ key: s.key, label: s.name })), { key: 'knockdok', label: 'KnockDok HIS' }];

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please tell us your name.';
  if (!/^[+()\d\s-]{7,20}$/.test(f.phone.trim())) e.phone = 'Enter a phone number with country code, e.g. +91 73059 84925.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Enter a valid email address.';
  return e;
}

/**
 * Frontend-only enquiry form. There is no backend: on submit it validates,
 * then opens the visitor's email app with the enquiry pre-filled to the company inbox.
 * Swap `deliver()` for an API call once a form endpoint exists.
 */
export function ContactForm({ defaultTopic, showHospital = false, title = 'Quick Enquiry' }: { defaultTopic?: string; showHospital?: boolean; title?: string }) {
  const uid = useId();
  const [fields, setFields] = useState<Fields>({ name: '', phone: '', email: '', hospital: '', message: '' });
  const [picked, setPicked] = useState<string[]>(defaultTopic ? [defaultTopic] : []);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    const next = { ...fields, [k]: e.target.value };
    setFields(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(fields));
  };

  const deliver = () => {
    const topicLabels = topics.filter((t) => picked.includes(t.key)).map((t) => t.label);
    const subject = `Website enquiry${topicLabels.length ? ` — ${topicLabels.join(', ')}` : ''}`;
    const lines = [`Name: ${fields.name.trim()}`, `Phone: ${fields.phone.trim()}`, `Email: ${fields.email.trim()}`];
    if (fields.hospital.trim()) lines.push(`Hospital: ${fields.hospital.trim()}`);
    if (topicLabels.length) lines.push(`Interested in: ${topicLabels.join(', ')}`);
    if (fields.message.trim()) lines.push('', fields.message.trim());
    const body = lines.join('\n');
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    setTouched({ name: true, phone: true, email: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    deliver();
    setSent(true);
  };

  const field = (k: keyof Fields, label: string, opts: { type?: string; required?: boolean; autoComplete?: string; placeholder?: string } = {}) => (
    <div className={`field${errors[k] && touched[k] ? ' has-error' : ''}`}>
      <label htmlFor={`${uid}-${k}`}>
        {label}
        {opts.required && <span aria-hidden> *</span>}
      </label>
      <input
        id={`${uid}-${k}`}
        name={k}
        type={opts.type ?? 'text'}
        value={fields[k]}
        onChange={set(k)}
        onBlur={blur(k)}
        required={opts.required}
        autoComplete={opts.autoComplete}
        placeholder={opts.placeholder}
        aria-invalid={!!(errors[k] && touched[k])}
        aria-describedby={errors[k] && touched[k] ? `${uid}-${k}-err` : undefined}
      />
      {errors[k] && touched[k] && (
        <span className="field__error" id={`${uid}-${k}-err`}>
          {errors[k]}
        </span>
      )}
    </div>
  );

  return (
    <div className="contact-form card">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="sent"
            className="contact-form__done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            role="status"
          >
            <CircleCheck className="contact-form__done-icon" aria-hidden />
            <h3 className="h3">Thanks, {fields.name.split(' ')[0]}!</h3>
            <p className="muted">
              Your email app should now be open with your enquiry ready to send. If it didn&rsquo;t open, write to us at{' '}
              <a href={`mailto:${company.email}`} className="accent-text">
                {company.email}
              </a>
              .
            </p>
            <button type="button" className="btn btn--sm" onClick={() => setSent(false)}>
              <RefreshCw aria-hidden /> Edit enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" noValidate onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <h3 className="h3 contact-form__title">{title}</h3>
            <fieldset className="topics">
              <legend>I&rsquo;m interested in</legend>
              <div className="topics__list">
                {topics.map((t) => {
                  const on = picked.includes(t.key);
                  return (
                    <button
                      key={t.key}
                      type="button"
                      className={`topic${on ? ' is-on' : ''}`}
                      aria-pressed={on}
                      style={accent(t.key === 'knockdok' ? 'brand' : t.key)}
                      onClick={() => setPicked((p) => (on ? p.filter((x) => x !== t.key) : [...p, t.key]))}
                    >
                      <span className="dot" aria-hidden /> {t.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <div className="contact-form__grid">
              {field('name', 'Name', { required: true, autoComplete: 'name' })}
              {field('phone', 'Mobile Number', { type: 'tel', required: true, autoComplete: 'tel' })}
              {field('email', 'Email', { type: 'email', required: true, autoComplete: 'email' })}
              {showHospital && field('hospital', 'Hospital Name', { autoComplete: 'organization' })}
            </div>
            <div className="field">
              <label htmlFor={`${uid}-message`}>Message</label>
              <textarea
                id={`${uid}-message`}
                name="message"
                rows={4}
                value={fields.message}
                onChange={set('message')}
                placeholder="Tell us a little about your goals or challenge."
              />
            </div>
            <div className="contact-form__foot">
              <p className="muted contact-form__note">Opens your email app, addressed to {company.email}. We never share your details.</p>
              <button type="submit" className="btn btn--primary">
                Send enquiry <ArrowRight className="arrow" aria-hidden />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Send, Phone, ShieldCheck, ArrowRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { SITE_INFO, ALL_SERVICES } from '../data/siteData';

interface QuoteFormProps {
  defaultService?: string;
  compact?: boolean;
  title?: string;
  subtitle?: string;
}

const SERVICE_OPTIONS = [...ALL_SERVICES.map((s) => s.title), 'Autre projet de rénovation'];

export function QuoteForm({
  defaultService = 'Tous travaux de peinture',
  compact = false,
  title = 'Demander votre devis gratuit',
  subtitle = 'Remplissez le formulaire, votre demande part directement par e-mail. Réponse par téléphone.',
}: QuoteFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState(defaultService);
  const [clientType, setClientType] = useState<'particulier' | 'professionnel'>('particulier');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  useEffect(() => { setService(defaultService); }, [defaultService]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Veuillez indiquer votre nom.';
    const cleanPhone = phone.replace(/[\s.-]/g, '');
    if (!/^(\+33|0)[1-9]\d{8}$/.test(cleanPhone)) next.phone = 'Indiquez un numéro français valide (ex. 06 12 34 56 78).';
    if (!city.trim()) next.city = 'Indiquez la commune du chantier.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!validate()) return;
    setStatus('sending');
    try {
      // Envoi direct par e-mail à Horama Studio via FormSubmit (AJAX, sans redirection).
      const response = await fetch('https://formsubmit.co/ajax/tbanhng@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: 'Nouvelle demande de devis — 2M RÉNOVATION',
          _template: 'table',
          _url: window.location.href,
          Nom: name.trim(),
          'Type de client': clientType,
          Téléphone: phone.trim(),
          'Commune du chantier': city.trim(),
          'Type de travaux': service,
          Message: message.trim() || '(aucun message)',
          Source: 'Formulaire de devis du site 2m-renovation.vercel.app',
        }),
      });
      const data = await response.json().catch(() => null);
      const sent = response.ok && data && (data.success === true || data.success === 'true');
      if (!sent) {
        throw new Error('send_failed');
      }
      setStatus('success');
      setName('');
      setPhone('');
      setCity('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  const inputCls = (err?: string) =>
    `w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 ${err ? 'border-red-600' : 'border-neutral-300'}`;

  return (
    <form onSubmit={handleSubmit} noValidate className={`bg-white border border-neutral-200 rounded-lg shadow-sm ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'}`}>
      <div className="mb-5">
        <h3 className="font-display font-extrabold text-xl sm:text-2xl text-neutral-900">{title}</h3>
        <p className="text-sm text-neutral-600 mt-1">{subtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-1 p-1 bg-neutral-100 rounded-md mb-4">
        {(['particulier', 'professionnel'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setClientType(t)}
            className={`py-2 text-xs sm:text-sm font-semibold rounded transition-colors capitalize ${clientType === t ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-600 hover:text-neutral-900'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-3.5">
        <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-3.5`}>
          <div>
            <label htmlFor={`qf-name-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-neutral-700 mb-1">Nom et prénom *</label>
            <input id={`qf-name-${compact ? 'c' : 'f'}`} type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex. Marc Dupont" className={inputCls(errors.name)} />
            {errors.name && <p className="text-xs text-red-700 mt-1 font-medium">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor={`qf-phone-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-neutral-700 mb-1">Téléphone *</label>
            <input id={`qf-phone-${compact ? 'c' : 'f'}`} type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="06 00 00 00 00" className={`${inputCls(errors.phone)} tabular-nums`} />
            {errors.phone && <p className="text-xs text-red-700 mt-1 font-medium">{errors.phone}</p>}
          </div>
        </div>

        <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-3.5`}>
          <div>
            <label htmlFor={`qf-city-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-neutral-700 mb-1">Commune du chantier *</label>
            <input id={`qf-city-${compact ? 'c' : 'f'}`} type="text" required value={city} onChange={(e) => setCity(e.target.value)} placeholder="Votre commune" className={inputCls(errors.city)} />
            {errors.city && <p className="text-xs text-red-700 mt-1 font-medium">{errors.city}</p>}
          </div>
          <div>
            <label htmlFor={`qf-service-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-neutral-700 mb-1">Type de travaux *</label>
            <select id={`qf-service-${compact ? 'c' : 'f'}`} value={service} onChange={(e) => setService(e.target.value)} className={inputCls()}>
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor={`qf-msg-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-neutral-700 mb-1">Décrivez brièvement votre besoin</label>
          <textarea id={`qf-msg-${compact ? 'c' : 'f'}`} rows={compact ? 2 : 4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Pièces concernées, surface approximative, délais souhaités..." className={`${inputCls()} resize-y`} />
        </div>

        {status === 'success' && (
          <p role="status" className="flex items-start gap-2 text-sm font-medium text-green-800 bg-green-50 border border-green-200 rounded-md px-3.5 py-3">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Votre demande de devis a bien été envoyée. Mohamed vous recontactera par téléphone.</span>
          </p>
        )}
        {status === 'error' && (
          <p role="alert" className="flex items-start gap-2 text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-md px-3.5 py-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>
              L’envoi n’a pas pu aboutir. Réessayez, ou appelez directement le{' '}
              <a href={SITE_INFO.phoneHref} className="font-bold underline tabular-nums">{SITE_INFO.phoneDisplay}</a>.
            </span>
          </p>
        )}

        <button type="submit" disabled={status === 'sending'} className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-red-600 hover:bg-red-700 active:bg-red-800 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm sm:text-base rounded-md transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2">
          {status === 'sending' ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          <span>{status === 'sending' ? 'Envoi en cours…' : 'Envoyer le devis'}</span>
          {status !== 'sending' && <ArrowRight className="w-4 h-4" />}
        </button>

        <div className="flex items-center justify-between gap-3 pt-2 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-neutral-600 shrink-0" />
            Devis gratuit, sans engagement
          </span>
          <a href={SITE_INFO.phoneHref} className="font-bold text-red-700 hover:text-red-800 tabular-nums inline-flex items-center gap-1">
            <Phone className="w-3.5 h-3.5" />
            {SITE_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </form>
  );
}

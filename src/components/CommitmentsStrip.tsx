import { ShieldCheck, FileText, Zap } from 'lucide-react';

const ITEMS = [
  { icon: ShieldCheck, title: 'Travail soigné', detail: 'Finitions propres, chantier laissé net' },
  { icon: FileText, title: 'Devis gratuit', detail: 'Sans engagement, par téléphone ou WhatsApp' },
  { icon: Zap, title: 'Intervention rapide', detail: 'Échange direct avec Mohamed' },
];

export function CommitmentsStrip() {
  return (
    <section aria-label="Nos engagements" className="bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-9">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200">
          {ITEMS.map((item, i) => (
            <div
              key={item.title}
              className={`flex items-center justify-center md:justify-start gap-5 py-5 md:py-2 ${i === 0 ? 'md:pr-8' : i === 1 ? 'md:px-8' : 'md:pl-8 md:justify-end'}`}
            >
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-red-50 border border-red-100 shrink-0">
                <item.icon className="w-7 h-7 text-red-600" strokeWidth={1.8} />
              </span>
              <div>
                <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug">{item.title}</p>
                <p className="text-sm text-neutral-600 mt-0.5">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

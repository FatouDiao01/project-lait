import { useState } from 'react';
import { supabase, generateReference, PRODUCT_TYPES, TRANSFORMATION_TYPES } from '@/lib/supabase';
import { useFormSubmit, FormStatus, SubmitButton, inputClass } from './FormHelpers';
import { ClipboardList, Copy, CheckCircle2 } from 'lucide-react';

export default function RequestForm() {
  const [reference, setReference] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const { loading, message, handleSubmit } = useFormSubmit<Record<string, string>>(
    async (data) => {
      const ref = generateReference();
      let inserted = false;
      let lastError: Error | null = null;

      for (let attempt = 0; attempt < 3 && !inserted; attempt++) {
        const { error } = await supabase.from('transformation_requests').insert({
          reference: attempt === 0 ? ref : generateReference(),
          full_name: data.full_name,
          farm_name: data.farm_name || null,
          email: data.email,
          phone: data.phone,
          product_type: data.product_type,
          quantity_liters: Number(data.quantity_liters),
          transformation_type: data.transformation_type,
          message: data.message || null,
        });
        if (!error) {
          inserted = true;
        } else if (error.code === '23505') {
          lastError = error as Error;
        } else {
          throw error;
        }
      }
      if (!inserted) throw lastError ?? new Error('Erreur inconnue');

      setReference(ref);
    }
  );

  if (reference) {
    return (
      <div className="rounded-3xl border border-green-200 bg-green-50 p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" />
        <h3 className="mt-5 text-2xl font-bold text-green-900">
          Demande enregistrée !
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-green-800">
          Nous étudions votre demande et vous répondons sous 48 h ouvrées.
          Conservez précieusement votre numéro de suivi :
        </p>
        <div className="mx-auto mt-6 flex max-w-xs items-center justify-center gap-3 rounded-xl border border-green-300 bg-white px-5 py-4">
          <span className="font-mono text-xl font-bold tracking-widest text-stone-900">
            {reference}
          </span>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(reference);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="rounded-lg p-2 text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
            aria-label="Copier le numéro de suivi"
          >
            {copied ? (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            ) : (
              <Copy className="h-5 w-5" />
            )}
          </button>
        </div>
        <p className="mt-4 text-sm text-green-800">
          Utilisez-le dans la section « Suivre ma demande » pour connaître
          l&apos;avancement à tout moment.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-10"
    >
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
          <ClipboardList className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-lg font-semibold text-stone-900">
            Décrire ma production
          </h3>
          <p className="text-sm text-stone-500">
            Réponse sous 48 h ouvrées, sans engagement.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="full_name" className="mb-1.5 block text-sm font-medium text-stone-700">
            Votre nom *
          </label>
          <input id="full_name" name="full_name" required className={inputClass} placeholder="Marie Durand" />
        </div>
        <div>
          <label htmlFor="farm_name" className="mb-1.5 block text-sm font-medium text-stone-700">
            Nom de l&apos;exploitation
          </label>
          <input id="farm_name" name="farm_name" className={inputClass} placeholder="Ferme des Trois Chênes" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-stone-700">
            Email *
          </label>
          <input id="email" name="email" type="email" required className={inputClass} placeholder="marie@ferme.fr" />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-stone-700">
            Téléphone *
          </label>
          <input id="phone" name="phone" type="tel" required className={inputClass} placeholder="06 12 34 56 78" />
        </div>
        <div>
          <label htmlFor="product_type" className="mb-1.5 block text-sm font-medium text-stone-700">
            Type de produit à transformer *
          </label>
          <select id="product_type" name="product_type" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Choisir…
            </option>
            {PRODUCT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="quantity_liters" className="mb-1.5 block text-sm font-medium text-stone-700">
            Quantité par semaine (litres) *
          </label>
          <input
            id="quantity_liters"
            name="quantity_liters"
            type="number"
            min="1"
            step="any"
            required
            className={inputClass}
            placeholder="450"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="transformation_type" className="mb-1.5 block text-sm font-medium text-stone-700">
            Transformation souhaitée *
          </label>
          <select
            id="transformation_type"
            name="transformation_type"
            required
            defaultValue=""
            className={inputClass}
          >
            <option value="" disabled>
              Choisir…
            </option>
            {TRANSFORMATION_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-stone-700">
            Précisions
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className={inputClass}
            placeholder="Race des animaux, alimentation, recette souhaitée, débouchés de vente…"
          />
        </div>
      </div>

      <div className="mt-8 space-y-4">
        <FormStatus message={message} />
        <SubmitButton loading={loading}>Envoyer ma demande</SubmitButton>
      </div>
    </form>
  );
}

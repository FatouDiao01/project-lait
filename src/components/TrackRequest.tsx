import { useState } from 'react';
import { Search, Loader2, SearchX } from 'lucide-react';
import { supabase, STATUS_LABELS, formatDate, type TransformationRequest } from '@/lib/supabase';
import { inputClass } from './FormHelpers';

const STATUS_STYLES: Record<string, string> = {
  nouvelle: 'bg-blue-100 text-blue-800',
  en_revue: 'bg-amber-100 text-amber-800',
  acceptee: 'bg-teal-100 text-teal-800',
  en_cours: 'bg-orange-100 text-orange-800',
  terminee: 'bg-green-100 text-green-800',
  refusee: 'bg-red-100 text-red-800',
};

const TIMELINE = ['nouvelle', 'en_revue', 'acceptee', 'en_cours', 'terminee'];

export default function TrackRequest() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TransformationRequest | null>(null);
  const [searchedRef, setSearchedRef] = useState('');

  async function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const ref = query.trim();
    if (!ref) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setSearchedRef(ref);

    const { data, error: rpcError } = await supabase.rpc('track_request', {
      p_reference: ref,
    });
    setLoading(false);

    if (rpcError) {
      setError('La recherche a échoué. Vérifiez votre connexion et réessayez.');
      return;
    }
    if (!data || data.length === 0) {
      setError(
        `Aucune demande trouvée pour le numéro « ${ref} ». Vérifiez la saisie (format LT-XXXXXX).`
      );
    } else {
      setResult(data[0] as TransformationRequest);
    }
  }

  const currentStep = result ? TIMELINE.indexOf(result.status) : -1;
  const isRefused = result?.status === 'refusee';

  return (
    <section id="suivi" className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
            Suivi de demande
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Où en est ma transformation ?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-600">
            Entrez le numéro de suivi reçu lors de votre demande (format
            LT-XXXXXX).
          </p>
        </div>

        <form onSubmit={handleSearch} className="mx-auto mt-10 flex max-w-xl gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={inputClass}
            placeholder="LT-ABC123"
            aria-label="Numéro de suivi"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            Suivre
          </button>
        </form>

        {error && (
          <div className="mx-auto mt-8 flex max-w-xl items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            <SearchX className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            {error}
          </div>
        )}

        {result && (
          <div className="mt-12 rounded-3xl border border-stone-200 bg-stone-50 p-6 sm:p-10">
            <div className="flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-sm font-bold tracking-widest text-stone-500">
                  {result.reference}
                </p>
                <h3 className="mt-1 text-xl font-bold text-stone-900">
                  {result.full_name}
                  {result.farm_name ? ` — ${result.farm_name}` : ''}
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  Déposée le {formatDate(result.created_at)} ·{' '}
                  {result.quantity_liters} L/semaine · {result.product_type} →{' '}
                  {result.transformation_type}
                </p>
              </div>
              <span
                className={`inline-flex w-fit shrink-0 items-center rounded-full px-4 py-1.5 text-sm font-semibold ${
                  STATUS_STYLES[result.status] ?? 'bg-stone-100 text-stone-800'
                }`}
              >
                {STATUS_LABELS[result.status] ?? result.status}
              </span>
            </div>

            {isRefused ? (
              <p className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm leading-relaxed text-red-800">
                Votre demande n&apos;a pas pu être acceptée. Notre équipe vous
                contactera pour vous expliquer les raisons et étudier des
                alternatives (autres formats, autres volumes).
              </p>
            ) : (
              <ol className="mt-8 space-y-0">
                {TIMELINE.map((step, index) => {
                  const done = index <= currentStep;
                  const isLast = index === TIMELINE.length - 1;
                  return (
                    <li key={step} className="relative flex gap-4 pb-8 last:pb-0">
                      {!isLast && (
                        <span
                          className={`absolute left-[11px] top-6 h-full w-0.5 ${
                            index < currentStep ? 'bg-amber-500' : 'bg-stone-200'
                          }`}
                        />
                      )}
                      <span
                        className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-bold ${
                          done
                            ? 'border-amber-500 bg-amber-500 text-white'
                            : 'border-stone-300 bg-white text-stone-400'
                        }`}
                      >
                        {index + 1}
                      </span>
                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            done ? 'text-stone-900' : 'text-stone-400'
                          }`}
                        >
                          {STATUS_LABELS[step]}
                        </p>
                        {index === currentStep && (
                          <p className="mt-0.5 text-xs text-amber-700">
                            Étape actuelle
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        )}

        {searchedRef && !result && !error && !loading && (
          <p className="mt-8 text-center text-sm text-stone-500">
            Recherche effectuée pour « {searchedRef} ».
          </p>
        )}
      </div>
    </section>
  );
}

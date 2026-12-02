import { Mail, MessageSquare } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useFormSubmit, FormStatus, SubmitButton, inputClass } from './FormHelpers';

export default function ContactSection() {
  const { loading, message, handleSubmit } = useFormSubmit<Record<string, string>>(
    async (data) => {
      const { error } = await supabase.from('contact_messages').insert({
        name: data.name,
        email: data.email,
        message: data.message,
      });
      if (error) throw error;
    }
  );

  return (
    <section id="contact" className="bg-stone-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Une question ? Parlons de votre lait
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-stone-600">
              Notre équipe technique vous conseille sur le meilleur
              valorisation de votre production, du choix de la recette à la
              mise en marché.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-stone-900">Email</h3>
                  <p className="mt-1 text-sm text-stone-600">
                    contact@laiterie-valmont.fr
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <MessageSquare className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-stone-900">
                    Service collecte
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">
                    03 84 00 00 00 — du lundi au samedi, de 6h à 18h
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-5">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-stone-700">
                  Votre nom *
                </label>
                <input id="contact-name" name="name" required className={inputClass} placeholder="Marie Durand" />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-stone-700">
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  className={inputClass}
                  placeholder="marie@ferme.fr"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-stone-700">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  className={inputClass}
                  placeholder="Votre question…"
                />
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <FormStatus
                message={
                  message
                    ? {
                        type: message.type,
                        text:
                          message.type === 'success'
                            ? 'Message envoyé ! Nous vous répondons sous 48 h ouvrées.'
                            : 'L\'envoi a échoué. Vérifiez votre connexion et réessayez.',
                      }
                    : null
                }
              />
              <SubmitButton loading={loading}>Envoyer le message</SubmitButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

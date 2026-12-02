import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Landing from '@/components/Landing';
import RequestForm from '@/components/RequestForm';
import TrackRequest from '@/components/TrackRequest';
import ContactSection from '@/components/ContactSection';
import { Truck, Percent } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-stone-900 antialiased">
      <Header />
      <main>
        <Landing />

        {/* Request form */}
        <section id="demande" className="bg-stone-100 py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-12 lg:grid-cols-5 lg:gap-16">
              <div className="lg:col-span-2">
                <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
                  Formulaire
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                  Soumettre ma production
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-stone-600">
                  Décrivez votre lait et le produit que vous souhaitez obtenir.
                  Nous revenons vers vous avec une proposition de
                  transformation chiffrée sous 48 h ouvrées.
                </p>

                <ul className="mt-10 space-y-6">
                  <li className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-amber-700 shadow-sm">
                      <Truck className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-stone-900">
                        Collecte possible à la ferme
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-stone-600">
                        Notre camion frigorifique passe chez vous dès 50 litres
                        par semaine, dans un rayon de 40 km.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-amber-700 shadow-sm">
                      <Percent className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-stone-900">
                        Rendement garanti
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-stone-600">
                        Vous recevez la fiche d&apos;analyse et le rendement de
                        chaque lot : rien ne se perd, tout est tracé.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-3">
                <RequestForm />
              </div>
            </div>
          </div>
        </section>

        <TrackRequest />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

import { Milk, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-stone-950">
                <Milk className="h-6 w-6" />
              </span>
              <span className="text-lg font-bold">
                Laiterie<span className="text-amber-400">Valmont</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-400">
              Depuis 1987, nous transformons le lait des éleveurs de la région
              en fromages, yaourts et beurre artisanaux reconnus.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
                1450 route des Pâturages, 39200 Valmont
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                03 84 00 00 00
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                contact@laiterie-valmont.fr
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Horaires d&apos;accueil des livraisons
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-stone-400">
              <li className="flex justify-between border-b border-stone-800 pb-2">
                <span>Lundi – Vendredi</span>
                <span className="text-stone-200">6h00 – 12h00 · 14h00 – 18h00</span>
              </li>
              <li className="flex justify-between border-b border-stone-800 pb-2">
                <span>Samedi</span>
                <span className="text-stone-200">6h00 – 11h00</span>
              </li>
              <li className="flex justify-between">
                <span>Dimanche</span>
                <span className="text-stone-200">Fermé</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-stone-800 pt-6 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} Laiterie Valmont — Transformation laitière artisanale. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}

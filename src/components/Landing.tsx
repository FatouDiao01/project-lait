import { Milk, Droplets, Sparkles, Package, ClipboardList, FlaskConical, Factory, Truck, CheckCircle2, Handshake, Percent, ShieldCheck, Leaf } from 'lucide-react';

const SERVICES = [
  {
    icon: Milk,
    title: 'Fromagerie',
    description:
      'Comté, tomme, morbier : nos maîtres fromagers transforment votre lait cru en fromages d\'appellation, affinés dans nos caves pendant 3 à 24 mois.',
  },
  {
    icon: Droplets,
    title: 'Produits frais',
    description:
      'Yaourts fermiers, crèmes et lait pasteurisé conditionnés le jour même pour préserver toute la fraîcheur et le goût de votre production.',
  },
  {
    icon: Sparkles,
    title: 'Beurre & crème',
    description:
      'Barattage traditionnel pour un beurre AOP crémeux, disponible en mottes, plaques ou portions selon vos débouchés de vente.',
  },
  {
    icon: Package,
    title: 'Conditionnement à façon',
    description:
      'Nous conditionnons vos produits sous votre propre marque : étiquetage personnalisé, formats au choix et traçabilité complète.',
  },
];

const PROCESS_STEPS = [
  {
    icon: ClipboardList,
    title: '1. Demande en ligne',
    description:
      'Vous décrivez votre production et le produit souhaité. Vous recevez immédiatement un numéro de suivi.',
  },
  {
    icon: FlaskConical,
    title: '2. Analyse du lait',
    description:
      'À la réception, chaque cuve est analysée (matière grasse, protéines, flore) et le résultat vous est communiqué.',
  },
  {
    icon: Factory,
    title: '3. Transformation',
    description:
      'Nos ateliers transforment votre lait selon la recette choisie, en lots clairement identifiés à votre nom.',
  },
  {
    icon: Truck,
    title: '4. Livraison ou retrait',
    description:
      'Vos produits finis sont affinés, conditionnés puis livrés à vos points de vente ou retirés à la laiterie.',
  },
];

const PARTNERSHIP_POINTS = [
  {
    icon: Percent,
    title: 'Jusqu\'à 85 % de la valeur',
    description:
      'Vous touchez jusqu\'à 85 % du prix de vente des produits finis, contre 100 % du prix du lait brut en vente directe classique.',
  },
  {
    icon: Handshake,
    title: 'Sans engagement',
    description:
      'Pas de contrat de volume : vous décidez chaque semaine des quantités que vous nous apportez.',
  },
  {
    icon: ShieldCheck,
    title: 'Qualité récompensée',
    description:
      'Nos fromages fermiers ont remporté 12 médailles au Concours Général Agricole ces cinq dernières années.',
  },
  {
    icon: Leaf,
    title: 'Circuits courts',
    description:
      'Tout est transformé sur site et vendu dans un rayon de 80 km : votre production reste dans votre territoire.',
  },
];

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section id="accueil" className="relative flex min-h-[92vh] items-center overflow-hidden bg-stone-950">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 75% 20%, rgba(245, 158, 11, 0.18), transparent 60%), radial-gradient(ellipse 60% 50% at 20% 90%, rgba(120, 113, 108, 0.25), transparent 60%), linear-gradient(160deg, #1c1917 0%, #292524 55%, #1c1917 100%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-300">
            <Milk className="h-4 w-4" />
            Transformation laitière pour éleveurs depuis 1987
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Votre lait mérite de devenir un{' '}
            <span className="text-amber-400">produit d&apos;exception</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-300">
            La Laiterie Valmont transforme le lait des éleveurs en fromages,
            yaourts et beurre fermiers. Vous livrez votre production, nous
            la transformons sous votre nom, et vous la vendez plus cher.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#demande"
              className="inline-flex items-center justify-center rounded-xl bg-amber-500 px-7 py-4 text-base font-semibold text-stone-950 shadow-lg transition hover:bg-amber-400 hover:shadow-xl"
            >
              Soumettre ma production
            </a>
            <a
              href="#processus"
              className="inline-flex items-center justify-center rounded-xl border border-stone-600 px-7 py-4 text-base font-semibold text-white transition hover:border-amber-400 hover:text-amber-400"
            >
              Découvrir le processus
            </a>
          </div>

          <dl className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-stone-800 pt-8">
            {[
              ['38', 'éleveurs partenaires'],
              ['1,2 M L', 'de lait transformés par an'],
              ['12', 'médailles agricoles'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="text-2xl font-bold text-amber-400 sm:text-3xl">{value}</dt>
                <dd className="mt-1 text-xs text-stone-400 sm:text-sm">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-stone-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
              Nos savoir-faire
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Quatre ateliers au service de votre lait
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-stone-600">
              Chaque lait est différent : vache, chèvre ou brebis, nous
              adaptons nos procédés à votre production.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="group rounded-2xl border border-stone-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700 transition group-hover:bg-amber-500 group-hover:text-white">
                  <service.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-stone-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="processus" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
              Du refroidisseur au rayon
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Comment se passe une transformation
            </h2>
          </div>

          <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-2xl bg-stone-50 p-7 transition hover:bg-amber-50"
              >
                {index < PROCESS_STEPS.length - 1 && (
                  <span className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center text-amber-400 lg:flex">
                    →
                  </span>
                )}
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-stone-900 text-amber-400">
                  <step.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-stone-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <p className="text-sm leading-relaxed text-amber-900">
              <strong>Engagement qualité :</strong> chaque lot est tracé du
              refroidisseur de votre ferme jusqu&apos;au produit fini. Vous
              recevez la fiche d&apos;analyse de votre lait et le rendement
              obtenu pour chaque transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Partnership */}
      <section id="tarifs" className="bg-stone-950 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-500">
              Le partenariat
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Gagnez en valeur sur chaque litre
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-stone-400">
              Vendez votre lait au prix du produit fini, pas au prix du marché
              du lait brut.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNERSHIP_POINTS.map((point) => (
              <article
                key={point.title}
                className="rounded-2xl border border-stone-800 bg-stone-900 p-7 transition hover:border-amber-500/50"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                  <point.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">
                  {point.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="#demande"
              className="inline-flex items-center justify-center rounded-xl bg-amber-500 px-8 py-4 text-base font-semibold text-stone-950 transition hover:bg-amber-400"
            >
              Devenir éleveur partenaire
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

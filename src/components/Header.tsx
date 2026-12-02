import { useEffect, useState } from 'react';
import { Menu, X, Milk } from 'lucide-react';

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#services', label: 'Nos savoir-faire' },
  { href: '#processus', label: 'Processus' },
  { href: '#tarifs', label: 'Partenariat' },
  { href: '#suivi', label: 'Suivre ma demande' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-stone-950/95 shadow-lg backdrop-blur'
          : 'bg-gradient-to-b from-stone-950/70 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#accueil" className="flex items-center gap-2 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-stone-950">
            <Milk className="h-6 w-6" />
          </span>
          <span className="text-lg font-bold tracking-tight">
            Laiterie<span className="text-amber-400">Valmont</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-200 transition hover:text-amber-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#demande"
            className="rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-stone-950 transition hover:bg-amber-400"
          >
            Soumettre ma production
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-white lg:hidden"
          aria-label="Ouvrir le menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-stone-800 bg-stone-950 px-4 pb-6 pt-2 lg:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-medium text-stone-200 hover:bg-stone-900 hover:text-amber-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#demande"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-xl bg-amber-500 px-5 py-3 text-center text-sm font-semibold text-stone-950"
          >
            Soumettre ma production
          </a>
        </nav>
      )}
    </header>
  );
}

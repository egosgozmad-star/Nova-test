import Link from 'next/link';

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Servicios' },
  { href: '/quote', label: 'Cotizaciones' },
  { href: '/shop', label: 'Compras directas' },
  { href: '/contact', label: 'Contacto' }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="container-shell flex h-18 items-center justify-between py-4">
        <Link href="/" className="text-xl font-black tracking-tight text-brand-700">
          Nova Custom Print
        </Link>
        <nav className="hidden gap-6 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-slate-700 transition hover:text-brand-700">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/quote" className="btn-primary">
          Cotiza ahora
        </Link>
      </div>
    </header>
  );
}

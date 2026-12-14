import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';

const footerGroups = [
  {
    title: 'GET IN TOUCH',
    links: [
      { label: 'Whatsapp : +91 93520 03535', to: 'https://wa.me/919352003535' },
      { label: 'Shop : +91 93520 03535', to: 'tel:+919352003535' },
      { label: 'Support: Shoeniverseajmer@gmail.com', to: 'mailto:Shoeniverseajmer@gmail.com' },
      { label: 'Location', to: 'https://share.google/OOVcmFGjCleX7fN9A' },
      { label: 'Instagram', to: 'https://www.instagram.com/theuniverseof.shoes?igsh=MW9mczIxMXZ5NjFpNQ%3D%3D' }
    ]
  },
  {
    title: 'ABOUT US',
    links: [
      { label: 'About Us', to: '/' },
      { label: 'Craftsmanship', to: '/shop' },
      { label: 'The Vault', to: '/shop?bestseller=true' },
      { label: 'The Garage', to: '/shop?sale=true' }
    ]
  },
  {
    title: 'QUICK LINKS',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Store Locator', to: 'https://share.google/OOVcmFGjCleX7fN9A' },
      { label: 'Return and Exchange', to: '/orders' },
      { label: 'FAQ', to: '/shop' }
    ]
  }
];

export function UserFooter() {
  return (
    <footer className="cosmic-shell mt-0 pb-20 text-white lg:pb-0">
      <div className="container-shell relative z-10 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_2.1fr]">
          <div>
            <Link to="/" className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 p-2 shadow-soft ring-1 ring-white/10">
                <img src="/logo.png" alt="Shoeniverse" className="h-12 w-12 rounded-full object-contain" />
              </span>
              <span className="cosmic-glow-text text-4xl font-black tracking-[0.08em]">Shoeniverse</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm font-bold leading-7 text-white/60">
              A Unit of JANVI MOTWANI Your Ultimate Business Shoeniverse Shoe store in Ajmer, Rajasthan
            </p>
            <div className="mt-6 grid gap-3 text-sm font-bold text-white/62">
              <a href="https://share.google/OOVcmFGjCleX7fN9A" target="_blank" rel="noreferrer" className="inline-flex max-w-sm items-start gap-2 leading-6 transition hover:text-white">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-cyan-200" />
                <span>
                  P.NO.K-10 NEW 14 OLD, SHOP NO. C, A.M.C. NO. 01/884 NEW 01/306-A OLD, Gaurav Path, christian ganj, christian ganj, Ajmer, Ajmer, Rajasthan, 305004
                </span>
              </a>
              <a href="tel:+919352003535" className="inline-flex items-center gap-2 transition hover:text-white">
                <MessageCircle className="h-4 w-4 text-cyan-200" /> +91 93520 03535
              </a>
              <a href="mailto:Shoeniverseajmer@gmail.com" className="inline-flex items-center gap-2 transition hover:text-white">
                <Mail className="h-4 w-4 text-cyan-200" /> Shoeniverseajmer@gmail.com
              </a>
              <a
                href="https://www.instagram.com/theuniverseof.shoes?igsh=MW9mczIxMXZ5NjFpNQ%3D%3D"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                <Instagram className="h-4 w-4 text-cyan-200" /> Instagram
              </a>
              <a href="https://wa.me/919352003535" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-white">
                <MessageCircle className="h-4 w-4 text-cyan-200" /> Track your order on WhatsApp
              </a>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-black uppercase tracking-[0.18em] text-white/45">{group.title}</h3>
                <div className="mt-4 grid gap-3 text-sm font-bold text-white/65">
                  {group.links.map((link) =>
                    link.to.startsWith('http') ? (
                      <a
                        key={`${group.title}-${link.label}`}
                        href={link.to}
                        target="_blank"
                        rel="noreferrer"
                        className="transition hover:text-white"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link key={`${group.title}-${link.label}`} to={link.to} className="transition hover:text-white">
                        {link.label}
                      </Link>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs font-bold text-white/45">
          <span>© {new Date().getFullYear()} Shoeniverse, A Unit of JANVI MOTWANI. All Rights Reserved.</span>
          <a
            href="https://www.instagram.com/theuniverseof.shoes?igsh=MW9mczIxMXZ5NjFpNQ%3D%3D"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-white"
          >
            <Instagram className="h-4 w-4" /> Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}

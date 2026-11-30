import { useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import logoAuto from '@/assets/logo-auto.png';

const links = [
  { href: '#sluzby', label: 'Služby' },
  { href: '#o-nas', label: 'O nás' },
  { href: '#pneuservis', label: 'Pneuservis' },
  { href: '#kontakt', label: 'Kontakt' },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <a href="#main" className="skip-link">
        Přejít k obsahu
      </a>
      <div className="container-custom header-row">
        <a href="#" className="brand" aria-label="AUTO LAUKÓ – úvod">
          <img src={logoAuto} alt="" width="80" height="42" />
          <span>
            <span className="brand-accent">AUTO</span> LAUKÓ
          </span>
        </a>
        <div className="header-actions">
          <a
            href="tel:+420777801118"
            className="header-phone"
            aria-label="Zavolat na +420 777 801 118"
          >
            <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
            <span>777 801 118</span>
          </a>
          <button
            ref={menuButton}
            type="button"
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            aria-label={menuOpen ? 'Zavřít navigaci' : 'Otevřít navigaci'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <X size={22} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
        <nav
          id="site-navigation"
          className="site-nav"
          aria-label="Hlavní navigace"
          data-open={menuOpen}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;

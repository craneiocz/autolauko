import { ArrowUpRight } from 'lucide-react';
import logoAuto from '@/assets/logo-auto.png';

const Footer = () => (
  <footer className="site-footer">
    <div className="container-custom">
      <div className="footer-grid">
        <div>
          <a href="#" className="brand">
            <img src={logoAuto} alt="" width="80" height="42" />
            <span>
              <span className="brand-accent">AUTO</span> LAUKÓ
            </span>
          </a>
          <p>
            Autoservis v Brně-Černovicích.
            <br />
            Návštěva po telefonické domluvě.
          </p>
        </div>
        <nav aria-label="Navigace v patičce">
          <a href="#sluzby">Služby</a>
          <a href="#o-nas">O nás</a>
          <a href="#pneuservis">Pneuservis</a>
          <a href="#kontakt">Kontakt</a>
        </nav>
        <div className="footer-contact">
          <a href="tel:+420777801118">
            +420 777 801 118
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href="mailto:servis@autolauko.cz">servis@autolauko.cz</a>
          <p>
            Mírová 795/40
            <br />
            Brno-Černovice
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} AUTO LAUKÓ</p>
        <p>Servis a opravy vozidel</p>
      </div>
    </div>
  </footer>
);

export default Footer;

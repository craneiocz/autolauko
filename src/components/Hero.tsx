import {
  ArrowUpRight,
  Car,
  CircleDot,
  ClipboardCheck,
  Gauge,
  MapPin,
  Phone,
  Snowflake,
  Truck,
  Wrench,
} from 'lucide-react';
import heroImage from '@/assets/hero-garage-modern.jpg';

const services = [
  { icon: Wrench, text: 'Servis a opravy vozidel' },
  { icon: ClipboardCheck, text: 'Příprava na STK' },
  { icon: Gauge, text: 'Diagnostika' },
  { icon: CircleDot, text: 'Pneuservis' },
  { icon: Snowflake, text: 'Klimatizace' },
  { icon: Truck, text: 'Tažná zařízení' },
];

const Hero = () => (
  <section className="hero-section">
    <div className="container-custom">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-wordmark">
            <span>AUTO</span> LAUKÓ
          </p>
          <h1>Autoservis v Brně-Černovicích</h1>
          <p className="hero-description">
            Servis, opravy a péče o váš vůz. Zavolejte, popište, co potřebujete,
            a domluvíme termín návštěvy.
          </p>
          <div className="hero-actions">
            <a href="tel:+420777801118" className="action-primary">
              <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
              Zavolat a domluvit termín
            </a>
            <a href="#kontakt" className="action-text">
              Kde nás najdete
              <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div id="sluzby" className="hero-services">
          <h2>S čím vám pomůžeme</h2>
          <ul>
            {services.map(({ icon: Icon, text }) => (
              <li key={text}>
                <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <figure className="hero-visual">
          <img
            src={heroImage}
            alt="Vůz s otevřenou kapotou v autoservisní dílně"
            width="600"
            height="600"
            fetchPriority="high"
          />
          <figcaption>
            <Car size={20} strokeWidth={1.5} aria-hidden="true" />
            <span>Od běžné údržby po opravy vozidel</span>
          </figcaption>
        </figure>
      </div>
      <div className="workshop-strip">
        <div>
          <MapPin size={20} strokeWidth={1.5} aria-hidden="true" />
          <p>
            Mírová 795/40<span>Brno-Černovice</span>
          </p>
        </div>
        <div>
          <Phone size={20} strokeWidth={1.5} aria-hidden="true" />
          <p>
            <a href="tel:+420777801118">+420 777 801 118</a>
            <span>Návštěva po telefonické domluvě</span>
          </p>
        </div>
        <a href="#kontakt" className="action-text">
          Kontakt a příjezd
          <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export default Hero;

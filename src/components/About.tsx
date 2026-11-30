import { ClipboardCheck, MapPin, Phone } from 'lucide-react';

const About = () => (
  <section id="o-nas" className="section-padding about-section">
    <div className="container-custom">
      <div className="about-intro">
        <div>
          <p className="eyebrow">O nás</p>
          <h2>
            Váš autoservis <br />v Černovicích
          </h2>
        </div>
        <div className="about-copy">
          <p className="section-lead">
            V AUTO LAUKÓ se věnujeme servisu a opravám vozidel, diagnostice i
            přípravě na technickou kontrolu.
          </p>
          <p>
            Potřebujete vyřešit závadu, běžnou údržbu nebo přezutí? Ozvěte se.
            Probereme, s čím potřebujete pomoci, a domluvíme další postup.
          </p>
        </div>
      </div>
      <div className="about-facts">
        <div>
          <Phone size={24} strokeWidth={1.5} aria-hidden="true" />
          <div>
            <h3>Osobní domluva</h3>
            <p>Začneme tím, co váš vůz potřebuje.</p>
          </div>
        </div>
        <div>
          <ClipboardCheck size={24} strokeWidth={1.5} aria-hidden="true" />
          <div>
            <h3>Po objednání</h3>
            <p>Termín návštěvy si domluvíme předem.</p>
          </div>
        </div>
        <div>
          <MapPin size={24} strokeWidth={1.5} aria-hidden="true" />
          <div>
            <h3>Dílna v Brně</h3>
            <p>Najdete nás na Mírové 795/40.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;

import { ArrowUpRight, CircleDot, Gauge, Package, Wrench } from 'lucide-react';

const services = [
  {
    icon: CircleDot,
    title: 'Přezutí pneumatik',
    description: 'Výměna letních a zimních pneumatik včetně vyvážení kol.',
  },
  {
    icon: Wrench,
    title: 'Opravy pneumatik',
    description: 'Kontrola poškození a domluva možností opravy defektu.',
  },
  {
    icon: Gauge,
    title: 'Geometrie kol',
    description: 'Kontrola a nastavení geometrie kol.',
  },
  {
    icon: Package,
    title: 'Skladování pneumatik',
    description: 'Na možnosti uskladnění pneumatik se informujte telefonicky.',
  },
];

const TireService = () => (
  <section id="pneuservis" className="section-padding tire-section">
    <div className="container-custom">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Péče o kola</p>
          <h2>Pneuservis</h2>
        </div>
        <p>Přezutí na další sezónu i pomoc při defektu.</p>
      </div>
      <div className="tire-grid">
        {services.map(({ icon: Icon, title, description }) => (
          <article key={title} className="tire-item">
            <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <div className="section-callout">
        <p>
          Potřebujete přezout?<span>Domluvte si termín po telefonu.</span>
        </p>
        <a href="tel:+420777801118" className="action-text">
          +420 777 801 118
          <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export default TireService;

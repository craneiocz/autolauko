import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

const directions =
  'https://www.google.com/maps/dir/?api=1&destination=M%C3%ADrov%C3%A1+795%2F40%2C+Brno-%C4%8Cernovice';

const Contact = () => (
  <section
    id="kontakt"
    className="section-padding border-t border-border bg-card"
  >
    <div className="container-custom">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <p className="section-label">Kontakt</p>
          <h2 className="section-title mt-4">Domluvme si termín</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            Zavolejte a popište, co váš vůz potřebuje. Návštěvu si prosím
            domluvte předem, pracujeme podle objednávek.
          </p>
          <a
            className="mt-8 inline-flex min-h-12 items-center gap-3 text-2xl font-medium text-primary sm:text-3xl"
            href="tel:+420777801118"
          >
            <Phone
              className="h-5 w-5 shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            +420 777 801 118
          </a>
          <a
            className="mt-4 flex min-h-11 w-fit items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
            href="mailto:servis@autolauko.cz"
          >
            <Mail
              className="h-5 w-5 shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            servis@autolauko.cz
          </a>
          <div className="mt-8 border-t border-border pt-6">
            <h3 className="font-medium">Termín po telefonické domluvě</h3>
            <p className="mt-2 text-muted-foreground">
              Nemáme pevnou otevírací dobu. Dostupnost ověřte telefonicky.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-background p-6 sm:p-8">
          <MapPin
            className="h-6 w-6 text-muted-foreground"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <h3 className="mt-6 text-2xl font-medium">
            Najdete nás v Černovicích
          </h3>
          <address className="mt-4 text-lg not-italic leading-relaxed text-muted-foreground">
            AUTO LAUKÓ
            <br />
            Mírová 795/40
            <br />
            618 00 Brno-Černovice
          </address>
          <div className="my-8 h-px bg-border" />
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Otevřete trasu na adresu dílny. Před cestou si telefonicky potvrďte
            termín návštěvy.
          </p>
          <a
            className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-lg bg-primary px-5 font-medium text-primary-foreground transition-colors hover:bg-accent"
            href={directions}
            target="_blank"
            rel="noopener noreferrer"
          >
            Naplánovat cestu
            <ArrowUpRight
              className="h-5 w-5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;

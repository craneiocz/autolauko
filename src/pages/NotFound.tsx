import { useEffect } from 'react';

const NotFound = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Stránka nenalezena | AUTO LAUKÓ';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);

    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-xl py-16">
        <p className="eyebrow">AUTO LAUKÓ · Chyba 404</p>
        <h1 className="mb-6 text-4xl font-medium">
          Tuhle stránku jsme nenašli
        </h1>
        <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
          Adresa může být neúplná nebo už neplatí. Vraťte se na úvodní stránku,
          případně nám zavolejte a domluvte si návštěvu.
        </p>
        <a href="/" className="action-primary">
          Přejít na úvod
        </a>
        <a
          href="tel:+420777801118"
          className="mt-4 flex min-h-11 w-fit items-center text-primary"
        >
          +420 777 801 118
        </a>
      </div>
    </main>
  );
};

export default NotFound;

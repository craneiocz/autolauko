const faqs = [
  {
    question: 'Jak si domluvím termín?',
    answer:
      'Zavolejte na +420 777 801 118. Probereme, s čím potřebujete pomoci, a domluvíme termín návštěvy.',
  },
  {
    question: 'Můžu přijet bez objednání?',
    answer:
      'Pracujeme podle objednávek. Před návštěvou nám prosím zavolejte a ověřte dostupnost.',
  },
  {
    question: 'Jak dlouho bude oprava trvat?',
    answer:
      'Délka opravy závisí na konkrétní závadě a rozsahu práce. Další postup a odhad doby opravy probereme při domluvě.',
  },
];

const FAQ = () => (
  <section className="section-padding faq-section">
    <div className="container-custom editorial-grid">
      <div>
        <p className="eyebrow">Před návštěvou</p>
        <h2>Často kladené otázky</h2>
      </div>
      <div className="faq-list">
        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary>
              {faq.question}
              <span className="faq-indicator" aria-hidden="true" />
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQ;

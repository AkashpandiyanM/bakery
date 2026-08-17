const FAQ = () => (
  <section className="space-y-10 rounded-[2rem] bg-white p-8 shadow-soft dark:bg-[#1f1a16]">
    <div>
      <h1 className="text-4xl font-semibold text-bakery dark:text-cream">Frequently Asked Questions</h1>
      <p className="mt-3 text-sm text-bakery/70 dark:text-slate-300">Find quick answers about ordering, delivery and custom cakes.</p>
    </div>
    <div className="space-y-4">
      {[
        { question: 'Do you offer same-day delivery?', answer: 'Yes, same-day delivery is available in select zones for orders placed before noon.' },
        { question: 'Can I customize cake flavors and design?', answer: 'Absolutely, our team customizes flavors, themes and decorations for every order.' },
        { question: 'Are there eggless options?', answer: 'We offer a full range of eggless cakes, cookies and pastries on request.' },
      ].map((item) => (
        <div key={item.question} className="rounded-[1.8rem] bg-cream p-6 shadow-soft dark:bg-[#2b2018]">
          <h2 className="text-lg font-semibold text-bakery dark:text-cream">{item.question}</h2>
          <p className="mt-2 text-sm text-bakery/75 dark:text-slate-300">{item.answer}</p>
        </div>
      ))}
    </div>
  </section>
);

export default FAQ;

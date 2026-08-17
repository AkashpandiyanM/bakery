const Contact = () => (
  <section className="space-y-10 rounded-[2rem] bg-white p-8 shadow-soft dark:bg-[#1f1a16]">
    <div>
      <h1 className="text-4xl font-semibold text-bakery dark:text-cream">Contact Us</h1>
      <p className="mt-3 text-sm text-bakery/70 dark:text-slate-300">Reach out for custom orders, event planning or bakery support.</p>
    </div>
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[1.8rem] bg-cream p-8 shadow-soft dark:bg-[#2b2018]">
        <h2 className="text-xl font-semibold text-bakery dark:text-cream">Send a message</h2>
        <form className="mt-6 space-y-4">
          <input type="text" placeholder="Your name" className="w-full rounded-3xl border border-bakery/10 bg-white px-5 py-3 text-sm outline-none dark:border-slate-700 dark:bg-[#171412] dark:text-cream" />
          <input type="email" placeholder="Your email" className="w-full rounded-3xl border border-bakery/10 bg-white px-5 py-3 text-sm outline-none dark:border-slate-700 dark:bg-[#171412] dark:text-cream" />
          <textarea placeholder="Tell us about your order" rows="5" className="w-full rounded-3xl border border-bakery/10 bg-white px-5 py-3 text-sm outline-none dark:border-slate-700 dark:bg-[#171412] dark:text-cream" />
          <button type="submit" className="rounded-full bg-bakery px-6 py-3 text-sm font-semibold text-cream transition hover:bg-[#30221b]">Send Message</button>
        </form>
      </div>
      <div className="rounded-[1.8rem] bg-white p-8 shadow-soft dark:bg-[#1d1915]">
        <div className="space-y-4 text-sm text-bakery/75 dark:text-slate-300">
          <div>
            <h2 className="font-semibold text-bakery dark:text-cream">Visit Bakery</h2>
            <p>123 Sweet Street, Dessert City</p>
          </div>
          <div>
            <h2 className="font-semibold text-bakery dark:text-cream">Call Us</h2>
            <p>+1 234 567 890</p>
          </div>
          <div>
            <h2 className="font-semibold text-bakery dark:text-cream">Email</h2>
            <p>hello@sweetovenbakery.com</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;

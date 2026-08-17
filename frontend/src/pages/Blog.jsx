const Blog = () => (
  <section className="space-y-10 rounded-[2rem] bg-white p-8 shadow-soft dark:bg-[#1f1a16]">
    <div>
      <h1 className="text-4xl font-semibold text-bakery dark:text-cream">Sweet Oven Blog</h1>
      <p className="mt-3 text-sm text-bakery/70 dark:text-slate-300">Read stories, recipes and dessert inspiration from our bakery team.</p>
    </div>
    <div className="grid gap-6 lg:grid-cols-3">
      {[
        { title: 'Top 7 Wedding Cake Trends', description: 'Elegant designs and flavor combinations for modern celebrations.' },
        { title: 'How to Pick a Birthday Cake', description: 'A guide to choosing the perfect style and flavors.' },
        { title: 'Baking with Natural Ingredients', description: 'Tips for fruity, rich and wholesome dessert creations.' },
      ].map((post) => (
        <article key={post.title} className="rounded-[1.8rem] bg-cream p-7 shadow-soft dark:bg-[#2b2018]">
          <h2 className="text-2xl font-semibold text-bakery dark:text-cream">{post.title}</h2>
          <p className="mt-4 text-sm text-bakery/75 dark:text-slate-300">{post.description}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Blog;

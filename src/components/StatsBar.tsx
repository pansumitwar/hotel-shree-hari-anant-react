const stats = [
  { value: "500m", label: "To Badrinath Temple" },
  { value: "24/7", label: "Hot Water & Support" },
  { value: "100%", label: "Pure Vegetarian Kitchen" },
  { value: "4.8★", label: "Guest Satisfaction" },
];

export function StatsBar() {
  return (
    <section className="bg-midnight-light border-y border-saffron/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-3xl md:text-4xl text-saffron-light font-semibold">
                {s.value}
              </p>
              <p className="text-xs tracking-[0.15em] uppercase text-cream/60 mt-2">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  const partners = [
    "Google",
    "Microsoft",
    "Amazon",
    "Netflix",
    "Spotify",
  ];

  return (
    <section className="py-24">
      <div className="border rounded-xl p-6 hover:bg-slate-50 hover:shadow-md transition-all duration-300">

        <h2 className="text-4xl font-bold text-center mb-12">
          Our Partners
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">

          {partners.map((partner) => (
            <div
              key={partner}
              className="border rounded-xl p-6 shadow-sm hover:shadow-lg transition"
            >
              {partner}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Partners;
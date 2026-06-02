function Stats() {
  return (
    <section className="py-24 text-center">
      <h2 className="text-4xl font-bold">
        Our business strategy has helped many businesses across the globe
      </h2>

      <p className="text-gray-500 max-w-2xl mx-auto mt-4">
  Lorem ipsum dolor sit amet consectetur.
  Elementum nisl dui tortor sed.
  Suspendisse lobortis vitae quis vehicula pellentesque sit id.
</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-10">
        <div>
          <h3 className="text-3xl font-bold">12K+</h3>
          <p>Clients</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold">55%</h3>
          <p>Growth</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold">5K+</h3>
          <p>Projects</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold">80%</h3>
          <p>Ratings</p>
        </div>
      </div>

      <img
        src="https://picsum.photos/1000/500"
        alt=""
        className="mt-12 rounded-xl mx-auto"
      />
    </section>
  );
}

export default Stats;
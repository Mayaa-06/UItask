function Blog() {
  const blogs = [1, 2, 3];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Latest Blog
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {blogs.map((blog) => (
            <div
              key={blog}
              className="rounded-xl hover:scale-105 transition-all duration-500"
            >
              <img
                src={`https://picsum.photos/400/250?random=${blog}`}
                alt=""
                className="w-full"
              />

              <div className="p-5">
                <h3 className="font-semibold text-xl">
                  Humans are much more smarter than AI
                </h3>

                <p className="text-gray-500 mt-3">
                  Lorem ipsum dolor sit amet consectetur.
                </p>

                <button className="bg-white rounded-xl overflow-hidden shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
                  Learn More →
                </button>
              </div>
            </div>
          ))}

        </div>

       <div className="max-w-6xl mx-auto px-6">

          <button  className="hidden md:block bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition">
            Button
          </button>
        </div>

      </div>
    </section>
  );
}

export default Blog;
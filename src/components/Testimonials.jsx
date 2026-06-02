function Testimonials() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Our Happy Clients
        </h2>

        <p className="text-center text-gray-500 mt-4 max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Doloremque, aspernatur.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-12">

          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300">
            
            <div className="p-6">
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam officiis blanditiis deleniti doloremque
                necessitatibus asperiores.
              </p>
            </div>

            <div className="bg-slate-100 px-6 py-4">
              <h4 className="font-semibold">
                Jacqueline Wright
              </h4>

              <p className="text-sm text-gray-500">
                Customer
              </p>
            </div>

          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300">
            
            <div className="p-6">
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam officiis blanditiis deleniti doloremque
                necessitatibus asperiores.
              </p>
            </div>

            <div className="bg-slate-100 px-6 py-4">
              <h4 className="font-semibold">
                Michael Johnson
              </h4>

              <p className="text-sm text-gray-500">
                Customer
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;
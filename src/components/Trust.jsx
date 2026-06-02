function Trust() {
  return (
    <section className="py-20 px-6 md:px-16">

     <h2 className="text-4xl font-bold text-center">
  Why Our Clients Trust Us
</h2>
<p className="text-center text-gray-500 mt-4 max-w-2xl mx-auto">
  Lorem ipsum dolor sit amet consectetur adipisicing elit.
  Eveniet, necessitatibus.
</p>


      <div className="grid md:grid-cols-2 gap-10">

        {/* Left Images */}
        <div className="flex gap-4">

  <div className="flex flex-col gap-4">
    <img
      src="https://picsum.photos/250/180?1"
      alt=""
      className="rounded-xl hover:scale-105 transition-all duration-500"
    />

    <img
      src="https://picsum.photos/250/140?2"
      alt=""
      className="rounded-xl hover:scale-105 transition-all duration-500"
    />
  </div>

  <div className="mt-10">
    <img
      src="https://picsum.photos/180/220?3"
      alt=""
      className="rounded-xl hover:scale-105 transition-all duration-500"
    />
  </div>

</div>
        {/* Right Content */}
        <div>
         
          <ul className="space-y-4">
            <li>✅ Professional Team</li>
            <li>✅ High Quality Services</li>
            <li>✅ Trusted By Thousands</li>
            <li>✅ 24/7 Support</li>
          </ul>

          <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg">
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
}

export default Trust;
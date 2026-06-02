import { useState } from "react";

function FAQ() {
  const [open, setOpen] = useState(null);

  const faqs = [
    {
      question: "How does your service work?",
      answer:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
    {
      question: "How much does it cost?",
      answer:
        "Pricing depends on your requirements and project scope.",
    },
    {
      question: "Do you provide support?",
      answer:
        "Yes, we provide full support and maintenance.",
    },
    {
      question: "Can I cancel anytime?",
      answer:
        "Yes, you can cancel your subscription anytime.",
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Frequently Asked Questions
        </h2>

        <p className="text-center text-gray-500 mt-4 mb-12">
          Everything you need to know.
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Image */}
          <div>
            <img
              src="https://picsum.photos/500/400"
              alt="faq"
              className="rounded-xl hover:scale-105 transition-all duration-500"
            />
          </div>

          {/* Right Questions */}
          <div>

            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border rounded-lg mb-4"
              >
                <button
                  className="w-full flex justify-between p-4 font-medium"
                  onClick={() =>
                    setOpen(open === index ? null : index)
                  }
                >
                  {faq.question}
                  <span>
                    {open === index ? "-" : "+"}
                  </span>
                </button>

                {open === index && (
                  <p className="px-4 pb-4 text-gray-600">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default FAQ;
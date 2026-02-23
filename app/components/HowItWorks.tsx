export default function HowItWorks() {
  const steps = [
    { title: "Select a car", desc: "Choose from our available cars." },
    { title: "Fill up form", desc: "Enter booking details." },
    { title: "Payment", desc: "Complete your secure payment." },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">How it works?</h2>
        <p className="text-gray-500 mb-12">Easy steps to get you started</p>

        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step, i) => (
            <div key={i} className="bg-white p-8 rounded-xl shadow">
              <div className="text-blue-600 text-3xl font-bold mb-4">
                0{i + 1}
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
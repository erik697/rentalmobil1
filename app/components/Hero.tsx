export default function Hero() {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center"
      style={{ backgroundImage: "url('/images/hero_1_a.jpg')" }}
    >
      <div className="max-w-7xl mx-auto px-6 text-white">
        <h1 className="text-5xl font-bold mb-8">
          Rent a car <span className="font-light">is within your fingertips.</span>
        </h1>

        <form className="grid md:grid-cols-4 gap-4 bg-white p-6 rounded-lg shadow-lg text-gray-700">
          <select className="border p-3 rounded-md">
            <option>Select Type</option>
            <option>Ferrari</option>
            <option>Toyota</option>
            <option>Ford</option>
            <option>Lamborghini</option>
          </select>

          <input type="date" className="border p-3 rounded-md" />
          <input type="date" className="border p-3 rounded-md" />

          <button className="bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
            Search Now
          </button>
        </form>
      </div>
    </section>
  );
}
import Image from "next/image";

const cars = [
  { name: "Mitsubishi Pajero", img: "/images/car_6.jpg" },
  { name: "Nissan Moco", img: "/images/car_5.jpg" },
  { name: "Honda Fitta", img: "/images/car_4.jpg" },
  { name: "Skoda Laura", img: "/images/car_3.jpg" },
  { name: "Mazda LaPuta", img: "/images/car_2.jpg" },
  { name: "Buick LaCrosse", img: "/images/car_1.jpg" },
];

export default function CarListing() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12">Car Listings</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {cars.map((car, i) => (
            <div key={i} className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition">
              <Image
                src={car.img}
                alt={car.name}
                width={500}
                height={300}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{car.name}</h3>
                <p className="text-blue-600 font-bold mb-4">$100/day</p>
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                  Rent Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
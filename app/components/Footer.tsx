export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        <div>
          <h3 className="font-bold mb-4">About Us</h3>
          <p className="text-gray-400">
            Bali Car Rent provides premium rental cars with best prices.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li>About</li>
            <li>Contact</li>
            <li>Privacy</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">Support</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Help Center</li>
            <li>Terms</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">Company</h3>
          <p className="text-gray-400">© {new Date().getFullYear()} Bali Car Rent</p>
        </div>
      </div>
    </footer>
  );
}
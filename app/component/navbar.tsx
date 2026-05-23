import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        
        {/* Logo */}
        <h1 className="text-xl font-bold">MyApp</h1>

        {/* Links */}
        <ul className="flex gap-6">
          <li>
            <Link href="/" className="hover:text-yellow-400 transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-yellow-400 transition">
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-yellow-400 transition">
              Contact
            </Link>
          </li>
          <li>
            <Link href="/services" className="hover:text-yellow-400 transition">
              Services
            </Link>
          </li>
        </ul>

      </div>
    </nav>
  );
}
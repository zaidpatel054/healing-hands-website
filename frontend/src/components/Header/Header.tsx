import { Link } from "react-router-dom";
import { useState } from "react";
import logo from "../../assets/hh-logo.png";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <img src={logo} alt="Healing Hands Hospital" className="h-10" />
                    <span className="text-lg font-semibold text-blue-700 hidden sm:block">
            Healing Hands Hospital
          </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
                    <Link to="/" className="hover:text-blue-600">Home</Link>
                    <Link to="/doctors" className="hover:text-blue-600">Doctors</Link>
                    <Link to="/services" className="hover:text-blue-600">Services</Link>
                    <Link to="/contact" className="hover:text-blue-600">Contact</Link>
                </nav>

                {/* Desktop CTA */}
                <Link
                    to="/appointments"
                    className="hidden md:inline-flex rounded-full bg-green-600 px-5 py-2 text-white font-semibold hover:bg-green-700 transition"
                >
                    Book Appointment
                </Link>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-gray-700 focus:outline-none"
                    aria-label="Toggle menu"
                >
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                    >
                        {menuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-white border-t">
                    <nav className="flex flex-col px-6 py-4 space-y-4 text-gray-700 font-medium">
                        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                        <Link to="/doctors" onClick={() => setMenuOpen(false)}>Doctors</Link>
                        <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
                        <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>

                        <Link
                            to="/appointments"
                            onClick={() => setMenuOpen(false)}
                            className="mt-2 inline-flex justify-center rounded-full bg-green-600 px-5 py-2 text-white font-semibold"
                        >
                            Book Appointment
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}

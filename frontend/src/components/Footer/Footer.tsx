export default function Footer() {
    return (
        <footer className="bg-blue-50 text-gray-700">
            <div className="max-w-6xl mx-auto p-6 space-y-20">

                {/* Main Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 justify-items-center gap-8">

                    <div className="text-left">
                        <h3 className="text-blue-700 font-medium mb-3">
                            Address
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li>Punekar Towers, new Naubagh Road</li>
                            <li>Behind Central Bus Stand</li>
                            <li>Vijayapura, Karnataka (586-101)</li>
                        </ul>
                    </div>
                    <div className="text-left">
                        <h3 className="text-blue-700 font-medium mb-3">
                            Contact Info
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li>Email: healinghandshospital20@gmail.com</li>
                            <li>Contact: 08352-352583</li>
                        </ul>
                    </div>

                </div>

                {/* Bottom */}
                <div className="mt-10 pt-5 border-t border-blue-100 text-center text-sm text-gray-500">
                    © {new Date().getFullYear()} Healing Hands Hospital. All rights reserved.
                </div>

            </div>
        </footer>
    );
}
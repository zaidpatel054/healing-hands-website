import { HeartPulse, Stethoscope, ShieldCheck, PhoneCall } from "lucide-react";
import hospital from '../assets/hh-hospital-image.png';

export default function Home() {
    return (
        <div className="space-y-20">

            {/* Hero Section */}
            <section className="bg-gradient-to-r from-[#0D6EFD] to-[#198754] text-white py-20 px-6 rounded-xl">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                            Compassionate Care.
                            <br />
                            Trusted Medical Excellence.
                        </h1>

                        <p className="text-lg opacity-90">
                            Delivering high-quality healthcare with experienced doctors,
                            modern facilities, and patient-first values.
                        </p>

                        <div className="flex gap-4">
                            <a
                                href="/contact"
                                className="bg-white text-[#0D6EFD] px-6 py-3 rounded-lg font-semibold shadow"
                            >
                                Contact Us
                            </a>

                            <a
                                href="#services"
                                className="border border-white px-6 py-3 rounded-lg font-semibold"
                            >
                                Our Services
                            </a>
                        </div>
                    </div>

                    <div className="hidden md:block">
                        <img
                            src={hospital}
                            alt="Hospital"
                            className="rounded-xl shadow-lg"
                        />
                    </div>

                </div>
            </section>

            {/* Why Choose Us */}
            <section className="max-w-6xl mx-auto px-6">
                <h2 className="text-3xl font-bold text-center text-[#0D6EFD] mb-12">
                    Why Choose Our Hospital
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<Stethoscope size={32} />}
                        title="Expert Medical Team"
                        desc="Highly qualified doctors and healthcare professionals across specialties."
                    />
                    <FeatureCard
                        icon={<ShieldCheck size={32} />}
                        title="Patient Safety First"
                        desc="Strict safety standards and infection control protocols."
                    />
                    <FeatureCard
                        icon={<HeartPulse size={32} />}
                        title="Advanced Facilities"
                        desc="Modern equipment and infrastructure for accurate diagnosis and treatment."
                    />
                </div>
            </section>

            {/* Services */}
            <section id="services" className="bg-gray-50 py-16">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center text-[#198754] mb-12">
                        Our Medical Services
                    </h2>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {[
                            "General Medicine",
                            "Emergency Care",
                            "Cardiology",
                            "Orthopedics",
                            "Pediatrics",
                            "Diagnostics & Lab"
                        ].map((service) => (
                            <div
                                key={service}
                                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
                            >
                                <h3 className="font-semibold text-lg text-[#198754]">
                                    {service}
                                </h3>
                                <p className="text-sm mt-2 ">
                                    Comprehensive care delivered with expertise and compassion.
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="max-w-6xl mx-auto px-6">
                <div className="bg-[#0D6EFD] text-white rounded-xl p-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div>
                        <h3 className="text-2xl font-bold">
                            Need Medical Assistance?
                        </h3>
                        <p className="opacity-90 mt-2">
                            Reach out to us for enquiries, support, or general information.
                        </p>
                    </div>

                    <a
                        href="/contact"
                        className="bg-white text-[#0D6EFD] px-6 py-3 rounded-lg font-semibold flex items-center gap-2"
                    >
                        <PhoneCall size={18} />
                        Contact Hospital
                    </a>
                </div>
            </section>

        </div>
    );
}

function FeatureCard({
                         icon,
                         title,
                         desc,
                     }: {
    icon: React.ReactNode;
    title: string;
    desc: string;
}) {
    return (
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
            <div className="text-[#0D6EFD] mb-4 flex justify-center">
                {icon}
            </div>
            <h3 className="font-semibold text-lg">
                {title}
            </h3>
            <p className="text-sm text-gray-600 mt-2">
                {desc}
            </p>
        </div>
    );
}
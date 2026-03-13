import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services — TestCorp",
  description:
    "Explore TestCorp's consulting, development, and support services built to accelerate your business.",
};

const services = [
  {
    title: "Consulting",
    icon: "💡",
    description:
      "Our consulting engagements start with understanding your business inside and out. We assess your current technology landscape, identify gaps and opportunities, and build a clear roadmap to get you where you need to be.",
    features: [
      "Technology audits and assessments",
      "Digital transformation strategy",
      "Architecture and infrastructure planning",
      "Vendor evaluation and selection",
    ],
  },
  {
    title: "Development",
    icon: "⚙️",
    description:
      "Whether you need a customer-facing web application, an internal tool, or a complete platform rebuild, our engineering team delivers production-ready software on time and on budget. We specialize in modern frameworks, cloud-native architectures, and API-first design.",
    features: [
      "Custom web and mobile applications",
      "API design and integration",
      "Cloud migration and DevOps",
      "Legacy system modernization",
    ],
  },
  {
    title: "Support",
    icon: "🛡️",
    description:
      "Technology doesn't sleep, and neither does our support team. We offer managed support plans that keep your systems running at peak performance with proactive monitoring, regular maintenance, and rapid incident response when you need it most.",
    features: [
      "24/7 monitoring and alerting",
      "Incident response and resolution",
      "Scheduled maintenance and updates",
      "Performance optimization",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-[#2563eb] to-blue-800 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold mb-4">Our Services</h1>
          <p className="text-blue-100 text-lg max-w-2xl">
            From strategy to execution to ongoing support, TestCorp provides
            end-to-end technology services that help your business grow.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`grid md:grid-cols-2 gap-12 items-start ${
                index % 2 === 1 ? "md:direction-rtl" : ""
              }`}
            >
              <div>
                <div className="text-5xl mb-4">{service.icon}</div>
                <h2 className="text-2xl font-bold mb-4">{service.title}</h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link
                  href="/contact"
                  className="inline-block bg-[#2563eb] text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  Get Started
                </Link>
              </div>
              <div className="bg-gray-50 rounded-xl p-8 border border-gray-100">
                <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide text-gray-500">
                  What&apos;s Included
                </h3>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-gray-700 text-sm"
                    >
                      <span className="text-[#2563eb] mt-0.5">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">
            Ready to start your next project?
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Tell us about your challenges and goals. Our team will get back to
            you within one business day with a tailored proposal.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#2563eb] text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}

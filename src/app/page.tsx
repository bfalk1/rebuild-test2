import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Consulting",
    description:
      "We work closely with your team to identify opportunities for growth and craft strategies that drive measurable results.",
    icon: "💡",
  },
  {
    title: "Development",
    description:
      "From web applications to enterprise platforms, our engineers build robust software tailored to your business needs.",
    icon: "⚙️",
  },
  {
    title: "Support",
    description:
      "Our dedicated support team ensures your systems run smoothly around the clock with proactive monitoring and rapid response.",
    icon: "🛡️",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#2563eb] to-blue-800 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
                Welcome to TestCorp
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-8">
                We help businesses transform through technology. From strategic
                consulting to custom software development, TestCorp is your
                trusted partner for digital innovation.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/services"
                  className="inline-block bg-white text-[#2563eb] font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  Our Services
                </Link>
                <Link
                  href="/contact"
                  className="inline-block border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <Image
                src="https://picsum.photos/seed/testcorp/600/400"
                alt="Team collaborating on a project"
                width={600}
                height={400}
                className="rounded-xl shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-4">What We Do</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              TestCorp offers a full suite of technology services designed to
              help your business compete in today&apos;s digital landscape.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="text-[#2563eb] font-semibold hover:underline"
            >
              View all services →
            </Link>
          </div>
        </div>
      </section>

      {/* About blurb */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">About TestCorp</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded in 2012, TestCorp has grown from a small consulting firm
                into a full-service technology company serving clients across
                North America and Europe. We believe that great technology should
                be accessible to every business, regardless of size.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our team of 50+ engineers, designers, and strategists work
                together to deliver solutions that make a real impact. We&apos;re
                proud to have helped over 200 companies modernize their
                operations and reach new customers.
              </p>
              <Link
                href="/about"
                className="text-[#2563eb] font-semibold hover:underline"
              >
                Learn more about us →
              </Link>
            </div>
            <div className="bg-blue-50 rounded-xl p-10 text-center">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-3xl font-bold text-[#2563eb]">200+</div>
                  <div className="text-sm text-gray-600 mt-1">
                    Clients Served
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#2563eb]">50+</div>
                  <div className="text-sm text-gray-600 mt-1">
                    Team Members
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#2563eb]">12+</div>
                  <div className="text-sm text-gray-600 mt-1">
                    Years in Business
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#2563eb]">98%</div>
                  <div className="text-sm text-gray-600 mt-1">
                    Client Satisfaction
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

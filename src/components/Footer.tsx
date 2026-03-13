import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-2">TestCorp</h3>
            <p className="text-sm">
              Delivering innovative technology solutions to businesses worldwide since 2012.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-3 uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-3 uppercase tracking-wide">
              Contact
            </h4>
            <address className="not-italic text-sm space-y-1">
              <p>123 Innovation Drive</p>
              <p>San Francisco, CA 94107</p>
              <p>
                <a href="mailto:hello@testcorp.com" className="hover:text-white transition-colors">
                  hello@testcorp.com
                </a>
              </p>
              <p>
                <a href="tel:+14155550123" className="hover:text-white transition-colors">
                  (415) 555-0123
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} TestCorp. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

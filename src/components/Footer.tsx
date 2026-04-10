import Link from "next/link";

const industryLinks = [
  { label: "Healthcare / MedTech", href: "/best-healthcare-medtech-conferences-2026" },
  { label: "Marketing", href: "/best-marketing-advertising-conferences-2026" },
  { label: "Cloud / Infrastructure", href: "/best-cloud-infrastructure-conferences-2026" },
  { label: "Fintech / Payments", href: "/best-fintech-payments-conferences-2026" },
  { label: "Cybersecurity", href: "/best-cybersecurity-conferences-2026" },
  { label: "SaaS / Software", href: "/best-saas-software-conferences-2026" },
  { label: "Startup / VC", href: "/best-startup-vc-conferences-2026" },
  { label: "E-commerce / Retail", href: "/best-ecommerce-retail-conferences-2026" },
  { label: "Blockchain / Web3", href: "/best-blockchain-web3-crypto-conferences-2026" },
  { label: "Data / Analytics", href: "/best-data-analytics-conferences-2026" },
  { label: "Energy / CleanTech", href: "/best-energy-cleantech-conferences-2026" },
];

const cityLinks = [
  { label: "Las Vegas", href: "/in/las-vegas" },
  { label: "New York City", href: "/in/new-york-city" },
  { label: "San Francisco", href: "/in/san-francisco" },
  { label: "Chicago", href: "/in/chicago" },
  { label: "Boston", href: "/in/boston" },
  { label: "Nashville", href: "/in/nashville" },
  { label: "Denver", href: "/in/denver" },
  { label: "Orlando", href: "/in/orlando" },
  { label: "Atlanta", href: "/in/atlanta" },
  { label: "Anaheim", href: "/in/anaheim" },
  { label: "San Diego", href: "/in/san-diego" },
  { label: "Salt Lake City", href: "/in/salt-lake-city" },
];

const linkClass = "text-xs md:text-sm text-gray-600 hover:text-black transition-colors";
const headingClass = "text-xs md:text-sm font-semibold text-gray-900 mb-3 md:mb-4";

export function Footer() {
  return (
    <footer className="py-10 md:py-16 px-6 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-14">
          <div>
            <h4 className={headingClass}>Product</h4>
            <ul className="space-y-2 md:space-y-3">
              <li><a href="https://helloyellow.ai/features" className={linkClass}>Features</a></li>
              <li><a href="https://helloyellow.ai/pricing" className={linkClass}>Pricing</a></li>
              <li><Link href="/" className={linkClass}>Events</Link></li>
            </ul>
          </div>

          <div>
            <h4 className={headingClass}>Events by Industry</h4>
            <ul className="space-y-2 md:space-y-3">
              {industryLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={headingClass}>Events by City</h4>
            <ul className="space-y-2 md:space-y-3">
              {cityLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={headingClass}>Company</h4>
            <ul className="space-y-2 md:space-y-3">
              <li><a href="https://helloyellow.ai/privacy" className={linkClass}>Privacy Policy</a></li>
              <li><a href="https://helloyellow.ai/terms" className={linkClass}>Terms & Conditions</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 md:pt-8 border-t border-gray-200">
          <p className="text-xs md:text-sm text-gray-500 text-center sm:text-left">
            ©{new Date().getFullYear()} Yellow Technologies Inc. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

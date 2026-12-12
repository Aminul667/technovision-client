import { FacebookIcon, InstagramIcon } from "@/components/icons/brand-icons";
import { Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import logo from "../../../assets/logo/logo.png";
import { CONTACT } from "@/constants/contact";
import { TRUST_BADGES } from "@/constants/trustBadges";

// Footer navigation, grouped into balanced columns.
const linkColumns = [
  {
    title: "Shop",
    links: [
      { label: "Home", href: "/" },
      { label: "Shop", href: "/products" },
      { label: "New Arrivals", href: "/products?isNewArrival=true" },
      { label: "Best Sellers", href: "/products?isBestSelling=true" },
      { label: "Sale", href: "/products" },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { label: "Contact Us", href: "/contacts" },
      { label: "FAQs", href: "/frequently-asked-questions" },
      { label: "Complaints", href: "/complaints" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Shipping & Delivery", href: "/shipping-and-delivery-policy" },
      { label: "Returns & Refunds", href: "/returns-refunds-cancellation" },
      { label: "Warranty", href: "/warranty" },
      { label: "Payment Terms", href: "/payment-terms" },
      { label: "Product Condition Guide", href: "/product-condition-guide" },
    ],
  },
];

const socials = [
  { icon: FacebookIcon, ...CONTACT.socials.facebook },
  { icon: InstagramIcon, ...CONTACT.socials.instagram },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-and-condition" },
  { label: "Cookie Policy", href: "/privacy-policy" },
];

// Shared focus/hover treatment for footer links on the dark background.
const footerLink =
  "inline-block rounded-sm text-sm text-gray-200 transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:text-primary focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Trust Badges */}
      <div className="border-b border-gray-800">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4">
          {TRUST_BADGES.map(({ icon: Icon, title, subtitle }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Icon className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{title}</p>
                <p className="text-xs text-gray-300">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="md:col-span-2 lg:col-span-3">
            <Link
              href="/"
              className="mb-4 inline-block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
            >
              <Image
                src={logo.src}
                alt={`${CONTACT.company.name} logo`}
                width={110}
                height={74}
                className="rounded-lg"
              />
            </Link>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-gray-300">
              Premium refurbished technology, professionally tested and honestly
              graded. Free UK delivery, 30-day returns and a 6-month warranty on
              every order.
            </p>

          </div>

          {/* Link columns */}
          {linkColumns.map((column) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className="lg:col-span-2"
            >
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                {column.title}
              </h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={footerLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <span className="text-sm text-gray-300">
                  {CONTACT.address.inline}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-primary" />
                <a href={CONTACT.phone.href} className={footerLink}>
                  {CONTACT.phone.value}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-primary" />
                <a href={CONTACT.email.href} className={footerLink}>
                  {CONTACT.email.value}
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold text-white">Follow Us</p>
              <div className="flex items-center gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-9 items-center justify-center rounded-full bg-gray-800 text-gray-200 transition-all duration-200 hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 md:flex-row">
          <p className="text-xs text-gray-300">
            &copy; {new Date().getFullYear()} {CONTACT.company.name}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            {legalLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-sm text-sm font-medium text-gray-200 transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:text-primary focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Link } from 'react-router-dom';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';

const socialLinks = [
  { href: 'https://facebook.com', label: 'Facebook', icon: Facebook },
  { href: 'https://instagram.com', label: 'Instagram', icon: Instagram },
  { href: 'https://wa.me/923224540783', label: 'WhatsApp', icon: MessageCircle },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-light)] bg-[var(--nav-bg)] px-4 py-12 text-[var(--foreground)] md:px-6">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-4">
        <div>
          <Link to="/" className="inline-block">
            <img
              src="/dehleze-logo.png"
              alt="Dehleze Shopping"
              className="h-10 w-auto object-contain"
            />
          </Link>
          <div className="mt-5 flex items-center gap-3">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-light)] bg-white text-[var(--primary-red)] transition hover:-translate-y-0.5 hover:bg-[var(--primary-red)] hover:text-white"
                aria-label={label}
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Shop</h3>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            <li>
              <Link to="/recently-viewed" className="transition hover:text-[var(--primary-red)] hover:underline">
                Recently Viewed
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="transition hover:text-[var(--primary-red)] hover:underline">
                Wishlist
              </Link>
            </li>
            <li>
              <Link to="/shop?featured=1" className="transition hover:text-[var(--primary-red)] hover:underline">
                Featured Products
              </Link>
            </li>
            <li>
              <Link to="/shop" className="transition hover:text-[var(--primary-red)] hover:underline">
                Categories
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Information</h3>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            <li>
              <Link to="/about" className="transition hover:text-[var(--primary-red)] hover:underline">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/team" className="transition hover:text-[var(--primary-red)] hover:underline">
                Our Team
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-[var(--primary-red)] hover:underline">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/faqs" className="transition hover:text-[var(--primary-red)] hover:underline">
                FAQs
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="transition hover:text-[var(--primary-red)] hover:underline">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Account</h3>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            <li>
              <Link to="/account" className="transition hover:text-[var(--primary-red)] hover:underline">
                Login / Register
              </Link>
            </li>
            <li>
              <Link to="/orders" className="transition hover:text-[var(--primary-red)] hover:underline">
                Order Status
              </Link>
            </li>
            <li>
              <Link to="/returns" className="transition hover:text-[var(--primary-red)] hover:underline">
                Return & Exchange
              </Link>
            </li>
            <li>
              <Link to="/track" className="transition hover:text-[var(--primary-red)] hover:underline">
                Track Order
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-8 border-t border-[var(--border-light)] pt-8 text-center text-sm text-[var(--text-muted)]">
        © {new Date().getFullYear()} Dehleze. All rights reserved.
      </div>
    </footer>
  );
}

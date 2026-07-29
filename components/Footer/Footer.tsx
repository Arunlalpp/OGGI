import Link from 'next/link';
import { RiInstagramLine, RiFacebookCircleLine, RiYoutubeLine, RiTwitterXLine } from 'react-icons/ri';

const footerLinks = {
  Shop: ['Men\'s Shirts', 'Trousers', 'Blazers & Suits', 'Ethnic Wear', 'Casual', 'Accessories'],
  Company: ['About OGGI', 'Our Story', 'Careers', 'Press', 'Sustainability', 'Investors'],
  Support: ['Help Center', 'Size Guide', 'Track Order', 'Returns & Exchange', 'Store Locator', 'Contact Us'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility', 'Sitemap'],
};

const socials = [
  { icon: RiInstagramLine, label: 'Instagram', href: '#' },
  { icon: RiFacebookCircleLine, label: 'Facebook', href: '#' },
  { icon: RiYoutubeLine, label: 'YouTube', href: '#' },
  { icon: RiTwitterXLine, label: 'X (Twitter)', href: '#' },
];

export default function Footer() {
  return (
    <footer className="relative bg-oggi-black border-t border-oggi-border" aria-label="Footer">
      {/* Main footer content */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="font-display text-3xl font-black tracking-tight text-oggi-white block mb-6">
              OGGI
            </Link>
            <p className="font-body text-sm text-oggi-muted leading-relaxed mb-8 max-w-xs">
              Born in India. Built for the world. OGGI is more than fashion — it&apos;s a statement of who you are.
            </p>
            {/* Socials */}
            <div className="flex gap-4">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 glass rounded-full flex items-center justify-center text-oggi-muted hover:text-oggi-accent hover:border-oggi-accent/30 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-body text-xs tracking-luxury uppercase text-oggi-accent mb-6">
                {category}
              </h3>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-sm text-oggi-muted hover:text-oggi-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-oggi-border mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-oggi-muted">
            © 2025 OGGI Men&apos;s Fashion. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="font-body text-xs text-oggi-muted">Made in India with ♥</span>
            <div className="flex gap-2">
              {['visa', 'mastercard', 'upi', 'cod'].map((payment) => (
                <span
                  key={payment}
                  className="px-2 py-1 glass rounded text-[10px] font-body tracking-luxury uppercase text-oggi-muted"
                >
                  {payment.toUpperCase()}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Big OGGI watermark */}
      <div className="relative overflow-hidden border-t border-oggi-border">
        <div
          className="font-display font-black text-[20vw] leading-none tracking-hero uppercase text-oggi-border text-center py-4 select-none"
          aria-hidden="true"
        >
          OGGI
        </div>
      </div>
    </footer>
  );
}

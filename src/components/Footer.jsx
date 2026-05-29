
import { ExternalLink, Globe, Send } from 'lucide-react';

/**
 * Footer — 4-column link grid with gradient logo, social icons, and legal.
 */

const footerSections = [
  {
    title: 'Products',
    links: [
      { label: 'Templates', href: '#' },
      { label: 'UI Kits', href: '#' },
      { label: '3D Models', href: '#' },
      { label: 'All Access', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'Support', href: '#' },
      { label: 'Changelog', href: '#' },
      { label: 'API', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms', href: '#' },
      { label: 'Privacy', href: '#' },
      { label: 'Licenses', href: '#' },
      { label: 'Cookies', href: '#' },
    ],
  },
];

const socialLinks = [
  { icon: Globe, label: 'Twitter', href: '#' },
  { icon: ExternalLink, label: 'GitHub', href: '#' },
  { icon: Send, label: 'Discord', href: '#' },
];

export default function Footer() {
  return (
    <footer id="footer" className="relative border-t border-white/[0.06] bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 sm:gap-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-white text-xs font-bold font-display">
                N
              </div>
              <span className="text-lg font-bold font-display text-gradient">
                NexGen Assets
              </span>
            </a>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
              Premium digital assets for modern builders.
              Crafted with obsessive attention to detail.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 rounded-lg text-zinc-600 hover:text-violet-400 hover:bg-white/[0.05] transition-all duration-200"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-zinc-600 hover:text-zinc-300 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} NexGen Assets. All rights reserved.
          </p>
          <p className="text-xs text-zinc-700">
            Designed with ♥ for builders who ship.
          </p>
        </div>
      </div>
    </footer>
  );
}

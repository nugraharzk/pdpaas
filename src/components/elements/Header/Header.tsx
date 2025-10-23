import Icon from '@/assets/images/icon-dark.svg';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const navLinks = [
  { label: 'Tentang Kami', href: '/about' },
  { label: 'Pilihan Paket', href: '/package' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Studi Kasus', href: '/case-studies' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-backdrop-filter:bg-white/60 bg-white/80">
      <div className="container mx-auto max-w-8xl">
        <div className="py-4">
          <div className="flex items-center justify-between rounded-[16px] bg-white/95 px-8 py-4 shadow-[0_4px_8px_-2px_rgba(15,26,53,0.08),0_12px_40px_-6px_rgba(15,26,53,0.10)] ring-1 ring-black/5">
            <Link to={'/'} className="flex items-center gap-3">
              <img src={Icon} alt="Logo" className="h-10" />
            </Link>

            <nav className="hidden items-center md:flex">
              <ul className="flex items-center gap-12">
                {navLinks.map(({ label, href }) => (
                  <li key={label}>
                    <NavLink
                      to={href}
                      className={({ isActive }) =>
                        [
                          'relative rounded px-3 py-2 text-[15px] font-medium text-[#0F1A35] transition-colors hover:text-[#D71920] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-[#D71920] after:transition-all hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D71920]/40',
                          isActive
                            ? 'pointer-events-none cursor-default text-[#D71920] before:absolute before:inset-0 before:-z-10 before:rounded-md before:bg-[#EFF1F6] bg-gray-200 text-[#F38F95]'
                            : 'text-[#0F1A35] hover:text-[#D71920]',
                        ].join(' ')
                      }
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden md:block">
              <Button className="h-11 rounded-md bg-[#D71920] px-5 text-sm font-semibold text-white shadow-[0_2px_4px_-1px_rgba(0,0,0,0.1),0_4px_12px_-2px_rgba(215,25,32,0.4)] transition-all hover:bg-[#B6121A] hover:shadow-[0_4px_10px_-2px_rgba(0,0,0,0.12),0_8px_22px_-4px_rgba(215,25,32,0.45)]">
                Konsultasi Gratis
              </Button>
            </div>

            <button
              className="rounded-full bg-[#F0F2F6] p-2 text-[#0F1A35] transition-colors hover:bg-[#E3E6EF] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D71920]/40"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>

          {isMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 rounded-3xl bg-white/95 px-6 py-5 shadow-[0_20px_50px_-22px_rgba(15,26,53,0.35)] ring-1 ring-black/5 md:hidden"
            >
              <div className="flex flex-col gap-4">
                {navLinks.map(({ label, href }) =>
                  <NavLink
                    key={label}
                    to={href}
                    className={({ isActive }) =>
                      [
                        'rounded-lg px-4 py-2 text-base font-semibold transition-colors',
                        isActive
                          ? 'pointer-events-none cursor-default bg-[#EFF1F6] text-[#D71920]'
                          : 'text-[#0F1A35] hover:text-[#D71920]',
                      ].join(' ')
                    }
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {label}
                  </NavLink>
                )}
                <Button className="mt-2 h-11 rounded-xl bg-[#D71920] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#B6121A] shadow-[0_2px_8px_-1px_rgba(215,25,32,0.5)]">
                  Konsultasi Gratis
                </Button>
              </div>
            </motion.nav>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

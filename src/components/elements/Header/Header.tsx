'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import Icon from '@/assets/images/icon-dark.svg';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

const navLinks = [
  { label: 'Tentang Kami', href: '/about' },
  { label: 'Pilihan Paket', href: '/#paket' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Studi Kasus', href: '/#studi-kasus' },
];

const getIsActive = (pathname: string, href: string) => {
  if (href === pathname) {
    return true;
  }
  if (href.startsWith('/#')) {
    return pathname === '/';
  }
  return false;
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleCloseMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur supports-backdrop-filter:bg-white/60">
      <div className="container mx-auto max-w-8xl">
        <div className="py-4">
          <div className="flex items-center justify-between rounded-[16px] bg-white/95 px-8 py-4 shadow-[0_4px_8px_-2px_rgba(15,26,53,0.08),0_12px_40px_-6px_rgba(15,26,53,0.10)] ring-1 ring-black/5">
            <Link href="/" className="flex items-center gap-3" aria-label="PatuhPDP">
              <Image src={Icon} alt="PatuhPDP" className="h-10 w-auto" priority width={40} height={40} />
            </Link>

            <nav className="hidden items-center md:flex">
              <ul className="flex items-center gap-12">
                {navLinks.map(({ label, href }) => {
                  const isActive = getIsActive(pathname, href);
                  return (
                    <li key={label}>
                      <Link
                        href={href}
                        className={cn(
                          'relative rounded px-3 py-2 text-[15px] font-medium transition-colors after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-[#D71920] after:transition-all hover:text-[#D71920] hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D71920]/40',
                          isActive
                            ? 'pointer-events-none cursor-default text-[#D71920] before:absolute before:inset-0 before:-z-10 before:rounded-md before:bg-[#EFF1F6]'
                            : 'text-[#0F1A35]',
                        )}
                        prefetch
                        scroll={href.startsWith('/#')}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="hidden md:block">
              <Button
                asChild
                className="h-11 rounded-md bg-[#D71920] px-5 text-sm font-semibold text-white shadow-[0_2px_4px_-1px_rgba(0,0,0,0.1),0_4px_12px_-2px_rgba(215,25,32,0.4)] transition-all hover:bg-[#B6121A] hover:shadow-[0_4px_10px_-2px_rgba(0,0,0,0.12),0_8px_22px_-4px_rgba(215,25,32,0.45)]"
              >
                <Link href="/#kontak" scroll>
                  Konsultasi Gratis
                </Link>
              </Button>
            </div>

            <button
              className="rounded-full bg-[#F0F2F6] p-2 text-[#0F1A35] transition-colors hover:bg-[#E3E6EF] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D71920]/40"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation menu"
              type="button"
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
                {navLinks.map(({ label, href }) => {
                  const isActive = getIsActive(pathname, href);
                  return (
                    <Link
                      key={label}
                      href={href}
                      className={cn(
                        'rounded-lg px-4 py-2 text-base font-semibold transition-colors',
                        isActive ? 'pointer-events-none cursor-default bg-[#EFF1F6] text-[#D71920]' : 'text-[#0F1A35] hover:text-[#D71920]',
                      )}
                      onClick={handleCloseMenu}
                      scroll={href.startsWith('/#')}
                    >
                      {label}
                    </Link>
                  );
                })}
                <Button
                  asChild
                  className="mt-2 h-11 rounded-xl bg-[#D71920] px-6 text-sm font-semibold text-white shadow-[0_2px_8px_-1px_rgba(215,25,32,0.5)] transition-colors hover:bg-[#B6121A]"
                >
                  <Link href="/#kontak" scroll onClick={handleCloseMenu}>
                    Konsultasi Gratis
                  </Link>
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

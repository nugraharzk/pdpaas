'use client';

import Image from 'next/image';

import Icon from '@/assets/images/icon-light.svg';
import { Mail, MapPin, Phone } from 'lucide-react';

const footerLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Cookie Policy', href: '#' },
  { label: 'Data Processing Agreement', href: '#' },
];

const contactDetails = [
  {
    icon: Mail,
    label: 'contact@patuhpdp.com',
  },
  {
    icon: Phone,
    label: '+62 21 1234 5678',
  },
  {
    icon: MapPin,
    label: 'Jakarta, Indonesia',
  },
];

const Footer = () => {
  return (
    <footer className="bg-[#0B1020] text-white">
      <div className="border-t border-white/10 bg-[#0B1020]">
        <div className="container mx-auto max-w-8xl px-4 py-12">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-xl space-y-6">
              <div className="flex items-center gap-3">
                <Image src={Icon} alt="PatuhPDP" className="h-10 w-auto" width={40} height={40} />
              </div>
              <p className="text-sm leading-relaxed text-[#C5CCE4]">
                Indonesia&apos;s leading Personal Data Protection compliance platform. Helping
                businesses navigate PDP regulations with confidence and expertise.
              </p>
              <div className="space-y-3 text-sm text-[#D1D7F0]">
                {contactDetails.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-white/10">
                      <Icon className="size-5 text-white" />
                    </span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#0B1020]">
        <div className="container mx-auto max-w-8xl px-4 py-6">
          <div className="flex flex-col gap-4 text-sm text-[#929BBE] md:flex-row md:items-center md:justify-between">
            <p>&copy; {new Date().getFullYear()} patuhPDP. All rights reserved.</p>
            <div className="flex flex-wrap gap-4">
              {footerLinks.map((link) => (
                <a key={link.label} href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

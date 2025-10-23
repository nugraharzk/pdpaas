'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';

interface ContactProps {
  variant?: 'dark' | 'light';
}

const contactMethods = [
  {
    title: 'Email Kami',
    value: 'info@patuhpdp.id',
    description: 'Untuk pertanyaan umum dan konsultasi',
    icon: Mail,
    iconBg: 'bg-[#F1F6FF]',
    iconColor: 'text-[#1D4ED8]',
  },
  {
    title: 'Telepon',
    value: '+62 21 1234 5678',
    description: 'Senin - Jumat, 09:00 - 18:00 WIB',
    icon: Phone,
    iconBg: 'bg-[#E8F9F1]',
    iconColor: 'text-[#16A34A]',
  },
  {
    title: 'Kantor Pusat',
    value: 'Telkom Landmark Tower\nJl. Gatot Subroto No. Kav. 52\nJakarta Selatan 12950',
    description: '',
    icon: MapPin,
    iconBg: 'bg-[#FFF1F0]',
    iconColor: 'text-[#F04438]',
  },
];

const topics = [
  { value: 'consultation', label: 'Konsultasi UU PDP' },
  { value: 'compliance', label: 'Implementasi Compliance' },
  { value: 'training', label: 'Training & Awareness' },
  { value: 'support', label: 'Dukungan & Pertanyaan Lain' },
];

const Contact = ({ variant = 'dark' }: ContactProps) => {
  const isDark = variant === 'dark';
  
  return (
    <section
      id="kontak"
      className={`scroll-mt-32 px-4 py-24 ${
        isDark 
          ? 'bg-linear-to-b from-[#0D1C4D] via-[#0E215A] to-[#0F1A35] text-white' 
          : 'bg-white text-[#2D3748]'
      }`}
    >
      <div className="container mx-auto max-w-8xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className={`text-3xl font-semibold md:text-4xl ${isDark ? 'text-white' : 'text-[#2D3748]'}`}>
            Ingin patuh PDP, beritahu kami
          </h2>
          <p className={`mt-4 text-base ${isDark ? 'text-[#C8D4F0]' : 'text-[#718096]'}`}>
            Ceritakan tantangan kepatuhan PDP yang Anda hadapi. Tim ahli kami akan memberikan solusi
            yang tepat.
          </p>
        </motion.div>

        <div className="mt-14 flex flex-col gap-8 lg:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:w-5/12"
          >
            <h3 className={`text-lg font-semibold ${isDark ? 'text-white/90' : 'text-[#2D3748]'}`}>
              Informasi Kontak
            </h3>
            <div className="mt-6 space-y-5">
              {contactMethods.map(({ icon: Icon, title, value, description, iconBg, iconColor }) => (
                <div
                  key={title}
                  className={`flex items-start gap-4 rounded-[24px] p-6 ${
                    isDark 
                      ? 'bg-white'
                      : 'bg-gray-50 border border-gray-100'
                  }`}
                >
                  <span
                    className={`flex size-12 items-center justify-center rounded-2xl ${iconBg}`}
                  >
                    <Icon className={`size-6 ${iconColor}`} />
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#1F2B53]">{title}</p>
                    <p className="whitespace-pre-line text-base font-semibold text-[#0F1A35]">
                      {value}
                    </p>
                    {description ? (
                      <p className="text-sm text-[#6E7798]">{description}</p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:w-7/12"
          >
            <div className={`rounded-[32px] p-8 text-left text-[#1F2B53] md:p-10 ${
              isDark 
                ? 'bg-white'
                : 'bg-gray-50 border border-gray-100'
            }`}>
              <form className="space-y-6">
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="fullname" className="text-xs font-semibold uppercase text-[#1F2B53]">
                      Nama Lengkap *
                    </Label>
                    <Input
                      id="fullname"
                      placeholder="Masukkan nama lengkap"
                      className="h-11 rounded-xl border-[#D7DBE8] bg-white text-sm text-[#1F2B53] placeholder:text-[#9AA2B5]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs font-semibold uppercase text-[#1F2B53]">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="nama@perusahaan.com"
                      className="h-11 rounded-xl border-[#D7DBE8] bg-white text-sm text-[#1F2B53] placeholder:text-[#9AA2B5]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-xs font-semibold uppercase text-[#1F2B53]">
                      Nomor Telepon
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+62 812 3456 7890"
                      className="h-11 rounded-xl border-[#D7DBE8] bg-white text-sm text-[#1F2B53] placeholder:text-[#9AA2B5]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-[#1F2B53]">
                      Topik Pertanyaan *
                    </Label>
                    <Select>
                      <SelectTrigger className="h-11 w-full rounded-xl border-[#D7DBE8] bg-white text-sm text-[#1F2B53]">
                        <SelectValue placeholder="Pilih topik pertanyaan" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border border-[#D7DBE8] bg-white text-[#1F2B53]">
                        {topics.map((topic) => (
                          <SelectItem key={topic.value} value={topic.value}>
                            {topic.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-xs font-semibold uppercase text-[#1F2B53]">
                    Pesan Anda *
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Ceritakan tentang organisasi Anda, tantangan kepatuhan PDP yang dihadapi, atau pertanyaan spesifik yang ingin didiskusikan..."
                    className="min-h-[140px] rounded-2xl border-[#D7DBE8] bg-white text-sm text-[#1F2B53] placeholder:text-[#9AA2B5]"
                  />
                </div>
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <p className="text-sm text-[#6E7798]">
                    Privasi Terjamin: Informasi yang Anda berikan akan dijaga kerahasiaannya dan hanya
                    digunakan untuk memberikan layanan konsultasi kepatuhan PDP terbaik.
                  </p>
                  <Button className="inline-flex h-11 items-center justify-center rounded-xl bg-[#F04438] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#D7362F]">
                    Kirim Pesan
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

'use client';

import Image from 'next/image';

import tokped from '@/assets/images/tokped.png';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'motion/react';

const violations = [
  {
    image: tokped,
    title: 'Tokopedia (2020)',
    statistic: '91 Juta Akun Bocor',
    description: 'Data pengguna diduga bocor dan dijual di dark web. Kominfo menginvestigasi dan meminta pengamanan sistem serta pemberitahuan kepada pengguna'
  },
  {
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&auto=format&fit=crop&q=80',
    title: 'BPJS Kesehatan (2021)',
    statistic: '279 Juta Data WNI',
    description: 'Data sensitif meliputi NIK, nama, alamat, dan nomor telepon diduga bocor dan diperjualbelikan online. Polri dan BSSN melakukan penyelidikan forensik digital.'
  },
  {
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&auto=format&fit=crop&q=80',
    title: 'Meta/Facebook',
    statistic: 'Denda $1.4 Miliar (Texas)',
    description: 'Menggunakan data biometrik pengguna termasuk wajah dan sidik jari tanpa izin atau persetujuan yang sah, mengakibatkan denda dari pemerintah.'
  }
];

type ViolationProps = {
  learnMore?: boolean;
}

const Violation = ({ learnMore = true }: ViolationProps) => {
  return (
    <section className="mb-20 px-4 bg-white">
      <div className="container mx-auto max-w-8xl bg-gray-50 rounded-2xl p-8 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-lg md:text-2xl font-display font-bold text-[#475467]">
            Kasus Pelanggaran yang Pernah Terjadi
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {violations.map((violation, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden gap-2 pt-0">
                <div className="aspect-square px-4 pt-4">
                  <div className="relative h-full w-full overflow-hidden rounded-xl">
                    <Image
                      src={violation.image}
                      alt={violation.title}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 320px, 50vw"
                    />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl font-alt text-[#2D3748]">
                    {violation.title}
                  </CardTitle>
                  <CardDescription className="text-[#E31B23] text-lg md:text-2xl font-alt font-bold">
                    {violation.statistic}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-[#4A5568] font-alt leading-relaxed">
                    {violation.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
      {
        learnMore && (
          <div className="container mx-auto max-w-8xl mt-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <Button className="bg-[#E31B23] hover:bg-[#C41820] text-white rounded-lg px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200 mb-4">
                Pelajari lebih lanjut tentang UU PDP & PatuhPDP
              </Button>
              <p className="text-gray-400 text-sm md:text-base">
                Pahami risiko hukum dan solusi lengkap untuk bisnis Anda
              </p>
            </motion.div>
          </div>
        )
      }
    </section>
  );
}

export default Violation;

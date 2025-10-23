'use client';

import { Badge } from '@/components/ui/badge';
import { motion } from 'motion/react';

const directIdentificationItems = [
  'Nomor Induk Kependudukan (NIK)',
  'Data sidik jari',
  'Data scan retina mata',
  'Data DNA'
];

const generalPersonalDataItems = [
  'Nama Lengkap',
  'Jenis Kelamin',
  'Kewarganegaraan',
  'Agama',
  'Status Pernikahan, dan/atau',
  'Data Pribadi yang dikombinasikan untuk mengidentifikasi seseorang'
];

const specificPersonalDataItems = [
  'Data dan informasi kesehatan',
  'Data biometrik',
  'Catatan kejahatan',
  'Data anak',
  'Data genetika',
  'Data keuangan pribadi, dan/atau',
  'Data lainnya sesuai dengan ketentuan peraturan perundang-undangan'
];

const DataDefinition = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <Badge variant="outline" className="inline-flex items-center gap-2 rounded-full border-blue-500 bg-blue-100 text-blue-600 px-4 py-2 text-sm font-medium">
            Definisi & Jenis Data Pribadi
          </Badge>
          <h2 className="mt-6 text-3xl font-display font-bold text-[#2D3748] md:text-4xl">
            Data yang Anda percayakan kepada Kami
          </h2>
          <p className="mt-3 text-base font-alt leading-relaxed text-[#565B66] md:text-lg">
            Data Pribadi adalah informasi tentang seseorang yang dapat digunakan untuk mengidentifikasi orang tersebut, baik secara langsung maupun tidak langsung.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl border border-[#E2E8F0] bg-white p-8"
          >
            <h3 className="text-xl font-display font-bold text-neutral-600">
              Data Pribadi Tersendiri dan Kombinasi
            </h3>

            <div className="mt-6 space-y-6">
              <div className="rounded-2xl bg-gray-100 font-alt p-6">
                <p className="text-lg font-semibold text-[#2D3748]">
                  Direct Identification
                </p>
                <p className="mt-3 text-sm text-[#4A5568]">
                  Contoh data pribadi yang secara tersendiri dapat mengidentifikasi seseorang:
                </p>
                <ul className="mt-4 space-y-3">
                  {directIdentificationItems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#2D3748]">
                      <span className="mt-1.5 h-2 w-2 rounded-sm bg-[#E31B23]" />
                      <span className="text-[#4A5568]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-gray-100 font-alt p-6">
                <p className="text-lg font-semibold text-[#2D3748]">
                  Combined Identification
                </p>
                <p className="mt-3 text-sm text-[#4A5568]">
                  Contoh data pribadi yang dikombinasikan dengan informasi lainnya dapat mengidentifikasi seseorang:
                </p>
                <p className="mt-4 text-sm font-semibold text-[#2563EB]">
                  Kombinasi nama lengkap dan tanggal lahir dapat mengidentifikasi pasien di sistem informasi rumah sakit
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl border border-[#FECACA] bg-[#FFF1F2] p-8"
          >
            <h3 className="text-xl font-display font-bold text-red-600">
              Data Pribadi Umum dan Spesifik
            </h3>

            <div className="mt-6 space-y-6">
              <div className="rounded-2xl bg-white/60 font-alt p-6">
                <p className="text-lg font-semibold text-[#1F2937]">
                  General Personal Data
                </p>
                <p className="mt-3 text-sm text-[#4A5568]">
                  Jenis Data Pribadi yang bersifat umum:
                </p>
                <ul className="mt-4 space-y-3">
                  {generalPersonalDataItems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#2D3748]">
                      <span className="mt-1.5 h-2 w-2 rounded-sm bg-[#E31B23]" />
                      <span className="text-[#4A5568]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-white/60 font-alt p-6">
                <p className="text-lg font-semibold text-[#1F2937]">
                  Specific Personal Data
                </p>
                <p className="mt-3 text-sm text-[#4A5568]">
                  Data Pribadi yang bersifat spesifik:
                </p>
                <ul className="mt-4 space-y-3">
                  {specificPersonalDataItems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#2D3748]">
                      <span className="mt-1.5 h-2 w-2 rounded-sm bg-[#E31B23]" />
                      <span className="text-[#4A5568]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DataDefinition;

'use client';

import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';

const valuePoints = [
  {
    title: 'Cepat & Terukur',
    description: 'dengan roadmap prioritas, indikator keberhasilan, dan artefak bukti untuk audit.'
  },
  {
    title: 'Komprehensif',
    description: 'mencakup 5 pilar × 54 aktivitas yang menutup celah proses, legal basis, dan keamanan.'
  },
  {
    title: 'Berbasis Real-time Practice',
    description: 'yang telah teruji di lingkungan TelkomGroup dan diadopsi berbagai perusahaan nasional.'
  }
];

const Solution = () => {
  return (
    <section className="py-20 px-4 bg-linear-to-br from-blue-50 to-indigo-50 scroll-mt-32">
      <div className="container mx-auto max-w-8xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl"
        >
          <div className="mb-8">
            <Badge variant="outline" className="inline-block px-4 py-2 border border-blue-500 text-blue-600 bg-blue-100 rounded-full text-sm font-medium mb-6">
              Solusi dari Kami
            </Badge>
            <h2 className="mb-6 text-3xl md:text-4xl lg:text-5xl font-display font-bold text-[#2D3748]">
              PatuhPDP sebagai Solusi Kepatuhan UU PDP
            </h2>
            <p className="text-[#4A5568] text-base md:text-lg leading-relaxed mb-8">
              PatuhPDP menyederhanakan perjalanan kepatuhan UU PDP dengan pendekatan modular yang siap diadopsi. 
              Tim kami memulai dari assessment kesiapan, lalu menuntun penyusunan kebijakan & SOP, penguatan kontrol 
              keamanan (IAM, enkripsi, logging), dokumentasi ROPA, proses permintaan hak subjek data (DSAR), hingga 
              pelatihan dan pendampingan DPO.
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-[#2D3748] mb-6">Nilai utama</h3>
            <div className="space-y-4">
              {valuePoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="shrink-0 w-6 h-6 bg-red-500 rounded-sm flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[#2D3748]">
                      <span className="font-bold">{point.title}:</span>{' '}
                      <span className="text-[#4A5568]">{point.description}</span>
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg">
              Konsultasikan Sekarang
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Solution;

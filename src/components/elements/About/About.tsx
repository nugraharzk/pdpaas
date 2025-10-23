'use client';

import { Badge } from '@/components/ui/badge';
import { motion } from 'motion/react';

const About = () => {
  return (
    <section className="pt-20 px-4 bg-white">
      <div className="container mx-auto max-w-8xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Badge 
            variant="outline"
            className="mb-6 border-blue-500 text-blue-600 bg-blue-50 px-4 py-2 text-sm font-medium rounded-full"
          >
            Tentang Kami
          </Badge>
          
          <h2 className="mb-6 text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight text-[#2D3748]">
            Kepatuhan PDP Bukan Pilihan,<br />
            <span className="text-[#E31B23]">Tapi Kewajiban Hukum</span>
          </h2>
          
          <p className="text-gray-400 text-base leading-relaxed max-w-4xl mx-auto mb-6">
            Sejak 17 Oktober 2024, UU Pelindungan Data Pribadi berlaku penuh di Indonesia. Lindungi bisnis Anda dari sanksi hingga 2% 
            pendapatan dengan solusi PatuhPDP.
          </p>

          {/* Timeline */}
          <div className="mb-16 w-full">
            <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-between gap-6 rounded-full border border-slate-200 bg-white px-6 py-5 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.25)] sm:flex-row sm:gap-10 sm:px-10">
              <div className="flex flex-1 items-center justify-between gap-4 sm:gap-6">
                <div className="flex items-center gap-3">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#F5393D] shadow-[0_0_0_6px_rgba(245,57,61,0.18)]" />
                  <span className="text-base font-semibold text-[#1F2937]">
                    Pengesahan UU
                  </span>
                </div>
                <span className="text-sm font-medium text-[#9CA3AF]">2022</span>
              </div>

              <span className="hidden h-px w-14 shrink-0 bg-[#D1D5DB] sm:block" />
              <span className="block h-px w-full shrink-0 rounded-full bg-[#E5E7EB] sm:hidden" />

              <div className="flex flex-1 items-center justify-between gap-4 sm:gap-6">
                <div className="flex items-center gap-3">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#20C65A] shadow-[0_0_0_6px_rgba(32,198,90,0.18)]" />
                  <span className="text-base font-semibold text-[#1F2937]">
                    Berlaku Penuh
                  </span>
                </div>
                <span className="text-sm font-medium text-[#9CA3AF]">
                  Oktober 2024
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;

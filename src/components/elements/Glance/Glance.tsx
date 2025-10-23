'use client';

import { motion } from 'motion/react';

const pdpCards = [
  {
    title: 'Hak Subjek Data',
    description: 'Akses, koreksi, penghapusan, pembatasan, dsb.'
  },
  {
    title: 'Kewajiban Pengendali Data',
    description: 'Transparansi, keamanan, dasar pemrosesan yang sah'
  },
  {
    title: 'Dasar Pemrosesan Data',
    description: 'Dasar persetujuan, kontrak, kewajiban hukum, dsb'
  },
  {
    title: 'Sanksi',
    description: 'Administratif, pidana, dan gugatan perdata'
  }
];

const UUPDPGlance = () => {
  return (
    <section className="py-20 px-4 bg-white scroll-mt-32">
      <div className="container mx-auto max-w-8xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 text-3xl md:text-4xl lg:text-5xl font-display font-bold text-[#2D3748]">
            Data anda, hak anda. Memahami lanskap digital baru Indonesia
          </h2>
          <p className="text-[#565B66] text-base font-alt md:text-lg max-w-4xl mx-auto">
            Regulasi komprehensif yang mengatur perlindungan data pribadi di Indonesia.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-blue-500 rounded-3xl p-8 md:p-12 shadow-xl"
        >
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-white text-blue-600 rounded-full text-sm font-medium mb-6">
              PDP at Glance
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Apa yang Berubah pada 17 Oktober 2024?
            </h3>
            <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-5xl">
              Dua tahun sejak disahkannya undang-undang ini menjadi masa transisi bagi seluruh instansi pemerintah dan sektor 
              swasta untuk menyesuaikan kebijakan, sistem, dan prosedur pengelolaan data pribadi agar sesuai dengan ketentuan 
              yang berlaku. Pelindungan Data Pribadi adalah keseluruhan upaya untuk melindungi Data Pribadi dalam 
              rangkaian pemrosesan Data Pribadi guna menjamin hak konstitusional subjek Data Pribadi.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pdpCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-md"
              >
                <h4 className="text-lg font-bold text-[#2D3748] mb-3">
                  {card.title}
                </h4>
                <p className="text-[#718096] text-sm leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default UUPDPGlance;

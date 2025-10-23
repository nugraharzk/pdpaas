'use client';

import { motion } from "framer-motion";

const UUCard = () => {
  return (
    <section className="mb-12 px-4 bg-white">
      <div className="container mx-auto max-w-8xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gray-50 rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-2xl md:text-3xl font-display font-bold text-[#2D3748] mb-2">
            UU PDP No. 27/2022
          </h3>
          <h4 className="text-md md:text-lg font-alt font-semibold text-[#E31B23] mb-6">
            Tentang Undang-Undang Pelindungan Data Pribadi
          </h4>
          
          <div className="space-y-4 font-alt font-[16px] text-gray-400 leading-relaxed">
            <p>
              Undang-Undang Pelindungan Data Pribadi adalah regulasi komprehensif yang mengatur perlindungan data pribadi di Indonesia. 
              Disahkan pada 17 Oktober 2022, undang-undang ini memberikan kerangka hukum yang jelas tentang bagaimana data pribadi 
              harus dikumpulkan, diproses, dan dilindungi oleh setiap organisasi.
            </p>
            
            <p>
              UU PDP mengatur hak-hak subjek data untuk mengakses, memperbaiki, dan menghapus data mereka, serta menetapkan kewajiban 
              tegas bagi pengendali dan pemroses data untuk menerapkan pengamanan yang memadai. Pelanggaran terhadap ketentuan ini 
              dapat mengakibatkan sanksi administratif berupa denda hingga 2% dari pendapatan tahunan, sanksi pidana penjara hingga 
              6 tahun dan denda hingga Rp 60 miliar untuk korporasi, serta potensi gugatan perdata dari subjek data yang dirugikan.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
 
export default UUCard;
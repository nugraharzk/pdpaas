'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';

const faqs = [
  {
    question: 'Apa itu PatuhPDP dan bagaimana cara kerjanya?',
    answer: 'PatuhPDP adalah platform komprehensif yang membantu organisasi mencapai kepatuhan terhadap UU PDP No. 27/2022. Kami menyediakan solusi end-to-end mulai dari assessment, implementasi, hingga audit dan sertifikasi dengan pendekatan sistematis 5 tahap.'
  },
  {
    question: 'Berapa lama waktu yang dibutuhkan untuk mencapai compliance?',
    answer: 'Waktu yang dibutuhkan bervariasi tergantung ukuran organisasi dan kompleksitas data yang dikelola. Rata-rata, proses implementasi memakan waktu 3-6 bulan untuk organisasi menengah, dan bisa lebih cepat dengan komitmen penuh dari tim internal.'
  },
  {
    question: 'Apakah PatuhPDP sudah sesuai dengan regulasi Indonesia?',
    answer: 'Ya, PatuhPDP dirancang khusus untuk memenuhi persyaratan UU PDP No. 27/2022 Indonesia. Solusi kami juga kompatibel dengan standar internasional seperti GDPR dan ISO 27701, sehingga organisasi Anda siap untuk ekspansi global.'
  },
  {
    question: 'Bagaimana dengan keamanan data di platform PatuhPDP?',
    answer: 'Keamanan data adalah prioritas utama kami. PatuhPDP menggunakan enkripsi end-to-end, sertifikasi ISO 27701, sertifikasi infrastruktur cloud yang aman, dan dilengkapi dengan audit trail lengkap. Semua data disimpan di Indonesia sesuai regulasi data residency.'
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 px-4 bg-blue-50 scroll-mt-32">
      <div className="container mx-auto max-w-8xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-32"
          >
            <Badge 
              variant="outline" 
              className="mb-6 border-blue-500 text-blue-600 bg-blue-50 px-4 py-2 text-sm font-medium rounded-full"
            >
              FAQ
            </Badge>
            
            <h2 className="mb-6 text-3xl md:text-4xl lg:text-5xl font-display font-bold text-[#2D3748]">
              Ada pertanyaan? Temukan jawabannya
            </h2>
            
            <p className="text-[#718096] text-base md:text-lg leading-relaxed mb-8">
              Pertanyaan yang sering diajukan tentang PatuhPDP dan implementasi compliance UU PDP
            </p>

            <Button 
              className="bg-red-600 hover:bg-red-700 text-white rounded-lg px-6 py-6 h-auto text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Hubungi Kami
            </Button>
          </motion.div>

          {/* Right Column - FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-white rounded-xl border-0 shadow-sm px-6 py-2"
                >
                  <AccordionTrigger className="text-[#2D3748] font-semibold text-left hover:no-underline cursor-pointer">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#718096] leading-relaxed pt-2">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;

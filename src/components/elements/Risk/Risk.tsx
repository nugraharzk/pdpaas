'use client';

import { Badge } from '@/components/ui/badge';
import { motion } from 'motion/react';
import type { JSX } from 'react';

type RiskCard = {
  title: string;
  highlight: string | JSX.Element;
  description: string[];
  footnote: string;
  accentClasses: string;
  highlightColor: string;
  footnoteColor: string;
  bulletColor: string;
  metric: string;
  metricLabel: string;
  metricColor: string;
};

const riskCards: RiskCard[] = [
  {
    title: 'Sanksi Administratif',
    highlight: <>
      <span className="text-red-600 font-semibold">Denda Administratif hingga 2% dari pendapatan tahunan</span> adalah salah satu risiko inheren UU PDP yang harus diantisipasi oleh seluruh Badan Usaha di Indonesia.
    </>,
    description: [
      'Peringatan tertulis',
      'Penghentian sementara kegiatan pemrosesan data pribadi',
      'Penghapusan atau pemusnahan data pribadi; dan/atau',
      'Denda administratif hingga 2% dari penerimaan tahunan'
    ],
    footnote:
      'Pengendali dan/atau prosesor data pribadi yang melanggar ketentuan pemrosesan data pribadi dapat dikenakan Sanksi Administratif (Pasal 57 Ayat 2).',
    accentClasses: 'bg-[#FFFCF5] border-[#FCE073]',
    highlightColor: 'text-neutral-500',
    footnoteColor: 'text-neutral-600',
    bulletColor: 'bg-[#F05252]',
    metric: '50',
    metricLabel: 'aktivitas yang berisiko sanksi administratif',
    metricColor: 'text-[#1F2937]'
  },
  {
    title: 'Sanksi Pidana',
    highlight:
      'Badan Usaha dan Lembaga lainnya yang memproses data pribadi juga harus mengantisipasi risiko pidana penjara dan/atau denda pada 4 aktivitas pelanggaran PDP.',
    description: [
      'Sanksi pidana kepada individu, penjara paling lama 6 tahun dan/atau denda paling banyak Rp 6 miliar',
      'Sanksi pidana kepada pengurus, pemegang kendali, pemberi perintah, pemilik manfaat, dan/atau korporasi',
      'Sanksi pidana kepada korporasi dengan denda maksimal Rp 60 Miliar dan pidana tambahan lainnya'
    ],
    footnote:
      'Pengumpulan, penggunaan, pembuatan data pribadi palsu atau pemalsuan data pribadi secara melawan hukum dikenakan sanksi pidana (Pasal 67 - 73).',
    accentClasses: 'border-[#F1A8A8] bg-[#FCE9E9]',
    highlightColor: 'text-neutral-500',
    footnoteColor: 'text-neutral-600',
    bulletColor: 'bg-[#F97316]',
    metric: '4',
    metricLabel: 'aktivitas yang berisiko sanksi pidana',
    metricColor: 'text-[#1F2937]'
  },
  {
    title: 'Gugatan Perdata',
    highlight:
      'Subjek Data Pribadi berhak menggugat dan menerima ganti rugi atas pelanggaran pemrosesan Data Pribadi tentang dirinya sesuai dengan ketentuan perundang-undangan (Pasal 12).',
    description: [
      'Tidak ada batasan jumlah ganti rugi',
      'Diajukan oleh individu atau class action',
      'Perusahaan bertanggung jawab atas kerugian materiil dan immateriil'
    ],
    footnote:
      'Subjek data pribadi juga memiliki hak hukum untuk menuntut ganti rugi ke badan usaha dan lembaga yang memproses data pribadinya secara melanggar ketentuan UU PDP.',
    accentClasses: 'border-[#7FA9FF] bg-[#EAF1FF]',
    highlightColor: 'text-neutral-500',
    footnoteColor: 'text-neutral-600',
    bulletColor: 'bg-[#3B82F6]',
    metric: 'Unlimited',
    metricLabel: 'potensi gugatan perdata dari subjek data',
    metricColor: 'text-[#1F2937]'
  }
];

const Risk = () => {
  return (
    <section className="bg-white px-4 py-20">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <Badge className="inline-flex items-center rounded-full border border-blue-500 bg-blue-100 px-4 py-2 text-sm font-medium text-blue-600">
            Risiko Hukum Penetapan UU PDP
          </Badge>
          <h2 className="mt-6 text-3xl font-display font-bold text-[#2D3748] md:text-4xl">
            Apa yang Terjadi Jika Terjadi Pelanggaran?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A5568] md:text-lg">
            Setiap badan usaha dan lembaga di Indonesia yang memproses data pribadi menghadapi risiko inheren kegagalan pelindungan data pribadi yang berakibat denda 2% pendapatan, tuntutan pidana dan gugatan perdata pihak ketiga.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 grid gap-6 lg:grid-cols-3"
        >
          {riskCards.map((card) => (
            <div
              key={card.title}
              className={`flex h-full flex-col font-alt justify-between rounded-3xl border p-8 ${card.accentClasses}`}
            >
              <div>
                <h3 className="text-xl font-display font-semibold text-[#1F2937]">{card.title}</h3>
                <p className={`mt-4 text-sm md:text-base ${card.highlightColor}`}>
                  {card.highlight}
                </p>
                <p className={`mt-6 font-semibold leading-relaxed ${card.footnoteColor}`}>
                  {card.footnote}
                </p>
                <ul className="mt-6 space-y-3 text-neutral-500">
                  {card.description.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className={`mt-1 inline-block h-2 w-2 rounded-full ${card.bulletColor}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          {riskCards.map((card) => (
            <div className={`rounded-2xl border px-6 py-5 ${card.accentClasses}`}>
              <p className={`text-2xl font-display font-bold ${card.metricColor}`}>{card.metric}</p>
              <p className="mt-1 text-sm font-alt tracking-wide text-neutral-500">
                {card.metricLabel}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 rounded-3xl border border-[#FDE68A] bg-[#FFF7E6] p-6 shadow-[0_20px_55px_-35px_rgba(245,158,11,0.45)]"
        >
          <p className="text-sm font-semibold text-[#B45309]">
            Risiko Ini Nyata dan Sudah Berlaku
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#92400E]">
            UU PDP berlaku efektif sejak 17 Oktober 2024. Setiap pelanggaran dapat mengakibatkan sanksi administratif, pidana, atau gugatan perdata. Pastikan organisasi Anda siap dan patuh terhadap semua ketentuan UU PDP.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Risk;

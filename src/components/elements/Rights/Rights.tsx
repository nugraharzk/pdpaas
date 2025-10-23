'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  Bot,
  FileSearch,
  Gavel,
  PauseCircle,
  Pencil,
  Search,
  Share,
  Trash2,
  Undo2
} from 'lucide-react';
import { motion } from 'motion/react';

type RightVariant = 'default' | 'highlight';

const rights = [
  {
    id: 1,
    title: 'Hak Mendapatkan Informasi',
    description: 'Mengetahui identitas pengumpul data, tujuan penggunaan, dan dasar hukum pemrosesan data pribadi.',
    icon: Search,
    variant: 'default' as RightVariant
  },
  {
    id: 2,
    title: 'Hak Melakukan Perbaikan',
    description: 'Memperbaiki, melengkapi, atau memperbarui data pribadi yang tidak akurat/tidak lengkap tentang diri.',
    icon: Pencil,
    variant: 'default' as RightVariant
  },
  {
    id: 3,
    title: 'Hak Mendapatkan Akses',
    description: 'Mengakses dan memperoleh salinan data pribadi yang diproses oleh pengendali atau pemroses data.',
    icon: FileSearch,
    variant: 'default' as RightVariant
  },
  {
    id: 4,
    title: 'Hak Menghapus',
    description: 'Meminta penghapusan atau pemusnahan data pribadi sesuai dengan ketentuan hukum yang berlaku.',
    icon: Trash2,
    variant: 'default' as RightVariant
  },
  {
    id: 5,
    title: 'Hak Menarik Persetujuan',
    description: 'Mencabut persetujuan pemrosesan data pribadi yang sebelumnya telah diberikan kepada pengendali data.',
    icon: Undo2,
    variant: 'default' as RightVariant
  },
  {
    id: 6,
    title: 'Hak Tidak Menjadi Subjek Keputusan Otomatis',
    description: 'Menolak keputusan otomatis berbasis algoritma atau profiling yang berdampak signifikan terhadap hak hukum.',
    icon: Bot,
    variant: 'highlight' as RightVariant
  },
  {
    id: 7,
    title: 'Hak Menunda atau Membatasi Pemrosesan',
    description: 'Meminta penundaan atau pembatasan pemrosesan data pribadi untuk tujuan tertentu dalam kondisi khusus.',
    icon: PauseCircle,
    variant: 'highlight' as RightVariant
  },
  {
    id: 8,
    title: 'Hak Ganti Rugi',
    description: 'Menuntut ganti rugi jika terjadi pelanggaran pemrosesan data pribadi yang merugikan Anda secara hukum.',
    icon: Gavel,
    variant: 'default' as RightVariant
  },
  {
    id: 9,
    title: 'Hak Portabilitas Data',
    description: 'Memindahkan data pribadi ke pengendali lain dalam format terstruktur yang dapat dibaca mesin.',
    icon: Share,
    variant: 'highlight' as RightVariant
  }
];

const variantStyles: Record<RightVariant, { card: string; icon: string; title: string; description: string }> = {
  default: {
    card: 'bg-gray-100',
    icon: 'bg-gray-200 text-[#4B5563]',
    title: 'text-[#1F2937]',
    description: 'text-neutral-500'
  },
  highlight: {
    card: 'bg-blue-50',
    icon: 'bg-blue-200 text-[#2563EB]',
    title: 'text-black',
    description: 'text-neutral-500'
  }
};

const Rights = () => {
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
            Hak Subjek Data Pribadi
          </Badge>
          <h2 className="mt-6 text-3xl font-display font-bold text-[#2D3748] md:text-4xl">
            Your Privacy is Your Power
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A5568] md:text-lg">
            Kenali hak Anda sebagai subjek data berdasarkan UU PDP.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {rights.map((right) => {
            const Icon = right.icon;
            const styles = variantStyles[right.variant];

            return (
              <div
                key={right.id}
                className={cn(
                  'flex h-full flex-col gap-4 rounded-3xl border border-transparent p-6 transition-transform duration-200 hover:-translate-y-1 font-alt',
                  styles.card
                )}
              >
                <div className={cn('flex h-12 w-12 items-center justify-center rounded-2xl', styles.icon)}>
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div>
                  <p className={cn('text-base font-semibold', styles.title)}>
                    {right.id}. {right.title}
                  </p>
                  <p className={cn('mt-2 text-sm leading-relaxed', styles.description)}>
                    {right.description}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 text-sm font-alt font-medium text-neutral-500"
        >
          Hak no 6, 7, dan 9 diajukan melalui permohonan tercatat kepada Pengendali.
        </motion.p>
      </div>
    </section>
  );
};

export default Rights;

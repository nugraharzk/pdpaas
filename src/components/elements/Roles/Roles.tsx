'use client';

import Image from 'next/image';

import rolesDiagram from '@/assets/images/roles.svg';
import { Badge } from '@/components/ui/badge';
import { motion } from 'motion/react';

const roles = [
  {
    title: 'Pengendali Data Pribadi',
    description: 'Pihak yang menentukan tujuan dan cara pemrosesan data pribadi'
  },
  {
    title: 'Prosesor Data Pribadi',
    description: 'Pihak yang memproses data pribadi atas nama Pengendali Data Pribadi'
  },
  {
    title: 'Subjek Data Pribadi',
    description: 'Setiap orang, perorangan yang pada dirinya melekat Data Pribadi'
  },
  {
    title: 'Lembaga PDP',
    description: 'Lembaga pengawas pelaksanaan PDP yang akan ditetapkan oleh pemerintah'
  }
];

const Roles = () => {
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
            Ekosistem PDP
          </Badge>
          <h2 className="mt-6 text-3xl font-display font-bold text-[#2D3748] md:text-4xl">
            Siapa berperan Apa dalam Melindungi Privasi Anda?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-600 font-alt md:text-lg">
            Memahami ekosistem PDP: Subjek, Pengendali, dan Pemroses.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 rounded-3xl bg-gray-100 p-6 md:p-10"
        >
          <div className="overflow-hidden rounded-2xl p-4 md:p-6">
            <Image
              src={rolesDiagram}
              alt="Diagram ekosistem PDP"
              className="mx-auto h-auto w-full max-w-[880px]"
              loading="lazy"
              width={960}
              height={600}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 grid gap-6 md:grid-cols-4"
        >
          {roles.map((role) => (
            <div
              key={role.title}
              className="rounded-2xl font-alt bg-gray-100 p-6"
            >
              <h3 className="text-lg font-semibold text-[#1F2937]">
                {role.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">
                {role.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Roles;

'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'motion/react';

const features = [
  {
    icon: '🔒',
    title: 'Keamanan Terjamin',
    description: 'Data Anda tersimpan dengan aman menggunakan teknologi IPFS yang terdesentralisasi.'
  },
  {
    icon: '⚡',
    title: 'Akses Cepat',
    description: 'Akses dokumen Anda kapan saja, di mana saja dengan kecepatan tinggi.'
  },
  {
    icon: '📊',
    title: 'Mudah Dikelola',
    description: 'Interface yang intuitif memudahkan Anda mengelola semua dokumen.'
  },
  {
    icon: '✅',
    title: 'Verifikasi Mudah',
    description: 'Verifikasi keaslian dokumen dengan mudah dan cepat.'
  }
];

const Feature = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-8xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">
            Kegunaan PDF Publik Pilihan,<br />
            Tiga Kemudahan Instan!
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Platform kami menyediakan solusi lengkap untuk semua kebutuhan 
            manajemen dokumen digital Anda dengan teknologi terdepan.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-2 hover:border-blue-500 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <span className="text-2xl">{feature.icon}</span>
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Feature;

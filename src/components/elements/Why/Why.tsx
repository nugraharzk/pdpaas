'use client';

import { Award, Clock, Globe, Shield, TrendingUp, Users } from 'lucide-react';
import { motion } from 'motion/react';

const whyFeatures = [
  {
    icon: Award,
    title: 'ISO 27701 Certified',
    description: 'Standar internasional untuk Privacy Information Management System (PIMS)'
  },
  {
    icon: Users,
    title: 'Certified Experts',
    description: 'Tim ahli bersertifikat CIPM, CIPP/E, dan CIPT dari IAPP'
  },
  {
    icon: TrendingUp,
    title: 'Enterprise Scalability',
    description: 'Solusi yang dapat berkembang seiring pertumbuhan bisnis Anda'
  },
  {
    icon: Shield,
    title: 'Risk-Based Approach',
    description: 'Metodologi berbasis risiko untuk implementasi yang efektif'
  },
  {
    icon: Globe,
    title: 'Multi-Regulatory',
    description: 'Memahami UU PDP, GDPR, dan regulasi privacy internasional lainnya'
  },
  {
    icon: Clock,
    title: 'Continuous Support',
    description: 'Dukungan berkelanjutan untuk menjaga kepatuhan jangka panjang'
  }
];

const Why = () => {
  return (
    <section id="tentang" className="py-20 px-4 bg-white scroll-mt-32">
      <div className="container mx-auto max-w-8xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 text-3xl md:text-4xl lg:text-5xl font-display font-bold text-[#2D3748]">
            Mengapa Pilih PatuhPDP?
          </h2>
          <p className="text-[#718096] text-base md:text-lg max-w-4xl mx-auto">
            Proses sistematis dalam 5 tahap untuk membawa organisasi Anda menuju kepatuhan UU PDP yang berkelanjutan
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-200 rounded-2xl mb-6">
                <feature.icon className="w-8 h-8 text-[#4A5568]" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-[#2D3748]">{feature.title}</h3>
              <p className="text-[#718096] leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Why;

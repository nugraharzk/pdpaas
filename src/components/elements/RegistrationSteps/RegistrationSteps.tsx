'use client';

import { CheckCircle, FileText, Settings, TrendingUp, Users } from 'lucide-react';
import { motion } from 'motion/react';

const BULLET_CLASSES =
  'mt-2 mr-3 block h-2.5 w-2.5 shrink-0 rounded-sm bg-[#E31B23] shadow-[0_0_0_4px_rgba(227,27,35,0.15)]';

const steps = [
  {
    icon: FileText,
    number: 1,
    title: 'Perencanaan & Desain',
    items: [
      'Readiness Assessment',
      'Strategy dan Roadmap PDP',
      'Kebijakan, Pedoman, dan Prosedur PDP',
      'Data Discovery & Classification'
    ]
  },
  {
    icon: Users,
    number: 2,
    title: 'DPO & Governance',
    items: ['Struktur Organisasi dan Penunjukan DPO']
  },
  {
    icon: Settings,
    number: 3,
    title: 'Training & Awareness',
    items: ['Training & Awareness', 'Sertifikasi DPO']
  },
  {
    icon: TrendingUp,
    number: 4,
    title: 'Implementasi & Dokumentasi',
    items: ['Implementasi Aktivitas Kepatuhan PDP', 'Enkripsi']
  },
  {
    icon: CheckCircle,
    number: 5,
    title: 'Audit & Maturity',
    items: ['Pendampingan Assessment, Audit dan Sertifikasi PDP', 'Lisensi Aplikasi PatuhPDP']
  }
];

const RegistrationSteps = () => {
  return (
    <section className="bg-white px-4 py-20">
      <div className="container mx-auto max-w-8xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="mb-4 text-3xl font-display font-bold text-[#2D3748] md:text-4xl lg:text-5xl">
            Bagaimana PatuhPDP Bekerja?
          </h2>
          <p className="mx-auto max-w-4xl text-base text-[#718096] md:text-lg">
            Proses sistematis dalam 5 tahap untuk membawa organisasi Anda menuju kepatuhan UU PDP yang berkelanjutan
          </p>
        </motion.div>

        {/* Desktop timeline */}
        <div className="hidden lg:block">
          <div className="relative mx-auto">
            <div className="absolute left-6 right-6 top-28 h-1 rounded-full bg-linear-to-r from-white/80 via-[#6C101F] to-white/80">
              <motion.span
                initial={{ scaleX: 1, opacity: 1 }}
                whileInView={{ scaleX: 0, opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
                style={{ transformOrigin: 'left' }}
                className="absolute -top-1 left-0 h-3 w-28 rounded-full bg-[#F87171]/50 blur-md"
              />
              <motion.span
                initial={{ scaleX: 1, opacity: 1 }}
                whileInView={{ scaleX: 0, opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
                style={{ transformOrigin: 'right' }}
                className="absolute -top-1 right-0 h-3 w-28 rounded-full bg-[#F87171]/50 blur-md"
              />
            </div>

            <div className="grid grid-cols-5 gap-6">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  className="relative z-10 flex flex-col items-center"
                >
                  <div className="relative flex flex-col items-center">
                    <div className="flex h-28 w-28 -translate-y-6 items-center justify-center rounded-full border-[6px] border-[#E31B23] bg-white shadow-[0_25px_50px_-35px_rgba(227,27,35,0.65)]">
                      <step.icon className="h-12 w-12 text-[#E31B23]" />
                    </div>
                    <div className="absolute top-[96px] flex h-10 w-10 items-center justify-center rounded-full bg-[#E31B23] text-sm font-semibold text-white shadow-[0_10px_25px_-12px_rgba(227,27,35,0.75)]">
                      {step.number}
                    </div>
                  </div>

                  <div className="mt-12 w-full max-w-[240px] rounded-[28px] border border-[#F3F4F6] bg-white px-6 py-6 text-left shadow-[0_30px_80px_-55px_rgba(15,23,42,0.4)]">
                    <h3 className="mb-4 text-lg font-bold text-[#2D3748]">{step.title}</h3>
                    <ul className="space-y-3">
                      {step.items.map((item) => (
                        <li key={item} className="flex items-start text-sm text-[#4B5563]">
                          <span className={BULLET_CLASSES} />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile / tablet */}
        <div className="space-y-8 lg:hidden">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start gap-4"
            >
              <div className="relative shrink-0">
                <div className="flex h-20 w-20 -translate-y-1 items-center justify-center rounded-full border-[5px] border-[#E31B23] bg-white shadow-[0_15px_40px_-30px_rgba(227,27,35,0.75)]">
                  <step.icon className="h-8 w-8 text-[#E31B23]" />
                </div>
                <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#E31B23] text-white shadow-[0_10px_25px_-18px_rgba(227,27,35,0.9)]">
                  {step.number}
                </div>
              </div>

              <div className="flex-1 pt-2">
                <h3 className="mb-3 text-xl font-bold text-[#2D3748]">{step.title}</h3>
                <ul className="space-y-3">
                  {step.items.map((item) => (
                    <li key={item} className="flex items-start text-sm text-[#4B5563]">
                      <span className={BULLET_CLASSES} />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RegistrationSteps;

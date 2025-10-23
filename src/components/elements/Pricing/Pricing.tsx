'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X } from 'lucide-react';
import { motion } from 'motion/react';

type PlanId = 'self' | 'guided' | 'full';

const plans: Array<{
  id: PlanId;
  name: string;
  summary: string;
  audience: { label: string };
  cardClass: string;
  button: { text: string; className: string };
}> = [
  {
    id: 'self',
    name: 'Self Comply',
    summary:
      'Langkah cepat membangun fondasi kepatuhan dengan template & SOP dasar agar tim siap patuh UU PDP.',
    audience: {
      label: 'UMK & Unit Kecil',
    },
    cardClass: 'border border-[#E4E8F5]',
    button: {
      text: 'Pilih Self Comply',
      className: 'bg-blue-100 hover:bg-blue-200 text-blue-600',
    },
  },
  {
    id: 'guided',
    name: 'Guided Comply',
    summary: 'Organisasi Anda naik kelas dengan maturity score yang terukur.',
    audience: {
      label: 'Small - Medium Enterprise',
    },
    cardClass:
      'shadow-xl bg-gradient-to-b from-white to-[#FFF6F5]',
    button: {
      text: 'Pilih Guided Comply',
      className: 'bg-red-600 hover:bg-red-700 text-white',
    },
  },
  {
    id: 'full',
    name: 'Full Guided Comply',
    summary: 'Kepatuhan enterprise end-to-end dengan rollout multi-unit dan dukungan berkelanjutan.',
    audience: {
      label: 'Large Enterprise & Multi Unit',
    },
    cardClass: 'border border-[#E4E8F5]',
    button: {
      text: 'Konsultasi Sekarang',
      className: 'bg-blue-100 hover:bg-blue-200 text-blue-600',
    },
  },
];

const features: Array<{
  label: string;
  availability: Record<PlanId, boolean>;
}> = [
  { label: 'PDP Readiness Check', availability: { self: true, guided: true, full: true } },
  { label: 'Template Dokumen Strategy & Roadmap PDP', availability: { self: true, guided: true, full: true } },
  { label: 'Template Kebijakan, Pedoman, Prosedur', availability: { self: true, guided: true, full: true } },
  { label: 'Template Data Classification', availability: { self: true, guided: true, full: true } },
  { label: 'Training & Awareness', availability: { self: true, guided: true, full: true } },
  { label: 'Support Q&A (Email)', availability: { self: true, guided: true, full: true } },
  { label: 'Struktur Organisasi & DPO', availability: { self: false, guided: true, full: true } },
  { label: 'Support Q&A by Call (8h Call)', availability: { self: false, guided: true, full: true } },
  {
    label: 'Support Q&A by Call (16h Call)',
    availability: { self: false, guided: false, full: true },
  },
  {
    label: 'Asistensi Konsultasi (Strategy, Kebijakan, Prosedur)',
    availability: { self: false, guided: true, full: true },
  },
  { label: 'PDP Readiness Check Maturity Assessment', availability: { self: false, guided: true, full: true } },
  { label: 'Audit Assistance', availability: { self: false, guided: true, full: true } },
  {
    label: 'Dokumen Lengkap (ROPA, DPIA, DSAR, TIA, LIA)',
    availability: { self: false, guided: false, full: true },
  },
  { label: 'Sertifikasi DPO (future)', availability: { self: false, guided: false, full: true } },
];

const Pricing = () => {
  return (
    <section id="paket" className="bg-white py-24 px-4 scroll-mt-32">
      <div className="container mx-auto max-w-8xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col gap-4"
        >
          <Badge variant='outline' className="w-fit rounded-full border-blue-500 text-blue-600 bg-blue-50 px-3 py-1 text-sm font-semibold tracking-wider">
            Pilihan Paket
          </Badge>
          <div>
            <h2 className="text-3xl font-display font-semibold leading-tight text-[#40444D] md:text-4xl">
              Pilih Paket yang Tepat untuk Organisasi Anda
            </h2>
            <p className="mt-3 max-w-3xl text-base text-[#6B7280]">
              Proses sistematis dalam 5 tahap untuk membawa organisasi Anda menuju kepatuhan UU PDP yang berkelanjutan.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="h-full"
            >
              <Card className={`flex h-full flex-col rounded-[28px] bg-white px-6 pb-8 pt-7 ${plan.cardClass}`}>
                <CardHeader className="space-y-5 p-0">
                  <div className='flex flex-col items-center'>
                    <CardTitle className="text-2xl font-display font-semibold text-neutral-700 justify-center">{plan.name}</CardTitle>
                    <div className='min-h-16'>
                      <CardDescription className="mt-3 text-sm leading-relaxed text-[#5E6472] text-center">
                        {plan.summary}
                      </CardDescription>
                    </div>
                  </div>
                  <div className='flex justify-center'>
                    <span className='inline-flex w-fit items-center rounded-lg px-3 py-2 font-alt tracking-wide bg-gray-200 text-neutral-600'>
                      {plan.audience.label}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="mt-6 flex flex-1 flex-col p-0">
                  <ul className="flex flex-1 flex-col gap-3">
                    {features.map((feature) => {
                      const available = feature.availability[plan.id];
                      return (
                        <li key={`${plan.id}-${feature.label}`} className="flex items-start gap-3">
                          {available ? (
                            <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#14B25F]" />
                          ) : (
                            <X className="mt-0.5 h-5 w-5 shrink-0 text-[#CBD2E0]" />
                          )}
                          <span
                            className={`text-sm leading-relaxed ${
                              available ? 'text-[#0F1A35]' : 'text-[#A5ACB9]'
                            }`}
                          >
                            {feature.label}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  <Button className={`mt-8 h-11 rounded-xl text-sm font-semibold shadow-none ${plan.button.className}`}>
                    {plan.button.text}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

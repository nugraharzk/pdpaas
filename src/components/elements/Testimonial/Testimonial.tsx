'use client';

import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import ImageWithFallback from '../ImageWithFallback';

interface TestimonialSectionProps {
  image?: string;
}

const defaultStory = {
  company: 'PT INALUM (Persero)',
  industry: 'Smelting & Mining',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/INALUM_logo.svg/512px-INALUM_logo.svg.png',
  challenge:
    'Kompleksitas data karyawan dan operasional di multiple sites dengan regulasi internasional.',
  solution:
    'Full Guided Comply dengan customized framework untuk industri smelting.',
  metrics: [
    { value: '100%', label: 'Compliance Score' },
    { value: '6 bulan', label: 'Implementation Time' },
    { value: '15,000+', label: 'Employee Data Protected' },
    { value: 'Zero', label: 'Compliance Issues' },
  ],
  quote:
    'PatuhPDP membantu kami mencapai compliance UU PDP dengan pendekatan yang sistematis dan sesuai dengan kompleksitas operasional INALUM di berbagai lokasi.',
  author: 'Chief Technology Officer, PT INALUM (Persero)',
};

const Testimonial = ({ image }: TestimonialSectionProps) => {
  const storyImage =
    image ??
    'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80';

  return (
    <section
      id="studi-kasus"
      className="scroll-mt-32 bg-white px-4 py-24"
    >
      <div className="container mx-auto max-w-8xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-display font-semibold text-[#2D3748] md:text-4xl">Success Stories</h2>
          <p className="mt-4 text-base text-[#5E6472]">
            Lihat bagaimana PatuhPDP membantu perusahaan terkemuka mencapai compliance UU PDP dengan
            efisien.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-16 flex flex-col gap-8"
        >
          <div className="rounded-[36px] bg-white p-6 shadow-[0_42px_120px_-60px_rgba(15,23,42,0.5)]">
            <div className="flex flex-col gap-6 lg:flex-row">
              <div className="relative flex-1 overflow-hidden rounded-[28px]">
                <ImageWithFallback
                  src={storyImage}
                  alt={defaultStory.company}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-white p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="relative flex size-12 items-center justify-center overflow-hidden rounded-xl bg-white shadow">
                      <ImageWithFallback
                        src={defaultStory.logo}
                        alt={`${defaultStory.company} logo`}
                        className="h-10 w-10 object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-[#0F1A35]">
                        {defaultStory.company}
                      </p>
                      <p className="text-sm text-[#5E6472]">
                        {defaultStory.industry}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between rounded-[28px] bg-white px-8 py-10 shadow-[0_36px_110px_-70px_rgba(15,23,42,0.55)]">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-[#1F2B53]">
                      Challenge
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5E6472]">
                      {defaultStory.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-[#1F2B53]">
                      Solution
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5E6472]">
                      {defaultStory.solution}
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {defaultStory.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-2xl border border-[#F0F2F8] bg-[#F8FAFF] px-5 py-4"
                      >
                        <p className="text-lg font-semibold text-[#F04438]">{metric.value}</p>
                        <p className="text-xs font-medium uppercase tracking-wide text-[#5E6472]">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-8 space-y-3 rounded-2xl border border-[#F0F2F8] bg-[#FDF7F4] p-5">
                  <p className="text-sm leading-relaxed text-[#3E4350]">“{defaultStory.quote}”</p>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#5E6472]">
                    {defaultStory.author}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button className="inline-flex items-center gap-2 rounded-full border border-[#D6DAE5] px-4 py-2 text-sm font-medium text-[#1F2B53] transition-colors hover:border-[#1F2B53] hover:text-[#1F2B53]">
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-[#F04438]" />
              <span className="size-3 rounded-full bg-[#D6DAE5]" />
              <span className="size-3 rounded-full bg-[#D6DAE5]" />
            </div>
            <button className="inline-flex items-center gap-2 rounded-full border border-[#D6DAE5] px-4 py-2 text-sm font-medium text-[#1F2B53] transition-colors hover:border-[#1F2B53] hover:text-[#1F2B53]">
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-[32px] border border-[#E3E7F2] bg-white p-8 text-center shadow-[0_30px_100px_-70px_rgba(15,23,42,0.6)] md:p-12">
            <h3 className="text-2xl font-semibold text-[#0F1A35]">
              Siap Menjadi Success Story Berikutnya?
            </h3>
            <p className="mt-3 text-base text-[#5E6472]">
              Bergabunglah dengan ratusan perusahaan yang telah mempercayakan compliance UU PDP
              mereka kepada PatuhPDP.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button className="h-11 rounded-xl bg-[#2563EB] px-6 text-sm font-semibold hover:bg-[#1D4ED8]">
                Request Case Study Lengkap
              </Button>
              <Button className="h-11 rounded-xl border border-[#2563EB] bg-white px-6 text-sm font-semibold text-[#2563EB] hover:bg-[#EFF4FF]">
                Konsultasi Gratis
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonial;

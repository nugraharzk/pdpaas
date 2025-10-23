import heroImage from '@/assets/images/hero.svg';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-white via-[#EEF4FF] to-white py-20 px-4 lg:py-28 min-h-[calc(100vh-80px)] flex items-center">
      <div className="container mx-auto max-w-8xl">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <h1 className="mb-6 text-2xl md:text-4xl lg:text-5xl font-display font-bold leading-tight tracking-tight text-[#2D3748]">
            Lindungi Data,<br />
            Bangun <span className="text-[#E31B23]">Kepercayaan</span>
          </h1>
          <p className="text-[#868C98] mb-8 text-sm md:text-lg leading-relaxed max-w-lg font-alt">
            Implementasi cepat, terukur, dan sesuai regulasi. Dari audit hingga monitoring, semua 
            dalam satu layanan yang scalable untuk UMKM hingga Enterprise.
          </p>
          <Button
            className="bg-[#E31B23] hover:bg-[#C41820] text-white rounded-lg px-8 py-4 h-auto text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200 inline-flex items-center gap-2"
          >
            Konsultasi Gratis
            <ArrowRight className="w-5 h-5" />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-2xl">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(49,119,255,0.18)_0%,rgba(255,255,255,0)_70%)] blur-2xl -z-10" />
            <div className="pointer-events-none absolute inset-0 -z-20 rounded-[48px] bg-[linear-gradient(135deg,rgba(67,110,255,0.12)_0%,rgba(255,255,255,0)_60%)]" />
            <img 
              src={heroImage} 
              alt="Data Security Illustration" 
              className="w-full h-auto object-contain drop-shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
      </div>
    </section>
  );
}

export default Hero;

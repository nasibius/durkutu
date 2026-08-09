import React from 'react';
import { useLanguage } from '../LanguageContext';
import { motion } from 'framer-motion';

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative pt-32 pb-20 overflow-hidden bg-[#fbfbfd]">
      <div className="max-w-[980px] mx-auto px-4 flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[800px] w-full"
        >
          <h1 className="text-[56px] leading-[1.05] md:text-[80px] md:leading-[1.05] font-semibold text-[#1d1d1f] tracking-tight mb-6">
            {t.hero.title}
          </h1>
          
          <p className="text-[21px] leading-[1.38] md:text-[24px] md:leading-[1.33] text-[#86868b] max-w-[600px] mx-auto mb-10 font-medium tracking-tight">
            {t.hero.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#overview"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#0071e3] text-white text-[17px] font-normal tracking-tight hover:bg-[#0077ED] transition-colors"
            >
              {t.hero.cta}
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 relative w-full max-w-[800px] mx-auto"
        >
          <div className="relative rounded-[40px] bg-white border border-[#d2d2d7] shadow-[0_20px_40px_rgba(0,0,0,0.04)] aspect-[4/3] md:aspect-[16/9] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[#f5f5f7] rounded-[40px] m-4 flex flex-col items-center justify-center p-8">
              <motion.div 
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-full max-w-[280px] bg-[rgba(255,255,255,0.85)] backdrop-blur-xl rounded-[20px] shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-[rgba(255,255,255,0.4)] overflow-hidden"
              >
                <div className="flex flex-col items-center text-center p-6 pb-5">
                  <h3 className="text-[17px] font-semibold text-[#1d1d1f] mb-1 tracking-tight">{t.mockup.title}</h3>
                  <p className="text-[13px] text-[#1d1d1f] leading-[1.3] font-medium opacity-80">{t.mockup.message}</p>
                </div>
                <div className="flex w-full border-t border-[rgba(0,0,0,0.1)]">
                  <div className="flex-1 py-3 text-[#0071e3] text-[17px] font-normal text-center cursor-pointer border-r border-[rgba(0,0,0,0.1)] hover:bg-[rgba(0,0,0,0.05)] transition-colors">
                    {t.mockup.cancel}
                  </div>
                  <div className="flex-1 py-3 text-[#0071e3] text-[17px] font-semibold text-center cursor-pointer hover:bg-[rgba(0,0,0,0.05)] transition-colors">
                    {t.mockup.continue}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

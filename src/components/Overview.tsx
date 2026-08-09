import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, AlertTriangle, Target, Activity, BrainCircuit, ShieldCheck, Lock, Unlock, PhoneCall } from 'lucide-react';

export const Overview = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'problem' | 'solution' | 'features'>('problem');

  const tabs = ['problem', 'solution', 'features'] as const;

  const problemIcons = [HelpCircle, AlertTriangle, Target];
  const solutionIcons = [Activity, BrainCircuit, ShieldCheck];
  const featureIcons = [Lock, Unlock, PhoneCall];

  return (
    <section id="overview" className="py-32 bg-[#fbfbfd]">
      <div className="max-w-[980px] mx-auto px-4">
        
        {/* Segmented Control */}
        <div className="w-full max-w-full overflow-x-auto pb-4 -mb-4 flex justify-center">
          <div className="flex bg-[#e5e5ea] p-1 rounded-full relative w-fit shadow-inner whitespace-nowrap">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-5 md:px-8 py-2 md:py-3 rounded-full text-[13px] md:text-[15px] font-semibold transition-colors z-10 ${
                  activeTab === tab ? 'text-[#1d1d1f]' : 'text-[#86868b] hover:text-[#1d1d1f]'
                }`}
              >
                {/* @ts-ignore */}
                {t.nav[tab]}
                {activeTab === tab && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute inset-0 bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.12)] -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="h-20" /> {/* Spacer */}

        {/* Content Area */}
        <div className="relative min-h-[450px]">
          <AnimatePresence mode="wait">
            {activeTab === 'problem' && (
              <motion.div
                key="problem"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-12"
              >
                <div className="text-center max-w-[800px] mx-auto">
                  <h2 className="text-[40px] leading-[1.1] md:text-[56px] font-semibold text-[#1d1d1f] tracking-tight mb-6">
                    {t.problem.title}
                  </h2>
                  <p className="text-[19px] leading-[1.4] md:text-[21px] text-[#86868b] font-medium tracking-tight">
                    {t.problem.description}
                  </p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                  {t.problem.stats.map((stat, idx) => {
                    const Icon = problemIcons[idx];
                    return (
                      <div key={idx} className="bg-white rounded-[32px] p-10 flex flex-col items-center text-center shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-[#f5f5f7] hover:shadow-[0_8px_32px_rgba(0,0,0,0.04)] transition-shadow duration-300">
                        <div className="w-14 h-14 mb-6 text-[#1d1d1f] flex items-center justify-center bg-[#f5f5f7] rounded-full">
                          <Icon strokeWidth={1.5} className="w-7 h-7" />
                        </div>
                        <div className="text-[32px] font-semibold text-[#1d1d1f] mb-2 tracking-tight">{stat.value}</div>
                        <div className="text-[15px] font-medium text-[#86868b]">{stat.label}</div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === 'solution' && (
              <motion.div
                key="solution"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-12"
              >
                <div className="text-center max-w-[800px] mx-auto">
                  <h2 className="text-[40px] leading-[1.1] md:text-[56px] font-semibold text-[#1d1d1f] tracking-tight mb-6">
                    {t.solution.title}
                  </h2>
                  <p className="text-[19px] leading-[1.4] md:text-[21px] text-[#86868b] font-medium tracking-tight">
                    {t.solution.description}
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {t.solution.steps.map((step, idx) => {
                    const Icon = solutionIcons[idx];
                    return (
                      <div key={idx} className="bg-[#f5f5f7] p-10 rounded-[32px] flex flex-col items-center text-center hover:scale-[1.02] transition-transform duration-300">
                        <div className="text-[#0071e3] mb-8 w-14 h-14 flex items-center justify-center bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                          <Icon strokeWidth={1.5} className="w-7 h-7" />
                        </div>
                        <h3 className="text-[21px] font-semibold text-[#1d1d1f] mb-4 tracking-tight">{step.title}</h3>
                        <p className="text-[#86868b] text-[15px] leading-relaxed font-medium">
                          {step.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === 'features' && (
              <motion.div
                key="features"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-12"
              >
                <div className="text-center max-w-[800px] mx-auto">
                  <h2 className="text-[40px] leading-[1.1] md:text-[56px] font-semibold text-[#1d1d1f] tracking-tight mb-6">
                    {t.features.title}
                  </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {t.features.items.map((feature, idx) => {
                    const Icon = featureIcons[idx];
                    return (
                      <div key={idx} className="bg-white p-10 rounded-[32px] shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-[#f5f5f7] flex flex-col items-center text-center hover:shadow-[0_8px_32px_rgba(0,0,0,0.04)] transition-shadow duration-300">
                        <div className="text-[#1d1d1f] mb-8 w-14 h-14 flex items-center justify-center bg-[#f5f5f7] rounded-full">
                          <Icon strokeWidth={1.5} className="w-7 h-7" />
                        </div>
                        <h3 className="text-[21px] font-semibold text-[#1d1d1f] tracking-tight mb-4">{feature.title}</h3>
                        <p className="text-[#86868b] text-[15px] leading-relaxed font-medium">
                          {feature.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

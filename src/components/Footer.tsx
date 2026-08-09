import React from 'react';
import { useLanguage } from '../LanguageContext';

export const Footer = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-[#f5f5f7] py-12 border-t border-[#d2d2d7]">
      <div className="max-w-[980px] mx-auto px-4 flex flex-col items-center text-center">
        <div className="flex items-center gap-2 mb-6">
          <span className="font-semibold text-[17px] text-[#1d1d1f] tracking-tight">
            DurKutu
          </span>
        </div>
        
        <p className="text-[#86868b] text-[12px] max-w-md mb-8 leading-relaxed">
          {t.footer.desc}
        </p>
        
        <div className="text-[#86868b] text-[12px]">
          &copy; {new Date().getFullYear()} DurKutu. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
};

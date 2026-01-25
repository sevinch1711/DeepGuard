import React from 'react';
import { ShieldCheck, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../utils/translations';

// Removed Props interface as we no longer need navigation
const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className="w-full border-b border-cyber-700 bg-cyber-900/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="bg-cyber-accent/10 p-2 rounded-lg border border-cyber-accent/20">
              <ShieldCheck className="h-6 w-6 text-cyber-accent" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white font-mono block">
              {t('nav.brand').split('.')[0]}<span className="text-cyber-accent">.{t('nav.brand').split('.')[1]}</span>
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex items-center gap-2 bg-cyber-800/50 rounded-lg p-1 border border-cyber-700">
              <Globe className="w-4 h-4 text-gray-400 ml-1" />
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent text-sm text-gray-300 focus:outline-none cursor-pointer p-1 font-mono uppercase"
              >
                <option value="en" className="bg-cyber-900">EN</option>
                <option value="uz" className="bg-cyber-900">UZ</option>
                <option value="ru" className="bg-cyber-900">RU</option>
              </select>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-green-900/20 border border-green-500/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-mono text-green-400 whitespace-nowrap">{t('nav.systemActive')}</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
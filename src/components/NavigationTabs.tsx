import React from 'react';
import { User, FileText, Briefcase, BookOpen, Mail, Github, HelpCircle } from 'lucide-react';
import { colorThemes, AppLanguage } from '../data/profileData';

export type TabType = 'about' | 'resume' | 'works' | 'blog' | 'github' | 'docs' | 'contact';

interface NavigationTabsProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  themeColor: string;
  language?: AppLanguage;
}

export const NavigationTabs: React.FC<NavigationTabsProps> = ({
  activeTab,
  setActiveTab,
  themeColor,
  language = 'en',
}) => {
  const activeColor = colorThemes.find(c => c.id === themeColor)?.primary || '#10b981';

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'about', label: language === 'fr' ? 'À PROPOS' : 'ABOUT', icon: <User className="w-4 h-4 shrink-0" /> },
    { id: 'resume', label: language === 'fr' ? 'CV' : 'RESUME', icon: <FileText className="w-4 h-4 shrink-0" /> },
    { id: 'works', label: language === 'fr' ? 'PROJETS' : 'WORKS', icon: <Briefcase className="w-4 h-4 shrink-0" /> },
    { id: 'blog', label: 'BLOG', icon: <BookOpen className="w-4 h-4 shrink-0" /> },
    { id: 'github', label: 'GITHUB', icon: <Github className="w-4 h-4 shrink-0" /> },
    { id: 'docs', label: language === 'fr' ? 'DOCS' : 'DOCS Q&A', icon: <HelpCircle className="w-4 h-4 shrink-0" /> },
    { id: 'contact', label: 'CONTACT', icon: <Mail className="w-4 h-4 shrink-0" /> },
  ];

  return (
    <nav
      aria-label="Profile sections"
      className="w-full bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 px-3 sm:px-5 py-2.5 rounded-t-2xl flex items-center justify-start gap-1.5 sm:gap-2 overflow-x-auto"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[40px] flex items-center gap-1.5 sm:gap-2 py-2 px-3 sm:px-3.5 rounded-xl text-xs font-bold tracking-wider transition-all duration-200 whitespace-nowrap shrink-0 ${
              isActive
                ? 'text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
            }`}
            style={isActive ? { backgroundColor: activeColor } : {}}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

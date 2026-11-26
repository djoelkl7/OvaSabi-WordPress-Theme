import React, { useState } from 'react';
import { Sun, Moon, Printer, Edit3, Sparkles, Layers, Globe, SlidersHorizontal, X } from 'lucide-react';
import { colorThemes, AppLanguage } from '../data/profileData';
import { BackgroundStyle } from './BackgroundCanvas';

interface HeaderBarProps {
  themeColor: string;
  setThemeColor: (color: string) => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  backgroundStyle: BackgroundStyle;
  setBackgroundStyle: (style: BackgroundStyle) => void;
  language: AppLanguage;
  onToggleLanguage: (lang: AppLanguage) => void;
  onOpenEditProfile: () => void;
  onOpenPrintCV: () => void;
  onOpenThemeInfo: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  themeColor,
  setThemeColor,
  isDark,
  setIsDark,
  backgroundStyle,
  setBackgroundStyle,
  language,
  onToggleLanguage,
  onOpenEditProfile,
  onOpenPrintCV,
  onOpenThemeInfo,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeColor = colorThemes.find((c) => c.id === themeColor)?.primary || '#10b981';

  return (
    <header className="no-print w-full bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Zone: 1-line text wordmark */}
        <div className="flex items-center gap-2 shrink-0 min-w-0">
          <a
            href="#about"
            className="text-sm sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2 whitespace-nowrap"
          >
            <span className="w-8 h-8 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-black text-sm shadow-sm shrink-0">
              I
            </span>
            <span className="truncate">
              Idris O.Ahmed{' '}
              <span className="font-semibold" style={{ color: activeColor }}>
                CV
              </span>
            </span>
          </a>
        </div>

        {/* Center: Accent Color Palette Swatches (Desktop) */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 shrink-0">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium mr-1">Accent:</span>
          {colorThemes.map((c) => (
            <button
              key={c.id}
              onClick={() => setThemeColor(c.id)}
              title={c.name}
              aria-label={`Switch accent color to ${c.name}`}
              className={`w-4 h-4 rounded-full transition-transform ${
                themeColor === c.id
                  ? 'scale-125 ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 ring-slate-400 dark:ring-slate-300'
                  : 'hover:scale-110 opacity-80 hover:opacity-100'
              }`}
              style={{ backgroundColor: c.primary }}
            />
          ))}
        </div>

        {/* Right Zone: Controls & Primary Action */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Language Switcher (EN / FR) */}
          <button
            onClick={() => onToggleLanguage(language === 'en' ? 'fr' : 'en')}
            aria-label="Toggle language between English and French"
            title={language === 'en' ? 'Switch to Français (FR)' : 'Passer en Anglais (EN)'}
            className="flex items-center gap-1.5 px-2.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: activeColor }} />
            <span>{language.toUpperCase()}</span>
          </button>

          {/* Background Style Switcher (Desktop) */}
          <div className="hidden xl:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs">
            <Layers className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={backgroundStyle}
              onChange={(e) => setBackgroundStyle(e.target.value as BackgroundStyle)}
              aria-label="Select background effect"
              className="bg-transparent text-xs text-slate-700 dark:text-slate-300 font-medium focus:outline-none cursor-pointer"
            >
              <option value="particles" className="dark:bg-slate-900">Particles</option>
              <option value="gradient" className="dark:bg-slate-900">Gradient Mesh</option>
              <option value="stars" className="dark:bg-slate-900">Constellations</option>
              <option value="clean" className="dark:bg-slate-900">Clean Minimal</option>
            </select>
          </div>

          {/* Edit Profile Live Button */}
          <button
            onClick={onOpenEditProfile}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
            title="Edit profile, experience, education & skills"
            aria-label="Customize profile"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Customize</span>
          </button>

          {/* Print / Download CV Button */}
          <button
            onClick={onOpenPrintCV}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
            title="Preview and print clean CV"
            aria-label="Print CV"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Print CV</span>
          </button>

          {/* Dark / Light Mode Switch */}
          <button
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle dark mode"
            className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-lg transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Quick Controls Toggle (< lg) */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle appearance controls"
            className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <SlidersHorizontal className="w-4 h-4" />}
          </button>

          {/* Theme Docs & Features Info Button */}
          <button
            onClick={onOpenThemeInfo}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white rounded-lg shadow-sm transition-opacity hover:opacity-90 whitespace-nowrap"
            style={{ backgroundColor: activeColor }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Theme Info</span>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Expandable Appearance & Quick Actions Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Accent Swatches */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Accent:</span>
              <div className="flex items-center gap-2">
                {colorThemes.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setThemeColor(c.id)}
                    title={c.name}
                    aria-label={`Switch accent color to ${c.name}`}
                    className={`w-5 h-5 rounded-full transition-transform ${
                      themeColor === c.id
                        ? 'scale-110 ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 ring-slate-400'
                        : 'opacity-80'
                    }`}
                    style={{ backgroundColor: c.primary }}
                  />
                ))}
              </div>
            </div>

            {/* Background Selector */}
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs">
              <Layers className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={backgroundStyle}
                onChange={(e) => setBackgroundStyle(e.target.value as BackgroundStyle)}
                aria-label="Select background effect"
                className="bg-transparent text-xs text-slate-700 dark:text-slate-300 font-medium focus:outline-none"
              >
                <option value="particles" className="dark:bg-slate-900">Particles</option>
                <option value="gradient" className="dark:bg-slate-900">Gradient Mesh</option>
                <option value="stars" className="dark:bg-slate-900">Constellations</option>
                <option value="clean" className="dark:bg-slate-900">Clean Minimal</option>
              </select>
            </div>
          </div>

          <div className="flex sm:hidden items-center gap-2 pt-1">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPrintCV();
              }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print CV</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenThemeInfo();
              }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold text-white"
              style={{ backgroundColor: activeColor }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Theme Info</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

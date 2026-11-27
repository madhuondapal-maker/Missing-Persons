"use client";

import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import { Language } from "@/lib/translations";
import { Moon, Sun, Globe, AlertTriangle, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface NavbarProps {
  onReportClick: () => void;
  onSOSClick: () => void;
}

export default function Navbar({ onReportClick, onSOSClick }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const langs: { code: Language; label: string; flag: string }[] = [
    { code: "en", label: "English", flag: "🇮🇳" },
    { code: "hi", label: "हिंदी", flag: "🇮🇳" },
    { code: "bn", label: "বাংলা", flag: "🇮🇳" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 dark:bg-cyber-surface/95 bg-white/95 backdrop-blur-md border-b dark:border-cyber-cardBorder border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyber-primary to-cyber-secondary flex items-center justify-center shadow-neon flex-shrink-0">
              <span className="text-white font-black text-xs">SMD</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-black text-sm dark:text-cyber-primary text-light-primary leading-tight tracking-wide">
                SMART MISSING DIARY
              </div>
              <div className="text-[9px] dark:text-cyber-muted text-light-muted leading-tight">
                AI-Powered · National · India
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            <NavLink href="/">{t.nav.home}</NavLink>
            <button
              onClick={onReportClick}
              className="px-3 py-2 text-sm dark:text-cyber-muted text-light-muted hover:dark:text-cyber-primary hover:text-light-primary transition-colors rounded-md hover:dark:bg-cyber-card hover:bg-gray-100"
            >
              {t.nav.report}
            </button>
            <NavLink href="/search">{t.nav.search}</NavLink>
            <NavLink href="/social">{t.nav.social}</NavLink>
            <NavLink href="/about">{t.nav.about}</NavLink>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* SOS Button */}
            <button
              onClick={onSOSClick}
              className="hidden sm:flex items-center gap-1.5 bg-cyber-emergency/90 hover:bg-cyber-emergency text-white text-xs font-bold px-3 py-2 rounded-lg sos-pulse transition-all"
            >
              <AlertTriangle size={13} />
              <span className="hidden md:block">SOS</span>
            </button>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 p-2 dark:text-cyber-muted text-light-muted hover:dark:text-cyber-primary hover:text-light-primary transition-colors rounded-md hover:dark:bg-cyber-card hover:bg-gray-100"
              >
                <Globe size={16} />
                <span className="text-xs font-medium">{language.toUpperCase()}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-1 w-36 dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-lg shadow-xl z-50">
                  {langs.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLanguage(l.code);
                        setLangOpen(false);
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${
                        language === l.code
                          ? "dark:text-cyber-primary text-light-primary font-semibold"
                          : "dark:text-cyber-muted text-light-muted hover:dark:text-cyber-text hover:text-light-text"
                      } hover:dark:bg-cyber-surface hover:bg-gray-50`}
                    >
                      <span>{l.flag}</span>
                      <span>{l.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 dark:text-cyber-muted text-light-muted hover:dark:text-cyber-primary hover:text-light-primary transition-colors rounded-md hover:dark:bg-cyber-card hover:bg-gray-100"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Police Portal */}
            <Link
              href="/admin"
              className="hidden md:block text-xs dark:text-cyber-muted text-light-muted hover:dark:text-cyber-primary hover:text-light-primary border dark:border-cyber-cardBorder border-gray-200 px-3 py-2 rounded-lg transition-all hover:dark:border-cyber-primary hover:border-light-primary"
            >
              {t.nav.admin}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 dark:text-cyber-muted text-light-muted rounded-md"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden dark:bg-cyber-surface bg-white border-t dark:border-cyber-cardBorder border-gray-200 px-4 py-4 space-y-2">
          <MobileNavLink href="/" onClick={() => setMobileOpen(false)}>
            {t.nav.home}
          </MobileNavLink>
          <button
            onClick={() => { onReportClick(); setMobileOpen(false); }}
            className="w-full text-left px-3 py-2 text-sm dark:text-cyber-muted text-light-muted hover:dark:text-cyber-primary hover:text-light-primary rounded-md"
          >
            {t.nav.report}
          </button>
          <MobileNavLink href="/search" onClick={() => setMobileOpen(false)}>
            {t.nav.search}
          </MobileNavLink>
          <MobileNavLink href="/social" onClick={() => setMobileOpen(false)}>
            {t.nav.social}
          </MobileNavLink>
          <MobileNavLink href="/about" onClick={() => setMobileOpen(false)}>
            {t.nav.about}
          </MobileNavLink>
          <MobileNavLink href="/admin" onClick={() => setMobileOpen(false)}>
            {t.nav.admin}
          </MobileNavLink>
          <button
            onClick={() => { onSOSClick(); setMobileOpen(false); }}
            className="w-full flex items-center gap-2 bg-cyber-emergency text-white text-sm font-bold px-4 py-2.5 rounded-lg mt-2"
          >
            <AlertTriangle size={16} />
            {t.nav.emergencySos}
          </button>
        </div>
      )}
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="px-3 py-2 text-sm dark:text-cyber-muted text-light-muted hover:dark:text-cyber-primary hover:text-light-primary transition-colors rounded-md hover:dark:bg-cyber-card hover:bg-gray-100"
    >
      {children}
    </Link>
  );
}

function MobileNavLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block px-3 py-2 text-sm dark:text-cyber-muted text-light-muted hover:dark:text-cyber-primary hover:text-light-primary rounded-md"
    >
      {children}
    </Link>
  );
}

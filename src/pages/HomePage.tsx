import React from 'react';
import { Hero } from '../components/Hero';
import { AppMockup } from '../components/AppMockup';
import { Features } from '../components/Features';
import { Screenshots } from '../components/Screenshots';
import { PlatformCards } from '../components/PlatformCards';
import { FitSection } from '../components/FitSection';
import { SecuritySection } from '../components/SecuritySection';
import { FAQ } from '../components/FAQ';

interface HomePageProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ isDark, onToggleTheme }) => (
  <>
    <Hero
      onPlatformSelect={() =>
        document.getElementById('platforms')?.scrollIntoView({ behavior: 'smooth' })
      }
    />
    <AppMockup isDark={isDark} onToggleTheme={onToggleTheme} />
    <Features />
    <Screenshots />
    <PlatformCards id="platforms" />
    <FitSection />
    <SecuritySection />
    <FAQ />
  </>
);

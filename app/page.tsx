// Home page component
// Landing page with hero, features, pricing sections
// Displays the main marketing content for VidConnect

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { Features } from '@/components/sections/features';
import { Pricing } from '@/components/sections/pricing';

/**
 * Home page
 * Main landing page with:
 * - Fixed header with navigation
 * - Hero section with CTA
 * - Features showcase
 * - Pricing tiers
 * - Footer with links
 */
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Fixed header navigation */}
      <Header />

      {/* Main content with top padding for fixed header */}
      <div className="pt-16">
        {/* Hero section - main landing area */}
        <Hero />

        {/* Features section - showcase key features */}
        <Features />

        {/* Pricing section - display pricing tiers */}
        <Pricing />
      </div>

      {/* Footer with links and info */}
      <Footer />
    </main>
  );
}

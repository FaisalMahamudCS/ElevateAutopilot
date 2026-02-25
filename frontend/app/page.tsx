'use client';

import Header from '@/components/header';
import Hero from '@/components/hero';
import HowItWorks from '@/components/how-it-works';
import Features from '@/components/features';
import Pricing from '@/components/pricing';
import SocialProof from '@/components/social-proof';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <HowItWorks />
      <Features />
      <Pricing />
      <SocialProof />
      <Footer />
    </main>
  );
}

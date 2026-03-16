'use client';

import Navbar from './_components/Navbar';
import HeroSection from './_components/HeroSection';
import Footer from './_components/Footer';
import ChooseUs from './_components/ChooseUs';
import FeaturedProduct from './_components/FeaturedProduct';
import FloatingSettings from './_components/FloatingSettings';
import { FontProvider } from './_components/FontProvider';
import { LayoutProvider, useLayout, type SectionId } from './_components/LayoutProvider';
import { ThemeProvider } from './_components/ThemeProvider';
import { type ComponentType } from 'react';

const SECTION_COMPONENTS: Record<SectionId, ComponentType> = {
  hero: HeroSection,
  featured: FeaturedProduct,
  chooseUs: ChooseUs,
};

function DynamicSections() {
  const { order } = useLayout();
  return (
    <>
      {order.map((id) => {
        const Component = SECTION_COMPONENTS[id];
        return <Component key={id} />;
      })}
    </>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <LayoutProvider>
        <FontProvider>
          <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 dark:bg-stone-900 dark:text-stone-50 transition-colors duration-300">
            <Navbar />

            <main className="flex-grow">
              <DynamicSections />
            </main>
            <Footer />
            <FloatingSettings />
          </div>
        </FontProvider>
      </LayoutProvider>
    </ThemeProvider>
  );
}

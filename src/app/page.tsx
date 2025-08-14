import { Navbar } from '@/components/layout/navbar';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { FAQ } from '@/components/landing/faq';
import { CallToAction } from '@/components/landing/call-to-action';
import { Footer } from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#131313]">
      {/* <Navbar /> */}
      <Hero />

      {/* <Features />
      <FAQ />
      <CallToAction /> */}
      
      <Footer />
    </div>
  );
}
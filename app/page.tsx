import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import CollectionTracker from '@/components/CollectionTracker';
import Marketplace from '@/components/Marketplace';
import Trust from '@/components/Trust';
import Community from '@/components/Community';
import Waitlist from '@/components/Waitlist';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-[#080808] min-h-screen">
      <Navbar />
      <Hero />
      <Categories />
      <CollectionTracker />
      <Marketplace />
      <Trust />
      <Community />
      <Waitlist />
      <Footer />
    </main>
  );
}

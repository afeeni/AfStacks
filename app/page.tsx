import Hero from '@/components/Hero';
import Bio from '@/components/Bio';
import Gallery from '@/components/Gallery';
import Music from '@/components/Music';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Music />
      <Gallery />
      {/* <Bio /> */}
    </main>
  );
}

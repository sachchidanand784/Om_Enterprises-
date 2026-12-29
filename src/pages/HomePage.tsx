import { Hero } from '../components/home/Hero';
import { VideoShowcase } from '../components/home/VideoShowcase';
import { FeaturedCollections } from '../components/home/FeaturedCollections';
import { NewArrivals } from '../components/home/NewArrivals';
import { BrandStory } from '../components/home/BrandStory';
import { CuratedPicks } from '../components/home/CuratedPicks';
import { InstagramShowcase } from '../components/home/InstagramShowcase';
import { CustomerExperience } from '../components/home/CustomerExperience';
import { ContactSection } from '../components/home/ContactSection';

export function HomePage() {
  return (
    <main>
      <Hero />
      <VideoShowcase />
      <FeaturedCollections />
      <NewArrivals />
      <BrandStory />
      <CuratedPicks />
      <InstagramShowcase />
      <CustomerExperience />
      <ContactSection />
    </main>
  );
}

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Feed from '@/components/Feed';
import Directory from '@/components/Directory';
import Events from '@/components/Events';
import Profile from '@/components/Profile';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Feed />
      <Directory />
      <Events />
      <Profile />
      <Footer />
    </div>
  );
}

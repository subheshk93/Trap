import Header from "@/components/Header";
import Hero from "@/components/Hero";
import NewIn from "@/components/NewIn";
import LimitedPieces from "@/components/LimitedPieces";
import TrendingCategories from "@/components/TrendingCategories";
import Collections from "@/components/Collections";
import LimitedStocks from "@/components/LimitedStocks";
import Trending from "@/components/Trending";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <NewIn />
      <LimitedPieces />
      <TrendingCategories />
      <Collections variant="pink" />
      <LimitedStocks />
      <Trending />
      <Marquee />
      <Collections variant="dark" />
      <Footer />
    </main>
  );
}

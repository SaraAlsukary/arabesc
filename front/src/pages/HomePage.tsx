import { Hero } from "../components/Hero";
// import { NoticeCard } from "../components/NoticeCard";
// import { ReviewsSlider } from "../components/ReviewsSlider";
import { AboutSection } from "../components/AboutSection";
import { OpeningHours } from "../components/OpeningHours";

export function HomePage() {
  return (
    <>
      <Hero />
      {/* <NoticeCard />
      <ReviewsSlider /> */}
      <AboutSection />
      <OpeningHours />
    </>
  );
}

export default HomePage;

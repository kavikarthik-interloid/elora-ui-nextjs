import { Header } from "../layout/header/header";
import SiteFooter from "../layout/site-footer";
import AssessmentSection from "./assessment/assessment-section";
import ProductCollection from "./collection/product-collection";
import SleepFeature from "./feature/sleep-feature";
import FieldNotes from "./field-notes/field-notes";
import HeroSection from "./hero-section";
import HomeJournal from "./journal/home-journal";
import { MarqueeDemo } from "./marquee";
import EloraScience from "./our-science/elora-science";
import Subscription from "./subscription/subscription";

export default function Home() {
  return (
    <main className="">
      <Header overlay />
      <HeroSection />
      <MarqueeDemo />
      <AssessmentSection />
      <ProductCollection />
      <EloraScience />
      <SleepFeature />
      <HomeJournal />
      <FieldNotes />
      <Subscription />
      <SiteFooter />
    </main>
  );
}

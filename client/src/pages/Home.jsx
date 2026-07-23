import Hero from "../components/Hero";
import Stats from "../components/Stats";
import ProgramsSection from "../components/ProgramsSection";
import MembershipSection from "../components/MembershipSection";
import TestimonialsSection from "../components/TestimonialsSection";
import TrainerSection from "../components/TrainersSection";
import GallerySection from "../components/GallerySection";
import Testimonials from "../components/Testimonials";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ProgramsSection />
      <MembershipSection />
      <TestimonialsSection />
      <TrainerSection />
      <GallerySection />
      <Testimonials />
      <ContactSection />
      <Footer />
    </>
  );
}

export default Home;
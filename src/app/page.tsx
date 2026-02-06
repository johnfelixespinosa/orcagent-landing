import Nav from "@/components/nav";
import Hero from "@/components/hero";
import HowItWorks from "@/components/how-it-works";
import RolesGrid from "@/components/roles-grid";
import BeforeAfter from "@/components/before-after";
import FeaturesList from "@/components/features-list";
import QuickStart from "@/components/quick-start";
import FAQ from "@/components/faq";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <HowItWorks />
        <RolesGrid />
        <BeforeAfter />
        <FeaturesList />
        <QuickStart />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

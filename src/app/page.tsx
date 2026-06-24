import Section1Hero from "@/components/home/Section1Hero";
import Section2TrustBar from "@/components/home/Section2TrustBar";
import Section3FeaturedProducts from "@/components/home/Section3FeaturedProducts";
import Section4WhyChooseUs from "@/components/home/Section4WhyChooseUs";
import Section5Categories from "@/components/home/Section5Categories";
import Section6Story from "@/components/home/Section6Story";
import Section7Services from "@/components/home/Section7Services";
import Section8Statistics from "@/components/home/Section8Statistics";
import Section9Testimonials from "@/components/home/Section9Testimonials";
import Section10Showcase from "@/components/home/Section10Showcase";
import Section11Brands from "@/components/home/Section11Brands";
import Section12FAQ from "@/components/home/Section12FAQ";
import Section13Insights from "@/components/home/Section13Insights";
import Section14CTA from "@/components/home/Section14CTA";

export default function Home() {
  return (
    <div className="bg-[var(--surface-a)] text-white min-h-screen relative">
      <Section1Hero />
      <Section2TrustBar />
      <Section3FeaturedProducts />
      <Section4WhyChooseUs />
      <Section5Categories />
      <Section6Story />
      <Section7Services />
      <Section8Statistics />
      <Section9Testimonials />
      <Section10Showcase />
      <Section11Brands />
      <Section12FAQ />
      <Section13Insights />
      <Section14CTA />
    </div>
  );
}

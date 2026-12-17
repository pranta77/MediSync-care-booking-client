import Departments from "@/components/home/Departments";
import FeaturedSpecialists from "@/components/home/FeaturedSpecialists";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import TrustMetrics from "@/components/home/TrustMetrics";
import Image from "next/image";

export default function Home() {
  return (
    <>
  
    <Hero/>
    <FeaturedSpecialists/>
    <Departments/>
    <HowItWorks/>
    <TrustMetrics/>
    <Testimonials/>
  
    </>
  );
}

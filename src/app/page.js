import Departments from "@/components/home/Departments";
import FeaturedSpecialists from "@/components/home/FeaturedSpecialists";
import Hero from "@/components/home/Hero";
import Image from "next/image";

export default function Home() {
  return (
    <>
  
    <Hero/>
    <FeaturedSpecialists/>
    <Departments/>
  
    </>
  );
}

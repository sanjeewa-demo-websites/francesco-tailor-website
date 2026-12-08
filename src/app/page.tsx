import { HomeHero } from "@/components/home/home-hero";
import { HomeTrust } from "@/components/home/home-trust";
import { HomeServices } from "@/components/home/home-services";
import { HomeStudio } from "@/components/home/home-studio";
import { HomeProcess } from "@/components/home/home-process";
import { HomeWork } from "@/components/home/home-work";
import { HomeReputation } from "@/components/home/home-reputation";
import { HomePricing } from "@/components/home/home-pricing";
import { HomeFaq } from "@/components/home/home-faq";
import { HomeContact } from "@/components/home/home-contact";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeTrust />
      <HomeServices />
      <HomeStudio />
      <HomeProcess />
      <HomeWork />
      <HomeReputation />
      <HomePricing />
      <HomeFaq />
      <HomeContact />
    </>
  );
}

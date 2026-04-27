import Hero from "../components/Hero";
import HeroVideo from "../components/HeroVideo";
import ConceptSection from "../components/ConceptSection";
import NewsCards from "../components/NewsCards";
import ResourcesBanner from "../components/ResourcesBanner";
import ShowVote from "../components/ShowVote";
import Partners from "../components/Partners";
import VotesInformation from "../components/VotesInformation";

export default function Home() {
  return (
    <>
      <Hero />
      
      <ConceptSection />
      <HeroVideo />
      <VotesInformation/>
      <ShowVote />
      {/*
            <NewsCards />
      */}
      <Partners/>
    </>
  );
}
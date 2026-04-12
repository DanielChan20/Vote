import Hero from "../components/Hero";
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
      <VotesInformation/>
      <ShowVote />
      {/*
            <NewsCards />
      */}

      <Partners/>
    </>
  );
}

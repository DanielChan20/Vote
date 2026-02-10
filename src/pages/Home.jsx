import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ConceptSection from "../components/ConceptSection";
import NewsCards from "../components/NewsCards";
import ResourcesBanner from "../components/ResourcesBanner";
import Footer from "../components/Footer";
import ShowVote from "../components/ShowVote";


export default function Home() {
return (
<>
<Navbar />
<Hero />
<ConceptSection />
<ShowVote />
<NewsCards />
<ResourcesBanner />
<Footer />
</>
);
}
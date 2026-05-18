import Layout from './components/Layout';
import Home from './pages/Home';
import WhatWeDo from './pages/WhatWeDo';
import Events from './pages/Events';
import About from './pages/About';
import Votes from './pages/Votes';
import Contact from './pages/Contact';
import VotePage from './components/VotePage';
import ScrollToTop from './components/ScrollToTop';
import { BrowserRouter, Routes, Route } from "react-router-dom";
//import { supabase } from "./lib/supabase";


export default function AppRouter() {


  return (
    <BrowserRouter>
    <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/whatwedo" element={<Layout><WhatWeDo /></Layout>} />
        <Route path="/events" element={<Layout><Events /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/votes" element={<Layout><Votes /></Layout>} />
        <Route path="/votar/:id" element={<VotePage />} />
      </Routes>
    </BrowserRouter>
  );
}


import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import { ProductList } from "./components/ProjductList";
import { FeatureListening } from "./components/FeatureListening";
import { ProfileListing } from "./components/ProfileListing";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <ProfileListing/>
      <About />
      <Projects />
      <ProductList/>
      <FeatureListening/>
    </div>
  );
}

export default App;
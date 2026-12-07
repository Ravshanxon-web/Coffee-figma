import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Offer from "./components/Offer";
import Gallery from "./components/Gallery";
import News from "./components/News";
import LastPage from "./components/LastPage";

function App() {
  return (
    <div className="container">
      <Navbar />
      <Hero />
      <Offer />
      <Gallery />
      <News />
      <LastPage />
    </div>
  );
}

export default App;
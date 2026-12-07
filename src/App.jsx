
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Offer from "./components/Offer";
import Gallery from "./components/Gallery";
import LastPage from "./components/LastPage";

function App() {
  return (
    <div className="container">
      <Navbar />
      <Hero />
      <Offer />
      <Gallery />
      <LastPage />
    </div>
  );
}

export default App;

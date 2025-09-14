import "./App.css";
import AppBanner from "./Components/AppBanner";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import Services from "./Components/Services";
import WhereToBuy from "./Components/WhereToBuy";

function App() {
  return (
    <>
      <div className="overflow-x-hidden ">
        <Hero />
        <Services />
        <WhereToBuy />
        <AppBanner/>
        <Footer/>
      </div>
    </>
  );
}

export default App;

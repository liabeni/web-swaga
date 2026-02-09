import { Header } from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import { MentorSearch } from "./components/MentorSearch/MentorSearch";
import { HowItWorks } from "./components/HowItWorks/HowItWorks";
import { Faq } from "./components/Faq/Faq";
import { Footer } from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MentorSearch />
        <HowItWorks />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

export default App;

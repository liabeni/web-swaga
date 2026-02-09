import { Header } from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import { MentorSearch } from "./components/MentorSearch/MentorSearch";
import { HowItWorks } from "./components/HowItWorks/HowItWorks";
import { Faq } from "./components/Faq/Faq";
import { Footer } from "./components/Footer/Footer";
import { RequestsBoard } from "./components/RequestsBoard/RequestsBoard";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MentorSearch />
        <HowItWorks />

        <RequestsBoard />

        <Faq />
      </main>
      <Footer />
    </>
  );
}
export default App;

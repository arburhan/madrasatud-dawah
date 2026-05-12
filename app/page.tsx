import Navbar from "./components/Navbar";
import HomeContent from "./components/home";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen pt-16">
        <HomeContent />
        <Footer />
      </main>
    </>
  );
}

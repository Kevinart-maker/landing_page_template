import Navbar from "./components/layout/Navbar";
import Header from "./components/layout/Header";
import ProjectSlider from "./components/layout/ProjectSlider";
import About from "./components/layout/About";
import Benefit from './components/layout/Benefit';

export default function Home() {
  return (
    <main className="bg-[var(--background)] pb-[5rem]">
      <Navbar />

      <div className='flex flex-col'>
        <Header />
        <ProjectSlider />

        <About />
        <Benefit />
      </div>


    </main>
  );
}
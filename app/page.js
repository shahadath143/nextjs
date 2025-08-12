import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectCard from "./components/ProjectCard";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
export default function Home() {
  return (
     <div>
      <Navbar/>
      <Hero/>
      <About/>
      <ProjectCard/>
      
      <Projects/>
      <Contact/>

     </div>
  );
}

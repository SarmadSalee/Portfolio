import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { AILab } from "@/components/sections/AILab";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { Testimonials } from "@/components/sections/Testimonials";
import { CurrentlyBuilding } from "@/components/sections/CurrentlyBuilding";
import { Contact } from "@/components/sections/Contact";
import { ToolSearch } from "@/components/tools/ToolSearch";
import { FeaturedTools } from "@/components/tools/FeaturedTools";
import { FeaturedBlog } from "@/components/blog/FeaturedBlog";
import { Categories } from "@/components/categories/Categories";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <AILab />
      <Services />
      <Experience />
      <Testimonials />
      <CurrentlyBuilding />
      <Contact />
      <ToolSearch />
      <FeaturedTools />
      <FeaturedBlog />
      <Categories />
    </>
  );
}

import { TrendingUp, Target, Zap, ArrowRight } from "lucide-react";
import { useState } from "react";
import { ProjectDetailModal } from "./ui/ProjectDetailModal";

interface ProjectItem {
  image: string;
  title: string;
  summary: string;
  description: string;
  link: string;
  url: string; // Add the missing 'url' property
  techStack?: string[]; // Add techStack property
}

const WebProjects = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const openModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const benefits: ProjectItem[] = [
    {
      image: "/img/projects/nascosales.png",
      title: "Nasco Sales",
      summary: "",
      description: "",
      link: "https://nascosales.com/",
      url: "#",
      techStack: ["React", "Tailwind CSS", "TypeScript"]
    },
    {
      image: "/img/projects/stingercommercial.png",
      title: "Stinger Commercial",
      summary: "",
      description: "",
      link: "https://stingercommercial.com/",
      url: "#",
      techStack: ["React", "Tailwind CSS", "TypeScript"]
    },
    {
      image: "/img/projects/verticalventures.png",
      title: "Certical Ventures",
      summary: "",
      description: "", 
      link: "https://verticalventures.com/",
      url: "#",
      techStack: ["React", "Tailwind CSS", "TypeScript"]
    },
    {
      image: "/img/projects/hionly.jpg",
      title: "Aid Lokal",
      summary: "",
      description: "",
      link: "https://hawaiisonly.org/",
      url: "#",
      techStack: ["React", "Tailwind CSS", "TypeScript"]
    },
    {
      image: "/img/projects/impactchangehawaii.jpg",
      title: "FLH",
      summary: "",
      description: "",
      link: "https://impactchangehawaii.com/",
      url: "#",
      techStack: ["React", "Tailwind CSS", "TypeScript"]
    },
    {
      image: "/img/projects/pacificdreams.png",
      title: "Inventrix",
      summary: "",
      description: "",
      link: "https://pacificdreamscapes.com/",
      url: "#",
      techStack: ["img/tools/wordpress-plugin.png", "img/tools/js.png"]
    }
  ];

  return (
    <section id="benefits" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h4 className="text-2xl sm:text-xl md:text-2xl font-bold text-foreground mb-4">
            Site Projects
          </h4>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {benefits.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              className="group flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex aspect-[3/2] overflow-clip rounded-xl">
                  <div className="flex-1">
                    <div className="relative h-full w-full origin-bottom transition duration-300 group-hover:scale-105">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}

          <div className="col-span-3 text-center mt-8">
            <a
              href="https://drive.google.com/file/d/1drK1Y4heZ9G4msPmGZShdSGTMWk2lMMl/view?usp=sharing"  
              target="_blank"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              View Websites Projects
              <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
      {selectedProject && (
        <ProjectDetailModal
          isOpen={isModalOpen}
          onClose={closeModal}
          item={selectedProject}
        />
      )}
    </section>
  );
};

export default WebProjects;
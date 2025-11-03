import ProjectCard from "@/components/ProjectCard";
import projectImage1 from '@assets/generated_images/Creative_coding_project_preview_7bd78042.png';
import projectImage2 from '@assets/generated_images/Web_development_project_preview_80980484.png';
import projectImage3 from '@assets/generated_images/Creative_design_project_preview_6cbc3b23.png';

export default function Projects() {
  // CONTENT: Replace these placeholder projects with your actual projects
  // TODO: Remove mock data and add real project information
  const projects = [
    {
      title: "Creative Coding Experiment",
      description: "An exploration of generative art using JavaScript and creative coding techniques. Playing with algorithms to create visual narratives.",
      image: projectImage1,
      tags: ["JavaScript", "p5.js", "Creative"],
    },
    {
      title: "Modern Web Dashboard",
      description: "A clean, responsive dashboard interface built with Next.js. Exploring modern web development patterns and user experience design.",
      image: projectImage2,
      tags: ["Next.js", "React", "Tailwind"],
    },
    {
      title: "Video Editing Portfolio",
      description: "Collection of video editing projects and motion graphics experiments. Learning the art of visual storytelling through editing.",
      image: projectImage3,
      tags: ["After Effects", "Premiere", "Design"],
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 fade-in-up">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experiments, prototypes, and creative explorations. Each one a step forward.
          </p>
        </div>

        {/* Projects Grid - CONTENT: Modify projects array above */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>

        {/* Placeholder Message */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground text-sm italic">
            More projects coming soon. Building slowly, but building surely.
          </p>
        </div>
      </div>
    </div>
  );
}

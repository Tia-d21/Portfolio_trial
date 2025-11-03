import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Projects() {
  // CONTENT: Your GitHub projects - fetched from Tia-d21
  const projects = [
    {
      title: "Movie Streaming Service",
      description: "Final internship project - A full-featured movie streaming platform built with modern web technologies. Includes user authentication, video streaming, and content management.",
      githubUrl: "https://github.com/Tia-d21/movie-streaming-service",
      tags: ["Web Development", "Full Stack", "Internship Project"],
      language: "JavaScript"
    },
    {
      title: "Backend API Service",
      description: "TypeScript-based backend service with RESTful API architecture. Features include task CRUD operations, authentication, and database integration. Deployed and production-ready.",
      githubUrl: "https://github.com/Tia-d21/backend",
      liveUrl: "https://backend-beta-lake-21.vercel.app",
      tags: ["TypeScript", "Node.js", "API"],
      language: "TypeScript"
    },
    {
      title: "Message App",
      description: "A real-time messaging application built with Flutter. Features include chat functionality, user presence, and cross-platform support for mobile devices.",
      githubUrl: "https://github.com/Tia-d21/message_app",
      tags: ["Flutter", "Mobile", "Chat"],
      language: "Dart"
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
            Building, learning, experimenting. Each project is a step in my journey.
          </p>
          <div className="mt-6">
            <a
              href="https://github.com/Tia-d21"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
              data-testid="link-github-profile"
            >
              <Github className="w-5 h-5" />
              <span>View all on GitHub</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-card rounded-md p-6 border border-glass-border transition-all duration-300 hover:scale-[1.02] hover:gold-glow group fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`card-project-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Github className="w-6 h-6 text-primary" />
                </div>
                {project.language && (
                  <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground border border-border">
                    {project.language}
                  </span>
                )}
              </div>

              {/* Project Content */}
              <h3 className="font-serif text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                    data-testid={`tag-${tag.toLowerCase()}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-auto pt-4 border-t border-border/50">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  asChild
                  data-testid={`button-view-code-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </a>
                </Button>
                {project.liveUrl && (
                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1"
                    asChild
                    data-testid={`button-view-live-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live
                    </a>
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground text-sm italic">
            More projects in development. Building slowly, but building surely.
          </p>
        </div>
      </div>
    </div>
  );
}

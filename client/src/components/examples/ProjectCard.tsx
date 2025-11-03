import ProjectCard from '../ProjectCard';
import projectImage from '@assets/generated_images/Creative_coding_project_preview_7bd78042.png';

export default function ProjectCardExample() {
  return (
    <div className="max-w-md p-4">
      <ProjectCard
        title="Creative Coding Project"
        description="An experimental digital art piece exploring generative algorithms and visual storytelling."
        image={projectImage}
        tags={["JavaScript", "p5.js", "Creative"]}
      />
    </div>
  );
}

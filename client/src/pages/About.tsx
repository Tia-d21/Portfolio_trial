import SkillBadge from "@/components/SkillBadge";

export default function About() {
  // CONTENT: Update these arrays to modify skills displayed
  const webBackendSkills = [
    "HTML", "CSS", "JavaScript", "Node.js", "Next.js", "PostgreSQL", "Prisma", "Firebase"
  ];
  
  const mobileSkills = ["Flutter"];
  
  const creativeSkills = ["Photoshop (basic)", "After Effects (basic)"];

  return (
    <div className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header with Profile Image */}
        <div className="text-center mb-16 fade-in-up">
          {/* CONTENT: Replace this placeholder div with your actual profile image */}
          <div className="w-32 h-32 rounded-full mx-auto mb-6 glass-card border-2 border-primary/30 overflow-hidden flex items-center justify-center">
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <span className="text-4xl text-primary/60">T</span>
            </div>
            {/* TODO: Add your profile image here:
            <img 
              src="/path-to-your-image.jpg" 
              alt="Tiya profile" 
              className="w-full h-full object-cover"
            />
            */}
          </div>
          
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Learning through practice, one step at a time.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Journey Section - CONTENT: Edit this text */}
          <div className="glass-card p-8 rounded-md border border-glass-border fade-in-up">
            <h2 className="font-serif text-2xl font-semibold text-primary mb-4">
              My Journey
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              Hi, I'm Tiya — a Computer Science student graduating in June 2026. 
              I'm currently in the phase of learning, experimenting, and finding where 
              I fit in tech and creativity.
            </p>
            <br />
            <p className="text-foreground/80 leading-relaxed">
              I explore coding, video editing, design, and digital creation, step by step. 
              I don't rush my path — I build slowly, intentionally, and honestly.
            </p>
            <br />
            <p className="text-foreground/80 leading-relaxed italic">
              Work in progress. Dream in motion. Watch this space.
            </p>
          </div>

          {/* Background Section - CONTENT: Edit this text */}
          <div className="glass-card p-8 rounded-md border border-glass-border fade-in-up">
            <h2 className="font-serif text-2xl font-semibold text-primary mb-4">
              Background
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              I focus on learning through practice — building small projects, improving my 
              creative skills, experimenting with tools, and slowly growing my confidence in tech.
            </p>
            <br />
            <p className="text-foreground/80 leading-relaxed">
              I enjoy exploring video editing, creative coding, and digital design, while still 
              figuring out my exact lane. I believe growth is a journey, not a race.
            </p>
          </div>
        </div>

        {/* Values Section - CONTENT: Edit this text */}
        <div className="glass-card p-8 rounded-md border border-glass-border mb-16 fade-in-up">
          <h2 className="font-serif text-2xl font-semibold text-primary mb-4 text-center">
            Values
          </h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-primary text-xl">⚡</span>
              </div>
              <h3 className="font-semibold mb-2">Intentional Growth</h3>
              <p className="text-sm text-muted-foreground">
                Building skills deliberately, not desperately
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-primary text-xl">✨</span>
              </div>
              <h3 className="font-semibold mb-2">Creative Expression</h3>
              <p className="text-sm text-muted-foreground">
                Merging tech with artistic exploration
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-primary text-xl">🌱</span>
              </div>
              <h3 className="font-semibold mb-2">Honest Process</h3>
              <p className="text-sm text-muted-foreground">
                Embracing the learning journey openly
              </p>
            </div>
          </div>
        </div>

        {/* Skills Section - CONTENT: Modify skills arrays at top of file */}
        <div className="fade-in-up">
          <h2 className="font-serif text-3xl font-semibold text-center mb-8">
            <span className="gradient-text">Skills & Tools</span>
          </h2>

          {/* Web & Backend */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground/90 mb-4">
              Web & Backend
            </h3>
            <div className="flex flex-wrap gap-3">
              {webBackendSkills.map((skill) => (
                <SkillBadge key={skill} skill={skill} />
              ))}
            </div>
          </div>

          {/* Mobile */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground/90 mb-4">
              Mobile
            </h3>
            <div className="flex flex-wrap gap-3">
              {mobileSkills.map((skill) => (
                <SkillBadge key={skill} skill={skill} />
              ))}
            </div>
          </div>

          {/* Creative */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground/90 mb-4">
              Creative
            </h3>
            <div className="flex flex-wrap gap-3">
              {creativeSkills.map((skill) => (
                <SkillBadge key={skill} skill={skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

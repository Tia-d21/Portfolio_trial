import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-6">
      <div className="max-w-4xl mx-auto text-center fade-in-up">
        {/* Main Headline with Glow Animation */}
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 pulse-glow">
          <span className="gradient-text">Shaping the Future</span>
          <br />
          <span className="text-foreground/90">Slowly</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-foreground/70 font-light mb-8 max-w-2xl mx-auto">
          Work in progress. Dream in motion.
        </p>

        {/* Short Intro */}
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Hi, I'm <span className="text-primary font-medium">Tiya</span> — a Computer Science student 
          exploring the intersection of code, creativity, and design. I build slowly, intentionally, 
          and honestly.
        </p>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-primary" data-testid="icon-scroll" />
        </div>
      </div>

      {/* Background Gradient Effect */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-chart-2/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-chart-3/5 rounded-full blur-3xl" />
      </div>
    </section>
  );
}

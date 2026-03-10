import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Yoga meditation in nature"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <p
          className="mb-4 text-sm uppercase tracking-[0.3em] text-gold-light font-body font-medium opacity-0 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          Yognamaste Academy
        </p>
        <h1
          className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          A New Journey Begins
        </h1>
        <p
          className="text-base md:text-lg text-primary-foreground/80 font-body leading-relaxed max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          An aesthetic sanctuary for holistic healing, yoga wisdom, and
          therapeutic learning. Cultivate your practice, explore ancient
          sciences, and guide others with intention.
        </p>
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.8s" }}
        >
          <a
            href="#programs"
            className="rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-accent-foreground hover:opacity-90 transition-opacity shadow-lg"
            style={{ boxShadow: "var(--shadow-gold)" }}
          >
            Explore Programs
          </a>
          <a
            href="#join"
            className="rounded-lg border-2 border-primary-foreground/30 px-8 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
          >
            Join the Journey
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;

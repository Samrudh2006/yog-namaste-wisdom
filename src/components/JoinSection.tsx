const JoinSection = () => {
  return (
    <section id="join" className="section-padding bg-background">
      <div className="container-narrow text-center max-w-2xl mx-auto">
        <div className="gold-accent-line mx-auto mb-6" />
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
          Start Your Healing Journey
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-10">
          Whether you seek personal transformation or wish to become a
          professional healing practitioner, Yognamaste Academy provides the
          knowledge and support to guide your path.
        </p>
        <a
          href="#contact"
          className="inline-block rounded-lg px-10 py-4 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          style={{
            background: "var(--gradient-gold)",
            boxShadow: "var(--shadow-gold)",
          }}
        >
          Apply for the Next Batch
        </a>
      </div>
    </section>
  );
};

export default JoinSection;

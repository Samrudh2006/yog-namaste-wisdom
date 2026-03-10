import mandala from "@/assets/vedic-mandala.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <img
                src={mandala}
                alt="Vedic mandala sacred geometry"
                className="w-full h-[400px] object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-accent/20 -z-10" />
          </div>

          {/* Text */}
          <div>
            <div className="gold-accent-line mb-6" />
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
              Ancient Wisdom for Modern Healing
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Yognamaste Academy blends traditional Vedic knowledge with
              practical healing techniques. Our programs focus on therapeutic
              acupressure, yoga therapy, mudra science, and mantra healing.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We guide students through a journey of self-healing, spiritual
              awareness, and professional therapeutic training rooted in ancient
              Indian wisdom.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import { Leaf, Hand, Sparkles, Music, Sun } from "lucide-react";
import acupressureKit from "@/assets/acupressure-kit.jpg";
import acupressureTherapy from "@/assets/acupressure-therapy.jpg";
import shankhMudra from "@/assets/shankh-mudra.jpg";
import vedicMandala from "@/assets/vedic-mandala.jpg";
import community from "@/assets/community.jpg";

const programs = [
  {
    icon: Leaf,
    title: "Therapeutic Acupressure",
    description:
      "A 1-month professional certification course designed for beginners and practitioners.",
    features: [
      "Live online classes",
      "Free Acu Kit for practice",
      "Step-by-step therapeutic training",
      "Lifetime support and guidance",
    ],
    image: acupressureKit,
    note: "Ideal for those wanting to learn natural healing methods.",
  },
  {
    icon: Hand,
    title: "Acupressure Therapy Training",
    description:
      "Comprehensive professional training covering pressure point therapy and practical healing.",
    features: [
      "Pressure point therapy",
      "Practical healing techniques",
      "Student feedback sessions",
      "Regular new batches",
    ],
    image: acupressureTherapy,
    note: "Hands-on knowledge to apply acupressure for holistic wellness.",
  },
  {
    icon: Sparkles,
    title: "Yoga & Mudra Therapy",
    description:
      "Learn specialized yoga therapy techniques including powerful mudras like Shankh Mudra.",
    features: [
      "Helps improve throat health",
      "Supports speech clarity",
      "Traditionally used for stammering",
      "Therapeutic impact of mudra science",
    ],
    image: shankhMudra,
    note: "Explore the healing power of ancient hand gestures.",
  },
  {
    icon: Music,
    title: "Mantra Science",
    description:
      "A unique program exploring the science behind sacred mantras — Mantra Ka Vigyan.",
    features: [
      "Vibrational healing through mantra",
      "Spiritual therapy practices",
      "Ancient Vedic sound science",
    ],
    image: vedicMandala,
    note: "Bridging spiritual wisdom and practical healing methods.",
  },
  {
    icon: Sun,
    title: "Spiritual & Vedic Wisdom",
    description:
      "Explore deeper spiritual knowledge including the traditional 8 Praharas of Vedic time.",
    features: [
      "Vedic lifestyle practices",
      "Spiritual healing journeys",
      "Conscious daily living",
    ],
    image: community,
    note: "The eight divisions of the day in Vedic philosophy.",
  },
];

const ProgramsSection = () => {
  return (
    <section id="programs" className="section-padding" style={{ background: "var(--gradient-cream)" }}>
      <div className="container-narrow">
        <div className="text-center mb-16">
          <div className="gold-accent-line mx-auto mb-6" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Programs Offered
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Discover our comprehensive range of holistic healing and spiritual
            development programs.
          </p>
        </div>

        <div className="space-y-8">
          {programs.map((program, i) => {
            const Icon = program.icon;
            const isReversed = i % 2 === 1;
            return (
              <div
                key={program.title}
                className="glass-card overflow-hidden"
              >
                <div
                  className={`grid md:grid-cols-2 ${
                    isReversed ? "md:direction-rtl" : ""
                  }`}
                >
                  <div className={`${isReversed ? "md:order-2" : ""}`}>
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-64 md:h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div
                    className={`p-8 lg:p-10 flex flex-col justify-center ${
                      isReversed ? "md:order-1" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sage-light">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-heading text-xl font-bold text-foreground">
                        {program.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {program.description}
                    </p>
                    <ul className="space-y-2 mb-4">
                      {program.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 text-sm text-foreground/80"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-muted-foreground italic">
                      {program.note}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;

import { MapPin, Youtube, Instagram } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding" style={{ background: "var(--gradient-cream)" }}>
      <div className="container-narrow">
        <div className="text-center mb-12">
          <div className="gold-accent-line mx-auto mb-6" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get in Touch
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Address */}
          <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sage-light">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Visit Us
              </h3>
            </div>
            <address className="not-italic text-muted-foreground leading-relaxed text-sm">
              Divyapunj Shalom<br />
              Block C 103, Chandkheda<br />
              Near Kadinagrik Bank<br />
              Ahmedabad, Gujarat 382424<br />
              India
            </address>
          </div>

          {/* YouTube & Social */}
          <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sage-light">
                <Youtube className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Follow Us
              </h3>
            </div>
            <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
              Watch mudra demonstrations, mantra science sessions, healing
              tutorials, and spiritual teachings on our YouTube channel.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.youtube.com/@YogNamasteBharat"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-primary hover:text-sage-dark transition-colors"
              >
                <Youtube className="h-4 w-4" />
                YogNamaste Bharat
              </a>
              <a
                href="https://www.instagram.com/yognamasteacademy"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-primary hover:text-sage-dark transition-colors"
              >
                <Instagram className="h-4 w-4" />
                @yognamasteacademy
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

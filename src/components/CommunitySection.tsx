import communityImg from "@/assets/community.jpg";

const CommunitySection = () => {
  return (
    <section id="community" className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={communityImg}
          alt="Community of healers"
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-sage-dark/85" />
      </div>

      <div className="relative section-padding">
        <div className="container-narrow text-center max-w-3xl mx-auto">
          <div className="gold-accent-line mx-auto mb-6" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            A Community of Conscious Healers
          </h2>
          <p className="text-primary-foreground/80 leading-relaxed mb-4">
            At Yognamaste Academy, students become part of a growing community
            dedicated to holistic healing, yoga therapy, and spiritual wisdom.
          </p>
          <p className="text-primary-foreground/80 leading-relaxed">
            Members receive mentorship, continuous guidance, and access to
            learning resources beyond the course duration.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;

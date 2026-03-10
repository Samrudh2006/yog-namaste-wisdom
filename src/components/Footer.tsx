import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-sage-dark px-4 py-10 text-center">
      <div className="container-narrow flex flex-col items-center gap-4">
        <img src={logo} alt="Yognamaste Academy" className="h-12 w-12 opacity-80" />
        <p className="text-primary-foreground/70 text-sm">
          © {new Date().getFullYear()} Yognamaste Academy. All rights reserved.
        </p>
        <p className="text-primary-foreground/50 text-xs">
          Ancient wisdom • Holistic healing • Conscious living
        </p>
      </div>
    </footer>
  );
};

export default Footer;

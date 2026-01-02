import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo />
          <p className="text-muted-foreground text-sm text-center sm:text-right">
            © {new Date().getFullYear()} DigitalPulse Academy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

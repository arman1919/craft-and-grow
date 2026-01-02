import Logo from "./Logo";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container py-3 px-4 flex items-center justify-between">
        <Logo />
        <Button variant="outline" size="sm">
          Join Now
        </Button>
      </div>
    </header>
  );
};

export default Header;

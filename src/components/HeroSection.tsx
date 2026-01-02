import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "lucide-react";
import instructorImg from "@/assets/instructor.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen py-8 px-4 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="container relative z-10">
        {/* Mobile: Image first, then content */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          
          {/* Mobile image - shows first on mobile */}
          <div className="lg:hidden w-full max-w-sm mx-auto">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
              <img 
                src={instructorImg} 
                alt="Marketing Expert" 
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight mb-4">
              <span className="text-foreground">Master </span>
              <span className="text-gradient">Digital Marketing</span>
              <span className="text-foreground"> from Zero to Pro</span>
            </h1>
            
            <p className="text-muted-foreground text-base sm:text-lg mb-6 max-w-xl mx-auto lg:mx-0">
              After 7 years in the industry, working with 100+ clients and countless lessons learned, 
              I'm sharing everything you need to thrive in digital marketing.
            </p>

            <p className="text-primary font-semibold text-sm sm:text-base mb-6">
              Join for FREE and transform your career
            </p>

            {/* Signup Form */}
            <form className="space-y-3 max-w-md mx-auto lg:mx-0">
              <Input 
                type="text" 
                placeholder="Your first name" 
              />
              <Input 
                type="email" 
                placeholder="Your best email" 
              />
              <Button variant="hero" size="xl" className="w-full">
                I Want to Join
              </Button>
            </form>

            <div className="flex items-center justify-center lg:justify-start gap-2 mt-4 text-muted-foreground text-sm">
              <Calendar className="w-4 h-4 text-primary" />
              <span>January 15th at 7pm EST</span>
            </div>
          </div>

          {/* Desktop image - hidden on mobile */}
          <div className="hidden lg:block flex-1 max-w-md xl:max-w-lg">
            <div className="relative animate-float">
              <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl" />
              <img 
                src={instructorImg} 
                alt="Marketing Expert" 
                className="relative w-full h-auto rounded-2xl glow-soft"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

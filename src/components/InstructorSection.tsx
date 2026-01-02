import instructorImg from "@/assets/instructor.jpg";

const InstructorSection = () => {
  return (
    <section className="py-16 md:py-24 px-4 bg-card">
      <div className="container">
        <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-center mb-12">
          Who You'll <span className="text-gradient">Learn From</span>
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 max-w-4xl mx-auto">
          <div className="w-full max-w-xs md:max-w-sm">
            <div className="relative">
              <div className="absolute -inset-2 bg-primary/20 rounded-2xl blur-xl" />
              <img 
                src={instructorImg} 
                alt="Alex Rivera - Digital Marketing Expert" 
                className="relative w-full rounded-2xl"
              />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h3 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">
              Alex Rivera
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Alex had a start that's probably a lot like yours. Self-taught, chasing clients alone, 
              and conquering his space one post at a time.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              He founded <span className="text-primary font-semibold">DigitalPulse Academy</span> and 
              his courses have helped thousands of students and generated tons of content.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Now, he's opening his playbook and showing everything you need to become 
              a sought-after professional in the digital marketing world.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstructorSection;

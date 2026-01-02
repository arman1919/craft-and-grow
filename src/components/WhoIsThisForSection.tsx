const audiences = [
  {
    number: "01",
    title: "Beginners",
    description: "You're a beginner and want to start the right way in the digital marketing profession."
  },
  {
    number: "02",
    title: "Professionals",
    description: "You already work in marketing but want to improve your processes and leverage your results."
  },
  {
    number: "03",
    title: "Ambitious Marketers",
    description: "You want to differentiate yourself in the market and increase your value as a recognized professional."
  }
];

const WhoIsThisForSection = () => {
  return (
    <section className="py-16 md:py-24 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background pointer-events-none" />
      
      <div className="container relative z-10">
        <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-center mb-4">
          This Event is <span className="text-gradient">Mandatory</span> For Those Who
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Whether you're just starting out or looking to level up, this is for you
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {audiences.map((audience, index) => (
            <div 
              key={index}
              className="relative p-8 rounded-2xl bg-gradient-card border border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <span className="font-display font-black text-6xl md:text-7xl text-primary/20 absolute top-4 left-6 group-hover:text-primary/40 transition-colors duration-300">
                {audience.number}
              </span>
              <div className="relative pt-12">
                <h3 className="font-display font-bold text-xl text-foreground mb-3">
                  {audience.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {audience.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoIsThisForSection;

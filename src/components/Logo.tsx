const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="relative w-10 h-10 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-primary rounded-lg rotate-45 opacity-80"></div>
        <span className="relative text-primary-foreground font-display font-black text-xl z-10">D</span>
      </div>
      <div className="font-display">
        <span className="text-foreground font-bold text-lg md:text-xl tracking-tight">Digital</span>
        <span className="text-gradient font-black text-lg md:text-xl tracking-tight">Pulse</span>
      </div>
    </div>
  );
};

export default Logo;

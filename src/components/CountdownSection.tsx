import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const CountdownSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 11);
    targetDate.setHours(19, 0, 0, 0);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Minutes" },
    { value: timeLeft.seconds, label: "Seconds" }
  ];

  return (
    <section className="py-16 md:py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="container relative z-10 text-center">
        <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl mb-8">
          The Event Starts In...
        </h2>

        <div className="flex justify-center gap-3 sm:gap-6 mb-10">
          {timeBlocks.map((block, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-xl bg-secondary border border-border flex items-center justify-center mb-2 glow-soft">
                <span className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-gradient">
                  {String(block.value).padStart(2, '0')}
                </span>
              </div>
              <span className="text-muted-foreground text-xs sm:text-sm font-medium uppercase tracking-wider">
                {block.label}
              </span>
            </div>
          ))}
        </div>

        <Button variant="hero" size="xl">
          I Want to Join
        </Button>
      </div>
    </section>
  );
};

export default CountdownSection;

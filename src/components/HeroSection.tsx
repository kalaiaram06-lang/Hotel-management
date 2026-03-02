import heroBg from "@/assets/hero-bg.jpg";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Royal Palm Residency luxury hotel exterior" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-4 animate-fade-in">
          Welcome to
        </p>
        <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-6 animate-fade-in-up leading-tight">
          Royal Palm Residency
        </h1>
        <div className="w-24 h-0.5 bg-gold mx-auto mb-6 animate-fade-in" />
        <p className="text-primary-foreground/80 text-lg md:text-xl font-body font-light mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Experience Comfort & Luxury
        </p>
        <a href="#booking">
          <Button variant="gold" size="lg" className="text-base px-10 py-6 rounded-full uppercase tracking-wider animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            Book Now
          </Button>
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gold/50 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 bg-gold rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

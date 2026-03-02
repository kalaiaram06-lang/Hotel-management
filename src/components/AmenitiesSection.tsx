import { Wifi, UtensilsCrossed, Waves, Dumbbell, Building2, ConciergeBell } from "lucide-react";

const amenities = [
  { icon: Wifi, label: "Free WiFi" },
  { icon: UtensilsCrossed, label: "Restaurant" },
  { icon: Waves, label: "Swimming Pool" },
  { icon: Dumbbell, label: "Gym" },
  { icon: Building2, label: "Conference Hall" },
  { icon: ConciergeBell, label: "Room Service" },
];

const AmenitiesSection = () => {
  return (
    <section id="amenities" className="py-24 bg-navy relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-3">What We Offer</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Hotel Amenities
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {amenities.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-4 p-8 rounded-2xl border border-gold/10 hover:border-gold/30 bg-primary-foreground/5 hover:bg-primary-foreground/10 transition-all duration-500 group"
            >
              <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                <item.icon className="w-6 h-6 text-gold" />
              </div>
              <span className="text-primary-foreground font-body text-sm tracking-wide">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;

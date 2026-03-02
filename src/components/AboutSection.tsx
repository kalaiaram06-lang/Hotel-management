import { Wifi, Clock, Car } from "lucide-react";

const highlights = [
  { icon: Wifi, title: "Free WiFi", desc: "High-speed internet throughout" },
  { icon: Clock, title: "24/7 Service", desc: "Round the clock assistance" },
  { icon: Car, title: "Secure Parking", desc: "Valet & self-parking available" },
];

const AboutSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-3">About Us</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
            A Legacy of Luxury
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-muted-foreground font-body leading-relaxed">
            Royal Palm Residency offers luxury rooms, world-class service, and a peaceful stay
            experience in the heart of the city. Every detail is crafted to ensure your comfort
            and create unforgettable memories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="text-center p-8 rounded-2xl bg-card shadow-luxury hover:shadow-gold transition-all duration-500 hover:-translate-y-1 group"
            >
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                <item.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground font-body text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

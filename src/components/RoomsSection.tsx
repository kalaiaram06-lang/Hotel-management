import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomExecutive from "@/assets/room-executive.jpg";
import roomSuite from "@/assets/room-suite.jpg";
import { Button } from "@/components/ui/button";

const rooms = [
  {
    name: "Deluxe Room",
    price: "₹2,999",
    image: roomDeluxe,
    features: ["AC", "TV", "Free WiFi", "Queen Bed"],
  },
  {
    name: "Executive Room",
    price: "₹4,499",
    image: roomExecutive,
    features: ["Smart TV", "Mini Bar", "King Bed"],
  },
  {
    name: "Suite Room",
    price: "₹6,999",
    image: roomSuite,
    features: ["Living Area", "Balcony", "Bathtub"],
  },
];

const RoomsSection = () => {
  return (
    <section id="rooms" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-3">Accommodations</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Rooms
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.name}
              className="bg-card rounded-2xl overflow-hidden shadow-luxury hover:shadow-gold transition-all duration-500 hover:-translate-y-2 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={`${room.name} at Royal Palm Residency`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 bg-gold/90 backdrop-blur-sm text-primary font-bold px-4 py-1.5 rounded-full text-sm">
                  {room.price}
                  <span className="font-normal text-xs"> /night</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">{room.name}</h3>
                <div className="flex flex-wrap gap-2 mb-5">
                  {room.features.map((f) => (
                    <span key={f} className="text-xs font-body bg-secondary text-muted-foreground px-3 py-1 rounded-full">
                      {f}
                    </span>
                  ))}
                </div>
                <a href="#booking">
                  <Button variant="gold-outline" className="w-full rounded-full">
                    Book Now
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomsSection;

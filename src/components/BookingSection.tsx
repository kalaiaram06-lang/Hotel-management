import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle } from "lucide-react";

const BookingSection = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (form: FormData) => {
    const errs: Record<string, string> = {};
    const name = form.get("name") as string;
    const email = form.get("email") as string;
    const phone = form.get("phone") as string;
    const checkin = form.get("checkin") as string;
    const checkout = form.get("checkout") as string;
    const roomType = form.get("roomType") as string;
    const guests = form.get("guests") as string;

    if (!name || name.trim().length < 2) errs.name = "Full name is required";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Valid email is required";
    if (!phone || !/^\+?\d{10,15}$/.test(phone.replace(/\s/g, ""))) errs.phone = "Valid phone number is required";
    if (!checkin) errs.checkin = "Check-in date is required";
    if (!checkout) errs.checkout = "Check-out date is required";
    if (checkin && checkout && new Date(checkout) <= new Date(checkin)) errs.checkout = "Check-out must be after check-in";
    if (!roomType) errs.roomType = "Please select a room type";
    if (!guests || parseInt(guests) < 1) errs.guests = "At least 1 guest required";

    return errs;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      toast({ title: "Booking Submitted!", description: "We'll confirm your reservation shortly." });
    }
  };

  if (submitted) {
    return (
      <section id="booking" className="py-24 bg-background">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-md mx-auto animate-fade-in-up">
            <CheckCircle className="w-20 h-20 text-gold mx-auto mb-6" />
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">Booking Confirmed!</h2>
            <p className="text-muted-foreground font-body mb-8">
              Thank you for choosing Royal Palm Residency. We'll send a confirmation to your email shortly.
            </p>
            <Button variant="gold" className="rounded-full px-8" onClick={() => setSubmitted(false)}>
              Make Another Booking
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const inputClass = "rounded-lg border-border bg-card font-body focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all";
  const labelClass = "block text-sm font-body font-semibold text-foreground mb-1.5";
  const errorClass = "text-xs text-destructive mt-1 font-body";

  return (
    <section id="booking" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-3">Reservations</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Book Your Stay</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto" />
        </div>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-card rounded-2xl p-8 md:p-12 shadow-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Full Name</label>
              <Input name="name" placeholder="John Doe" className={inputClass} />
              {errors.name && <p className={errorClass}>{errors.name}</p>}
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <Input name="email" type="email" placeholder="john@example.com" className={inputClass} />
              {errors.email && <p className={errorClass}>{errors.email}</p>}
            </div>
            <div>
              <label className={labelClass}>Phone</label>
              <Input name="phone" type="tel" placeholder="+91 98765 43210" className={inputClass} />
              {errors.phone && <p className={errorClass}>{errors.phone}</p>}
            </div>
            <div>
              <label className={labelClass}>Number of Guests</label>
              <Input name="guests" type="number" min={1} max={10} placeholder="2" className={inputClass} />
              {errors.guests && <p className={errorClass}>{errors.guests}</p>}
            </div>
            <div>
              <label className={labelClass}>Check-in Date</label>
              <Input name="checkin" type="date" className={inputClass} />
              {errors.checkin && <p className={errorClass}>{errors.checkin}</p>}
            </div>
            <div>
              <label className={labelClass}>Check-out Date</label>
              <Input name="checkout" type="date" className={inputClass} />
              {errors.checkout && <p className={errorClass}>{errors.checkout}</p>}
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Room Type</label>
              <Select name="roomType">
                <SelectTrigger className={inputClass}>
                  <SelectValue placeholder="Select a room" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="deluxe">Deluxe Room — ₹2,999/night</SelectItem>
                  <SelectItem value="executive">Executive Room — ₹4,499/night</SelectItem>
                  <SelectItem value="suite">Suite Room — ₹6,999/night</SelectItem>
                </SelectContent>
              </Select>
              {errors.roomType && <p className={errorClass}>{errors.roomType}</p>}
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Special Requests</label>
              <Textarea name="requests" placeholder="Any special requirements..." className={`${inputClass} min-h-[100px]`} />
            </div>
          </div>
          <Button variant="gold" size="lg" className="w-full mt-8 rounded-full text-base uppercase tracking-wider">
            Submit Booking
          </Button>
        </form>
      </div>
    </section>
  );
};

export default BookingSection;

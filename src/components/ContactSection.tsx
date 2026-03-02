import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail } from "lucide-react";

const ContactSection = () => {
  const { toast } = useToast();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const errs: Record<string, string> = {};
    const name = form.get("contactName") as string;
    const email = form.get("contactEmail") as string;
    const subject = form.get("subject") as string;
    const message = form.get("message") as string;

    if (!name || name.trim().length < 2) errs.contactName = "Name is required";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.contactEmail = "Valid email is required";
    if (!subject || subject.trim().length < 2) errs.subject = "Subject is required";
    if (!message || message.trim().length < 5) errs.message = "Message must be at least 5 characters";

    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSent(true);
      toast({ title: "Message Sent!", description: "We'll get back to you soon." });
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setSent(false), 3000);
    }
  };

  const inputClass = "rounded-lg border-border bg-card font-body focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all";
  const labelClass = "block text-sm font-body font-semibold text-foreground mb-1.5";
  const errorClass = "text-xs text-destructive mt-1 font-body";

  const contactInfo = [
    { icon: MapPin, label: "12 Beach Road, Rajapalayam, Tamil Nadu" },
    { icon: Phone, label: "+91 98765 43210" },
    { icon: Mail, label: "info@royalpalm.com" },
  ];

  return (
    <section id="contact" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-3">Get In Touch</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Contact Us</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left - Info */}
          <div className="space-y-8">
            <div className="space-y-6">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                    <item.icon className="w-5 h-5 text-gold" />
                  </div>
                  <p className="text-foreground font-body pt-3">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden shadow-luxury h-64 bg-muted">
              <iframe
                title="Royal Palm Residency Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3936.1!2d77.55!3d9.45!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMjcnMDAuMCJOIDc3wrAzMycwMC4wIkU!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right - Form */}
          <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-luxury space-y-5">
            <div>
              <label className={labelClass}>Name</label>
              <Input name="contactName" placeholder="Your name" className={inputClass} />
              {errors.contactName && <p className={errorClass}>{errors.contactName}</p>}
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <Input name="contactEmail" type="email" placeholder="your@email.com" className={inputClass} />
              {errors.contactEmail && <p className={errorClass}>{errors.contactEmail}</p>}
            </div>
            <div>
              <label className={labelClass}>Subject</label>
              <Input name="subject" placeholder="How can we help?" className={inputClass} />
              {errors.subject && <p className={errorClass}>{errors.subject}</p>}
            </div>
            <div>
              <label className={labelClass}>Message</label>
              <Textarea name="message" placeholder="Your message..." className={`${inputClass} min-h-[120px]`} />
              {errors.message && <p className={errorClass}>{errors.message}</p>}
            </div>
            <Button variant="gold" size="lg" className="w-full rounded-full uppercase tracking-wider">
              {sent ? "Message Sent ✓" : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

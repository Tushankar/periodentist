import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import { Phone, Mail, MapPin, ArrowRight, CheckCircle, Clock } from "lucide-react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  phone: z.string().trim().min(7, "Valid phone required").max(20),
  email: z.string().trim().email("Valid email required").max(255),
  message: z.string().trim().max(1000).optional(),
});

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative bg-[hsl(214_85%_5%)] pt-[60px] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="absolute top-[60px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[hsl(36_72%_52%/0.5)] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />

        <div className="container-wide px-5 md:px-8 relative z-10 pt-14 pb-24 md:pt-20 md:pb-32">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[hsl(36_72%_52%/0.12)] border border-[hsl(36_72%_52%/0.3)] rounded-full px-4 py-1.5 mb-5">
              <span className="text-[12px] font-semibold text-[hsl(36_72%_68%)] tracking-wide">Book an Appointment</span>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-[3.2rem] font-heading font-extrabold text-white leading-[1.06] mb-4 tracking-tight">
              Let's Talk About<br />Your Smile
            </h1>
            <p className="text-white/45 text-sm md:text-[15px] leading-relaxed max-w-lg">
              Next available slot in 3 days — no referral needed. Our team will reach out within 24 hours to confirm.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Form + Info ── */}
      <section className="section-padding">
        <div className="container-wide grid lg:grid-cols-2 gap-10 lg:gap-16">

          {/* Form */}
          <ScrollReveal>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
                {[
                  { key: "name", label: "Full Name", type: "text", placeholder: "John Smith" },
                  { key: "phone", label: "Phone", type: "tel", placeholder: "(713) 555-1234" },
                  { key: "email", label: "Email", type: "email", placeholder: "john@example.com" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-sm font-heading font-semibold text-primary mb-2">{field.label}</label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                      className="w-full px-4 py-3 min-h-[48px] rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                    />
                    {errors[field.key] && <p className="text-destructive text-xs mt-1">{errors[field.key]}</p>}
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-heading font-semibold text-primary mb-2">Message (optional)</label>
                  <textarea
                    placeholder="Tell us about your concerns..."
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full h-12 text-[15px] rounded-xl bg-[hsl(36_72%_52%)] hover:bg-[hsl(36_72%_46%)] text-white font-semibold shadow-[0_0_24px_hsl(36_72%_52%/0.3)] hover:shadow-[0_0_36px_hsl(36_72%_52%/0.5)] transition-all gap-2"
                >
                  Book Consultation <ArrowRight className="w-4 h-4" />
                </Button>
              </form>
            ) : (
              <div className="bg-accent/10 rounded-2xl p-8 text-center border border-accent/20">
                <CheckCircle className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-heading font-bold text-primary text-xl mb-2">Request Received</h3>
                <p className="text-muted-foreground text-sm">We'll contact you within 24 hours to confirm your consultation.</p>
              </div>
            )}
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-5">
              <div className="bg-[hsl(214_85%_5%)] rounded-2xl p-6 md:p-8 border border-white/8">
                <h3 className="font-heading font-bold text-white mb-6 text-lg">Contact Information</h3>
                <div className="space-y-5">
                  {[
                    { href: "tel:+17135551234", icon: Phone, label: "Call Us", value: "(713) 555-1234" },
                    { href: "mailto:info@perioimplant.com", icon: Mail, label: "Email", value: "info@perioimplant.com" },
                  ].map(({ href, icon: Icon, label, value }) => (
                    <a key={label} href={href} className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-[hsl(36_72%_52%/0.12)] border border-[hsl(36_72%_52%/0.2)] flex items-center justify-center shrink-0 group-hover:border-[hsl(36_72%_52%/0.5)] transition-colors">
                        <Icon className="w-4 h-4 text-[hsl(36_72%_58%)]" />
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-white/50 text-xs uppercase tracking-wide">{label}</p>
                        <p className="text-white text-sm group-hover:text-[hsl(36_72%_62%)] transition-colors break-all">{value}</p>
                      </div>
                    </a>
                  ))}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[hsl(36_72%_52%/0.12)] border border-[hsl(36_72%_52%/0.2)] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[hsl(36_72%_58%)]" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-white/50 text-xs uppercase tracking-wide">Visit Us</p>
                      <p className="text-white text-sm">1234 Medical Center Blvd<br />Houston, TX 77030</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[hsl(36_72%_52%/0.12)] border border-[hsl(36_72%_52%/0.2)] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-[hsl(36_72%_58%)]" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-white/50 text-xs uppercase tracking-wide">Hours</p>
                      <p className="text-white text-sm">Mon–Fri: 8am – 5pm</p>
                      <p className="text-white/50 text-xs mt-0.5">Sat: By appointment</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-border/40 h-56 md:h-64 shadow-[0_4px_24px_hsl(214_85%_8%/0.12)]">
                <iframe
                  title="Clinic Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3464.5!2d-95.4!3d29.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDQyJzAwLjAiTiA5NcKwMjQnMDAuMCJX!5e0!3m2!1sen!2sus!4v1"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>

              {/* Trust badges */}
              <div className="flex items-center gap-2.5 flex-wrap">
                {["ADA Member", "Board Certified", "HIPAA Compliant"].map((badge) => (
                  <span key={badge} className="text-[11px] font-semibold text-white/40 bg-[hsl(214_85%_8%)] border border-white/8 rounded-full px-3 py-1.5">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Contact;

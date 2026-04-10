import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowUpRight, Clock, Shield, Award, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => (
  <footer className="bg-navy text-primary-foreground overflow-hidden">

    {/* CTA band */}
    <div className="relative border-b border-primary-foreground/10 bg-navy">
      <div className="container-wide px-5 md:px-8 py-12 md:py-14 flex flex-col md:flex-row items-center justify-between gap-8 relative">
        <div className="text-center md:text-left">
          <p className="text-accent text-xs font-semibold uppercase tracking-[0.18em] mb-2">Ready to get started?</p>
          <h3 className="font-heading font-bold text-2xl md:text-3xl text-primary-foreground">Complete Care for Every Smile</h3>
          <p className="text-primary-foreground/70 text-sm mt-2">Expert periodontal treatment tailored to you.</p>
        </div>
        <Link to="/contact">
          <Button variant="hero-primary" className="rounded-full px-8 h-12 gap-2 text-[15px]">
            Book an Appointment <ArrowUpRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>

    {/* Main grid */}
    <div className="container-wide px-5 md:px-8 py-14 md:py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-heading font-medium text-sm">P</span>
            </div>
            <span className="font-heading font-medium text-xl text-primary-foreground">
              Perio<span className="text-accent">Dental</span>
            </span>
          </div>
          <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-[240px] mb-6">
            Comprehensive periodontal and implant care with a precision touch — because every smile deserves the best.
          </p>
          {/* Trust badges */}
          <div className="flex flex-wrap gap-2">
            {[
              { icon: Shield, label: "HIPAA" },
              { icon: Award, label: "Board Certified" },
              { icon: Star, label: "ADA Member" },
            ].map(({ icon: Icon, label }) => (
              <span key={label} className="flex items-center gap-1.5 text-[11px] font-medium text-primary-foreground/70 bg-primary-foreground/5 border border-primary-foreground/10 rounded-md px-3 py-1">
                <Icon className="w-3 h-3 text-accent" /> {label}
              </span>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-heading font-bold text-[11px] uppercase tracking-[0.18em] mb-5 text-accent">Services</h4>
          <div className="space-y-2.5">
            {[
              { label: "Periodontics", to: "/periodontics" },
              { label: "Dental Implants", to: "/implants" },
              { label: "LANAP Laser", to: "/lanap" },
              { label: "Exams & Cleaning", to: "/exams" },
            ].map((link) => (
              <Link key={link.to} to={link.to} className="group flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                <span className="w-1 h-1 rounded-sm bg-accent opacity-50 group-hover:opacity-100 transition-opacity" />
                {link.label}
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
              </Link>
            ))}
          </div>
        </div>

        {/* Clinic */}
        <div>
          <h4 className="font-heading font-bold text-[11px] uppercase tracking-[0.18em] mb-5 text-accent">Clinic</h4>
          <div className="space-y-2.5">
            {[
              { label: "Our Doctors", to: "/doctors" },
              { label: "Contact Us", to: "/contact" },
            ].map((link) => (
              <Link key={link.to} to={link.to} className="group flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                <span className="w-1 h-1 rounded-sm bg-accent opacity-50 group-hover:opacity-100 transition-opacity" />
                {link.label}
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
              </Link>
            ))}
            <div className="pt-3 mt-1 border-t border-primary-foreground/10">
              <h5 className="text-[11px] uppercase tracking-[0.15em] text-primary-foreground/50 font-semibold mb-2.5">Hours</h5>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-primary-foreground/70">
                  <Clock className="w-3 h-3 text-accent shrink-0" /> Mon–Fri: 8am – 5pm
                </div>
                <div className="flex items-center gap-2 text-xs text-primary-foreground/70">
                  <Clock className="w-3 h-3 text-accent shrink-0" /> Sat: By appointment
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-bold text-[11px] uppercase tracking-[0.18em] mb-5 text-accent">Contact</h4>
          <div className="space-y-3.5">
            <a href="tel:+17135551234" className="flex items-center gap-3 text-sm text-primary-foreground/70 hover:text-accent transition-colors group">
              <span className="w-7 h-7 rounded-md bg-primary-foreground/5 border border-primary-foreground/10 flex items-center justify-center shrink-0 transition-colors">
                <Phone className="w-3.5 h-3.5" />
              </span>
              (713) 555-1234
            </a>
            <a href="mailto:info@perioimplant.com" className="flex items-center gap-3 text-sm text-primary-foreground/70 hover:text-accent transition-colors group break-all">
              <span className="w-7 h-7 rounded-md bg-primary-foreground/5 border border-primary-foreground/10 flex items-center justify-center shrink-0 transition-colors">
                <Mail className="w-3.5 h-3.5" />
              </span>
              info@perioimplant.com
            </a>
            <div className="flex items-start gap-3 text-sm text-primary-foreground/70">
              <span className="w-7 h-7 rounded-md bg-primary-foreground/5 border border-primary-foreground/10 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-3.5 h-3.5" />
              </span>
              1234 Medical Center Blvd,<br />Houston, TX 77030
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Custom accent divider */}
    <div className="h-px bg-primary-foreground/10 mx-8" />

    {/* Bottom bar */}
    <div className="container-wide px-5 md:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
      <p className="text-[12px] text-primary-foreground/50">© 2026 PerioDental. All rights reserved.</p>
      <p className="text-[12px] text-primary-foreground/50 text-center">
        Designed &amp; developed by{" "}
        <a
          href="https://kyptronix.us"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:text-accent/80 font-medium transition-colors"
        >
          Kyptronix LLP
        </a>
      </p>
    </div>

    {/* Minimal watermark */}
    <div className="container-wide px-5 md:px-8 pb-5 pt-0 overflow-hidden">
      <h2
        className="font-heading font-bold text-[clamp(2.5rem,10vw,9rem)] leading-[0.88] tracking-tight select-none whitespace-nowrap opacity-5"
        style={{ color: "currentColor" }}
        aria-hidden="true"
      >
        PerioDental
      </h2>
    </div>
  </footer>
);

export default Footer;

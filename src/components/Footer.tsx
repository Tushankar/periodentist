import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowUpRight, Clock, Shield, Award, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => (
  <footer className="bg-[hsl(214_85%_6%)] text-white overflow-hidden">

    {/* CTA band */}
    <div className="relative border-b border-white/8">
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(36_72%_52%/0.06)] via-transparent to-[hsl(36_72%_52%/0.06)]" />
      <div className="container-wide px-5 md:px-8 py-12 md:py-14 flex flex-col md:flex-row items-center justify-between gap-8 relative">
        <div className="text-center md:text-left">
          <p className="text-[hsl(36_72%_62%)] text-xs font-semibold uppercase tracking-[0.18em] mb-2">Ready to get started?</p>
          <h3 className="font-heading font-bold text-2xl md:text-3xl text-white">Complete Care for Every Smile</h3>
          <p className="text-white/40 text-sm mt-2">Expert periodontal treatment tailored to you.</p>
        </div>
        <Link to="/contact">
          <Button className="bg-[hsl(36_72%_52%)] hover:bg-[hsl(36_72%_46%)] text-white font-semibold rounded-full px-8 h-12 text-[15px] shadow-[0_0_32px_hsl(36_72%_52%/0.4)] hover:shadow-[0_0_44px_hsl(36_72%_52%/0.6)] transition-all gap-2">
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
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[hsl(36_72%_52%)] to-[hsl(36_60%_42%)] flex items-center justify-center shadow-[0_0_20px_hsl(36_72%_52%/0.4)]">
              <span className="text-white font-heading font-bold text-sm">P</span>
            </div>
            <span className="font-heading font-bold text-xl text-white">
              Perio<span className="text-[hsl(36_72%_58%)]">Dental</span>
            </span>
          </div>
          <p className="text-white/35 text-sm leading-relaxed max-w-[240px] mb-6">
            Comprehensive periodontal and implant care with a precision touch — because every smile deserves the best.
          </p>
          {/* Trust badges */}
          <div className="flex flex-wrap gap-2">
            {[
              { icon: Shield, label: "HIPAA" },
              { icon: Award, label: "Board Certified" },
              { icon: Star, label: "ADA Member" },
            ].map(({ icon: Icon, label }) => (
              <span key={label} className="flex items-center gap-1.5 text-[11px] font-medium text-white/40 bg-white/5 border border-white/8 rounded-full px-3 py-1">
                <Icon className="w-3 h-3 text-[hsl(36_72%_52%)]" /> {label}
              </span>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-heading font-bold text-[11px] uppercase tracking-[0.18em] mb-5 text-[hsl(36_72%_52%)]">Services</h4>
          <div className="space-y-2.5">
            {[
              { label: "Periodontics", to: "/periodontics" },
              { label: "Dental Implants", to: "/implants" },
              { label: "LANAP Laser", to: "/lanap" },
              { label: "Exams & Cleaning", to: "/exams" },
            ].map((link) => (
              <Link key={link.to} to={link.to} className="group flex items-center gap-2 text-sm text-white/45 hover:text-[hsl(36_72%_62%)] transition-colors">
                <span className="w-1 h-1 rounded-full bg-[hsl(36_72%_52%)] opacity-50 group-hover:opacity-100 transition-opacity" />
                {link.label}
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
              </Link>
            ))}
          </div>
        </div>

        {/* Clinic */}
        <div>
          <h4 className="font-heading font-bold text-[11px] uppercase tracking-[0.18em] mb-5 text-[hsl(36_72%_52%)]">Clinic</h4>
          <div className="space-y-2.5">
            {[
              { label: "Our Doctors", to: "/doctors" },
              { label: "Contact Us", to: "/contact" },
            ].map((link) => (
              <Link key={link.to} to={link.to} className="group flex items-center gap-2 text-sm text-white/45 hover:text-[hsl(36_72%_62%)] transition-colors">
                <span className="w-1 h-1 rounded-full bg-[hsl(36_72%_52%)] opacity-50 group-hover:opacity-100 transition-opacity" />
                {link.label}
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
              </Link>
            ))}
            <div className="pt-3 mt-1 border-t border-white/8">
              <h5 className="text-[11px] uppercase tracking-[0.15em] text-white/25 font-semibold mb-2.5">Hours</h5>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <Clock className="w-3 h-3 text-[hsl(36_72%_52%)] shrink-0" /> Mon–Fri: 8am – 5pm
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <Clock className="w-3 h-3 text-[hsl(36_72%_52%)] shrink-0" /> Sat: By appointment
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-bold text-[11px] uppercase tracking-[0.18em] mb-5 text-[hsl(36_72%_52%)]">Contact</h4>
          <div className="space-y-3.5">
            <a href="tel:+17135551234" className="flex items-center gap-3 text-sm text-white/45 hover:text-[hsl(36_72%_62%)] transition-colors group">
              <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center shrink-0 group-hover:border-[hsl(36_72%_52%/0.4)] transition-colors">
                <Phone className="w-3.5 h-3.5" />
              </span>
              (713) 555-1234
            </a>
            <a href="mailto:info@perioimplant.com" className="flex items-center gap-3 text-sm text-white/45 hover:text-[hsl(36_72%_62%)] transition-colors group break-all">
              <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center shrink-0 group-hover:border-[hsl(36_72%_52%/0.4)] transition-colors">
                <Mail className="w-3.5 h-3.5" />
              </span>
              info@perioimplant.com
            </a>
            <div className="flex items-start gap-3 text-sm text-white/40">
              <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-3.5 h-3.5" />
              </span>
              1234 Medical Center Blvd,<br />Houston, TX 77030
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Gold divider */}
    <div className="h-px bg-gradient-to-r from-transparent via-[hsl(36_72%_52%/0.4)] to-transparent mx-8" />

    {/* Bottom bar */}
    <div className="container-wide px-5 md:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
      <p className="text-[12px] text-white/25">© 2026 PerioDental. All rights reserved.</p>
      <p className="text-[12px] text-white/25 text-center">
        Designed &amp; developed by{" "}
        <a
          href="https://kyptronix.us"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[hsl(36_72%_52%)] hover:text-[hsl(36_72%_66%)] font-semibold transition-colors"
        >
          Kyptronix LLP
        </a>
      </p>
    </div>

    {/* Giant watermark */}
    <div className="container-wide px-5 md:px-8 pb-5 pt-0 overflow-hidden">
      <h2
        className="font-heading font-extrabold text-[clamp(2.5rem,10vw,9rem)] leading-[0.88] tracking-tighter select-none whitespace-nowrap"
        style={{ color: "hsl(214 70% 12%)" }}
        aria-hidden="true"
      >
        Every Smile
      </h2>
    </div>
  </footer>
);

export default Footer;

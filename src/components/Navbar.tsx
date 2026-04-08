import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Periodontics", to: "/periodontics" },
  { label: "Dental Implants", to: "/implants" },
  { label: "LANAP Laser", to: "/lanap" },
  { label: "Exams & Cleaning", to: "/exams" },
  { label: "Our Doctors", to: "/doctors" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* Fixed wrapper — keeps both bars pinned on scroll */}
      <div className="fixed top-0 left-0 right-0 z-50">

      <nav
        className={cn(
          "left-0 right-0 transition-all duration-300",
          scrolled
            ? "bg-[hsl(214_85%_8%)] shadow-[0_4px_32px_hsl(214_85%_4%/0.6)] py-3"
            : "bg-[hsl(214_85%_8%)] py-4"
        )}
      >
        {/* Subtle gold accent line at top */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[hsl(36_72%_52%)] to-transparent opacity-60" />

        <div className="container-wide px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[hsl(36_72%_52%)] to-[hsl(36_60%_42%)] flex items-center justify-center shadow-[0_0_16px_hsl(36_72%_52%/0.4)] group-hover:shadow-[0_0_24px_hsl(36_72%_52%/0.6)] transition-shadow">
              <span className="text-white font-heading font-bold text-sm">P</span>
            </div>
            <span className="font-heading font-bold text-[1.1rem] text-white">
              Perio<span className="text-[hsl(36_72%_58%)]">Dental</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "relative px-3.5 py-2 rounded-lg text-[13px] font-medium transition-all duration-200",
                  location.pathname === link.to
                    ? "text-[hsl(36_72%_62%)]"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                {link.label}
                {location.pathname === link.to && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-[hsl(36_72%_52%)]" />
                )}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact">
              <Button
                size="sm"
                className="bg-[hsl(36_72%_52%)] hover:bg-[hsl(36_72%_46%)] text-white font-semibold rounded-lg px-5 shadow-[0_0_20px_hsl(36_72%_52%/0.3)] hover:shadow-[0_0_28px_hsl(36_72%_52%/0.5)] transition-all"
              >
                Book Consultation
              </Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-white/70 hover:text-white relative z-[60] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>
      </div>{/* end fixed wrapper */}

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, type: "spring", stiffness: 320, damping: 28 }}
              className="fixed top-[56px] left-3 right-3 z-[56] lg:hidden bg-[hsl(214_85%_8%)] border border-white/10 rounded-2xl shadow-[0_20px_60px_hsl(214_85%_4%/0.8)] overflow-hidden"
            >
              {/* Gold top line */}
              <div className="h-[2px] bg-gradient-to-r from-transparent via-[hsl(36_72%_52%)] to-transparent" />
              <div className="p-4 space-y-0.5">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + i * 0.035, duration: 0.2 }}
                  >
                    <Link
                      to={link.to}
                      className={cn(
                        "flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-medium transition-all",
                        location.pathname === link.to
                          ? "text-[hsl(36_72%_62%)] bg-white/5"
                          : "text-white/60 hover:text-white hover:bg-white/5"
                      )}
                    >
                      {link.label}
                      <ChevronRight className={cn("w-4 h-4 opacity-30", location.pathname === link.to && "opacity-80 text-[hsl(36_72%_52%)]")} />
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.32, duration: 0.2 }}
                  className="pt-3 mt-2 border-t border-white/10 space-y-2.5"
                >
                  <a href="tel:+17135551234" className="flex items-center justify-center gap-2 text-sm text-white/40 py-1.5">
                    <Phone className="w-3.5 h-3.5" /> (713) 555-1234
                  </a>
                  <Link to="/contact" className="block">
                    <Button className="w-full h-11 text-[15px] rounded-xl bg-[hsl(36_72%_52%)] hover:bg-[hsl(36_72%_46%)] text-white font-semibold shadow-[0_0_20px_hsl(36_72%_52%/0.3)]">
                      Book Consultation
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

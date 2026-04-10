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
            ? "bg-background border-b border-border shadow-sm py-3"
            : "bg-background py-4"
        )}
      >
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-primary" />

        <div className="container-wide px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-md bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-heading font-bold text-sm">P</span>
            </div>
            <span className="font-heading font-bold text-[1.1rem] text-foreground">
              Perio<span className="text-primary">Dental</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "relative px-3.5 py-2 rounded-md text-[13px] font-medium transition-colors",
                  location.pathname === link.to
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact">
              <Button
                size="sm"
                className="font-medium rounded-full px-5"
              >
                Book Consultation
              </Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-foreground hover:text-primary relative z-[60] transition-colors"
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
              transition={{ duration: 0.2 }}
              className="fixed top-[56px] left-3 right-3 z-[56] lg:hidden bg-background border border-border rounded-md shadow-lg overflow-hidden"
            >
              {/* Top border line */}
              <div className="h-1 bg-primary" />
              <div className="p-4 space-y-1">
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
                        "flex items-center justify-between px-4 py-3 rounded-md text-[15px] font-medium transition-colors",
                        location.pathname === link.to
                          ? "text-primary bg-primary/10"
                          : "text-foreground hover:bg-secondary"
                      )}
                    >
                      {link.label}
                      <ChevronRight className={cn("w-4 h-4 opacity-50", location.pathname === link.to && "opacity-100 text-primary")} />
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.32, duration: 0.2 }}
                  className="pt-3 mt-2 border-t border-border space-y-3"
                >
                  <a href="tel:+17135551234" className="flex items-center justify-center gap-2 text-sm text-muted-foreground py-1.5">
                    (713) 555-1234
                  </a>
                  <Link to="/contact" className="block">
                    <Button className="w-full h-11 text-[15px] font-medium rounded-full">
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

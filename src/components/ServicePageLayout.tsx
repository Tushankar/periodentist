import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import { ArrowRight, Star, CheckCircle2, ChevronRight } from "lucide-react";
import AutoGallery from "@/components/AutoGallery";
import type { LucideIcon } from "lucide-react";

interface ServiceCard { icon: LucideIcon; title: string; desc: string; }
interface Feature { title: string; desc: string; }
interface StatItem { value: string; label: string; }

interface ServicePageProps {
  badge: string;
  title: string;
  subtitle: string;
  ctaText: string;
  galleryImages: { src: string; alt: string }[];
  services: ServiceCard[];
  servicesTitle: string;
  servicesSubtitle?: string;
  features: Feature[];
  featuresTitle: string;
  featuresDesc?: string;
  featuresImage: string;
  stats?: StatItem[];
  ctaTitle: string;
  ctaDesc: string;
  ctaButtonText: string;
  extraSection?: React.ReactNode;
}

const ServicePageLayout = ({
  badge, title, subtitle, ctaText, galleryImages,
  services, servicesTitle, servicesSubtitle,
  features, featuresTitle, featuresDesc, featuresImage,
  stats, ctaTitle, ctaDesc, ctaButtonText, extraSection,
}: ServicePageProps) => (
  <div>
    {/* ── Hero ── full-bleed, flush under fixed navbar */}
    <section className="relative min-h-[88vh] flex flex-col justify-end overflow-hidden pt-[60px]">
      {/* Background image */}
      <div className="absolute inset-0">
        <AutoGallery images={galleryImages} interval={4000} className="w-full h-full rounded-none aspect-auto" />
      </div>

      {/* Dark overlays — deep navy gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(214_85%_5%)] via-[hsl(214_85%_7%/0.88)] to-[hsl(214_85%_8%/0.5)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(214_85%_5%)] via-[hsl(214_85%_6%/0.6)] to-transparent" />

      {/* Dot grid texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />

      {/* Gold top accent line */}
      <div className="absolute top-[60px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[hsl(36_72%_52%/0.5)] to-transparent" />

      <div className="container-wide px-5 md:px-8 relative z-10 pb-16 md:pb-24 pt-12 md:pt-16">
        <div className="max-w-2xl">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-1.5 text-[12px] text-white/35 mb-5"
          >
            <Link to="/" className="hover:text-white/60 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[hsl(36_72%_58%)]">{badge}</span>
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="inline-flex items-center gap-2 bg-[hsl(36_72%_52%/0.12)] border border-[hsl(36_72%_52%/0.3)] rounded-full px-4 py-1.5 mb-6"
          >
            <Star className="w-3.5 h-3.5 text-[hsl(36_72%_58%)] fill-[hsl(36_72%_58%)]" />
            <span className="text-[12px] font-semibold text-[hsl(36_72%_68%)] tracking-wide">{badge}</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-heading font-extrabold text-white leading-[1.06] mb-5 tracking-tight"
          >
            {title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="text-white/55 leading-relaxed mb-8 max-w-lg text-sm md:text-[15px]"
          >
            {subtitle}
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
          >
            <Link to="/contact">
              <Button className="bg-[hsl(36_72%_52%)] hover:bg-[hsl(36_72%_46%)] text-white font-semibold rounded-full px-8 h-12 text-[15px] shadow-[0_0_32px_hsl(36_72%_52%/0.4)] hover:shadow-[0_0_44px_hsl(36_72%_52%/0.6)] transition-all gap-2">
                {ctaText} <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>

            {stats && (
              <div className="flex items-center gap-5 md:gap-7 pl-1">
                {stats.map((s, i) => (
                  <div key={s.label} className="flex flex-col">
                    <span className="font-heading font-extrabold text-white text-xl md:text-2xl leading-none">{s.value}</span>
                    <span className="text-[10px] text-white/40 mt-1 whitespace-nowrap">{s.label}</span>
                    {i < stats.length - 1 && <span className="hidden" />}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Smooth transition into white page body */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
    </section>

    {/* ── Services Grid ── */}
    <section className="section-padding">
      <div className="container-tight text-center mb-10 md:mb-14">
        <ScrollReveal>
          {servicesSubtitle && (
            <span className="text-accent font-heading font-semibold text-xs tracking-[0.18em] uppercase mb-3 block">{servicesSubtitle}</span>
          )}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary">{servicesTitle}</h2>
        </ScrollReveal>
      </div>
      <div className="container-wide grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {services.map((s, i) => (
          <ScrollReveal key={s.title} delay={i * 0.07}>
            <div className="group relative bg-white rounded-2xl p-6 border border-border/60 hover:border-accent/40 hover:shadow-[0_8px_32px_hsl(214_85%_8%/0.10)] transition-all duration-300 h-full overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <s.icon className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-heading font-bold text-primary mb-2 text-[15px]">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>

    {/* ── Features with image ── */}
    <section className="section-padding bg-[hsl(214_85%_5%)] relative overflow-hidden">
      {/* Subtle dot grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />
      <div className="container-wide grid lg:grid-cols-2 gap-10 lg:gap-16 items-center relative z-10">
        <ScrollReveal>
          <span className="text-[hsl(36_72%_58%)] font-heading font-semibold text-xs tracking-[0.18em] uppercase mb-3 block">Why Choose Us</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white mb-4">{featuresTitle}</h2>
          {featuresDesc && <p className="text-white/45 mb-8 max-w-md text-sm md:text-[15px] leading-relaxed">{featuresDesc}</p>}
          <div className="space-y-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-start gap-4 bg-white/[0.04] border border-white/8 rounded-xl p-4 hover:bg-white/[0.07] transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-[hsl(36_72%_52%/0.15)] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-[hsl(36_72%_58%)]" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white text-sm mb-1">{f.title}</h4>
                  <p className="text-sm text-white/45 leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <div className="relative">
            <div className="absolute -inset-3 bg-gradient-to-br from-[hsl(36_72%_52%/0.15)] to-transparent rounded-3xl blur-xl" />
            <img
              src={featuresImage}
              alt={featuresTitle}
              className="relative rounded-2xl md:rounded-3xl w-full object-cover aspect-[4/5] max-h-[520px] border border-white/10"
              loading="lazy"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>

    {extraSection}

    {/* ── CTA ── */}
    <section className="section-padding bg-[hsl(214_85%_6%)] relative overflow-hidden text-center">
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(36_72%_52%/0.05)] via-transparent to-[hsl(36_72%_52%/0.05)]" />
      <div className="h-px bg-gradient-to-r from-transparent via-[hsl(36_72%_52%/0.4)] to-transparent absolute top-0 left-8 right-8" />
      <ScrollReveal>
        <div className="container-tight max-w-xl mx-auto relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white mb-4">{ctaTitle}</h2>
          <p className="text-white/45 mb-8 text-sm md:text-[15px]">{ctaDesc}</p>
          <Link to="/contact">
            <Button className="bg-[hsl(36_72%_52%)] hover:bg-[hsl(36_72%_46%)] text-white font-semibold rounded-full px-10 h-12 text-[15px] shadow-[0_0_32px_hsl(36_72%_52%/0.35)] hover:shadow-[0_0_44px_hsl(36_72%_52%/0.55)] transition-all gap-2">
              {ctaButtonText} <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </ScrollReveal>
    </section>
  </div>
);

export default ServicePageLayout;

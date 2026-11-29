import React from "react";
import { useLanguage } from "@/lib/language-context";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { SEO } from "@/components/seo";
import servicesImage from "@assets/Services-latest_1764510045140.webp";

export default function Services() {
  const { t, language } = useLanguage();
  const getSeoPath = (p: string) => (language === "es" ? `/es${p}` : p);

  // Cast t to any to access the new properties until TypeScript picks them up or if they are dynamic
  const translations = t as any;

  const getPath = (path: string) => {
    return language === 'es' ? `/es${path}` : path;
  };

  const services = [
    {
      name: translations.serviceCutting || "Cutting",
      href: getPath("/services/cutting"),
    },
    { name: translations.serviceColor || "Color", href: getPath("/services/color") },
    {
      name: translations.serviceTreatments || "Treatments",
      href: getPath("/services/treatments"),
    },
  ];

  return (
    <section className="pt-32 pb-24 min-h-screen relative overflow-hidden flex flex-col">
      <SEO
        title={(t as any).seoServicesTitle}
        description={(t as any).seoServicesDesc}
        breadcrumbs={[{ name: (t as any).navServices, path: getSeoPath("/services") }]}
      />
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={servicesImage}
          alt="Services Background"
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Title Section - Centered */}
        <div className="mb-12 text-center w-full mt-12 max-w-4xl mx-auto bg-white/95 backdrop-blur-sm p-8 md:p-12 rounded-lg shadow-lg">
          <h1 className="text-5xl md:text-7xl font-light tracking-widest text-black mb-8">
            {translations.servicesH1 || t.servicesTitle}
          </h1>
          <p className="text-lg md:text-xl font-light tracking-wide text-black/90">
             {translations.servicesIntro}
          </p>
        </div>

        {/* Services List - Centered and underlined, moved further down */}
        <div className="flex flex-col items-center space-y-12 mt-16 md:mt-32">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <Link href={service.href}>
                <h2 className="text-2xl md:text-4xl font-light uppercase tracking-[0.2em] text-white cursor-pointer pb-3 block border-b border-white/40 hover:border-white transition-all duration-300 drop-shadow-md">
                  {service.name}
                </h2>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

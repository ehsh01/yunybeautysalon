import { useLanguage } from "@/lib/language-context";
import { motion } from "framer-motion";
import { SEO } from "@/components/seo";
import treatmentsImage from "@assets/hair-treatment-services.webp";
import { useLocation } from "wouter";

export default function Treatments() {
  const { t, language } = useLanguage();
  const getSeoPath = (p: string) => (language === "es" ? `/es${p}` : p);
  // Cast t to any to access new properties
  const translations = t as any;
  const [_, setLocation] = useLocation();

  const getPath = (path: string) => {
    return language === 'es' ? `/es${path}` : path;
  };

  return (
    <section className="pt-32 pb-24 min-h-screen relative overflow-hidden flex flex-col items-center">
      <SEO
        title={(t as any).seoTreatmentsTitle}
        description={(t as any).seoTreatmentsDesc}
        breadcrumbs={[{ name: (t as any).navServices, path: getSeoPath("/services") }, { name: (t as any).serviceTreatments, path: getSeoPath("/services/treatments") }]}
      />
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={treatmentsImage}
          alt="Treatments Background"
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 w-full text-left bg-white/90 backdrop-blur-sm p-8 md:p-12 rounded-lg max-w-5xl mt-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-light tracking-widest text-primary mb-4"
        >
          {translations.treatmentsH1 || translations.serviceTreatments}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl font-light text-primary/80 mb-8 max-w-3xl leading-relaxed"
        >
          {translations.treatmentsDesc}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-24 h-1 bg-accent mb-12"
        />

        {/* Text paragraph removed as requested */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-primary space-y-4 mb-12"
        >
          <h2 className="sr-only">Available Treatments</h2>
          <p className="text-lg font-light uppercase tracking-wider">
            {translations.treatmentFusio}
          </p>
          <p className="text-lg font-light uppercase tracking-wider">
            {translations.treatmentChronologiste}
          </p>
          <p className="text-lg font-light uppercase tracking-wider">
            {translations.treatmentBrazilian}
          </p>
          <p className="text-lg font-light uppercase tracking-wider">
            {translations.treatmentOlaplex}
          </p>
          <p className="text-lg font-light uppercase tracking-wider">
            {translations.treatmentDeep}
          </p>
          <p className="text-lg font-light uppercase tracking-wider">
            {translations.treatmentKeratin}
          </p>
          <p className="text-lg font-light uppercase tracking-wider">
            {translations.treatmentSurgery}
          </p>
          <p className="text-lg font-light uppercase tracking-wider">
            {translations.treatmentBotox}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16"
        >
          <button
            onClick={() => setLocation(getPath("/book"))}
            className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 px-8 py-4 text-sm uppercase tracking-widest font-semibold shadow-none hover:shadow-lg"
          >
            {t.bookButtonMain}
          </button>
        </motion.div>
      </div>
    </section>
  );
}

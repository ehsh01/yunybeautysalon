import { useLanguage } from "@/lib/language-context";
import { motion } from "framer-motion";
import { SEO } from "@/components/seo";
import cuttingImage from "@assets/hair-cutting-services.webp";
import { useLocation } from "wouter";

export default function Cutting() {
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
        title={(t as any).seoCuttingTitle}
        description={(t as any).seoCuttingDesc}
        breadcrumbs={[{ name: (t as any).navServices, path: getSeoPath("/services") }, { name: (t as any).serviceCutting, path: getSeoPath("/services/cutting") }]}
      />
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={cuttingImage}
          alt="Cutting Services Background"
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-left w-full bg-white/90 backdrop-blur-sm p-8 md:p-12 rounded-lg max-w-5xl mt-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-light tracking-widest text-primary mb-4"
        >
          {translations.cuttingH1 || translations.cuttingTitle}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl font-light text-primary/80 mb-8 max-w-3xl leading-relaxed"
        >
          {translations.cuttingDesc}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-24 h-1 bg-accent mb-12"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <p className="text-xl md:text-2xl text-primary font-light italic mb-8">
            {translations.cuttingSubtitle ||
              "All cuts include wash and blow-dry."}
          </p>

          <div className="space-y-4 mb-12">
            {[
              translations.cutWomen || "Women’s Cut",
              translations.cutBangTrim || "Bang Trim",
              translations.cutMen || "Men’s Cut",
              translations.cutButterfly || "Butterfly Cut",
              translations.cutBob || "Bob Cut",
              translations.cutLayered || "Layered Cut",
              translations.cutBlowDry || "Blow-Dry",
            ].map((item, index) => (
              <h3
                key={index}
                className="text-lg md:text-xl text-primary font-medium tracking-wide"
              >
                {item}
              </h3>
            ))}
          </div>

          <h2 className="text-2xl md:text-3xl font-light tracking-widest text-primary mb-4">
            {translations.cuttingExtras || "Extras"}
          </h2>
          <p className="text-lg md:text-xl text-primary font-medium tracking-wide">
            {translations.cutFlatIron || "Flat Iron | Curls"}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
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

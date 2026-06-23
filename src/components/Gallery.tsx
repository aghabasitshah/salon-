import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const images = [
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595476108010-b4d1f100b1b1?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1510627489950-ccbfa41372e9?q=80&w=1000&auto=format&fit=crop"
];

export function Gallery() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [100, -50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [-50, -150]);
  const y4 = useTransform(scrollYProgress, [0, 1], [50, -100]);

  const transforms = [y1, y2, y3, y4];

  return (
    <section id="gallery" ref={containerRef} className="py-32 px-6 overflow-hidden bg-espresso text-cream">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        
        <div className="lg:w-1/3 z-10 relative">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="uppercase tracking-[0.2em] text-beige text-sm">Portfolio</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 mb-6 leading-tight">
              A Glimpse of <br/> Boulevard
            </h2>
            <p className="text-cream/70 font-light mb-8 max-w-sm">
              Discover our sanctuary of beauty. Follow us on Instagram for daily inspiration and transformative results.
            </p>
            <a href="#" className="border border-terracotta text-cream px-8 py-3 uppercase tracking-widest text-sm hover:bg-terracotta transition-colors duration-300">
              @boulevard.salonspa
            </a>
          </motion.div>
        </div>

        <div className="lg:w-2/3 w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[60vh] lg:h-[80vh]">
            {images.map((src, i) => (
              <motion.div 
                key={i}
                className="relative overflow-hidden group w-full h-full rounded-sm"
                style={{ y: transforms[i] }}
              >
                <div className="absolute inset-0 bg-espresso/40 z-10 transition-opacity duration-500 group-hover:opacity-0" />
                <img 
                  src={src} 
                  alt="Gallery image" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

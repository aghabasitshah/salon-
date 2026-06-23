import { useRef } from 'react';
import { motion, useInView } from 'motion/react';

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
        
        {/* Image Side */}
        <motion.div 
          ref={ref}
          className="w-full md:w-1/2 relative h-[600px]"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Animated Mask Reveal */}
          <motion.div
            className="absolute inset-0 bg-cream z-10 origin-bottom"
            initial={{ scaleY: 1 }}
            animate={isInView ? { scaleY: 0 } : { scaleY: 1 }}
            transition={{ duration: 1.5, ease: [0.7, 0, 0.3, 1] }}
          />
          <img 
            src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2669&auto=format&fit=crop" 
            alt="Luxury Spa Experience" 
            className="w-full h-full object-cover"
          />
          {/* Decorative element */}
          <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-terracotta/30 z-0 hidden md:block"></div>
        </motion.div>

        {/* Text Side */}
        <div className="w-full md:w-1/2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-espresso mb-8 leading-tight">
              A Beauty Experience <br/>
              <span className="italic font-light text-terracotta">Designed Around You</span>
            </h2>
            
            <p className="text-espresso/70 mb-8 font-light leading-relaxed text-lg text-balance">
              At Boulevard Salon & Spa, every detail is orchestrated to create an atmosphere of pure luxury and tranquility. Step into a world where advanced beauty techniques meet restorative wellness rituals.
            </p>
            
            <p className="text-espresso/70 mb-12 font-light leading-relaxed text-lg text-balance">
              Our master stylists and estheticians are dedicated to curating bespoke treatments that honor your unique beauty, leaving you rejuvenated, confident, and radiant.
            </p>

            <a href="#services" className="inline-block border-b border-espresso pb-2 uppercase tracking-widest text-sm text-espresso hover:text-terracotta hover:border-terracotta transition-colors">
              Discover Our Approach
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

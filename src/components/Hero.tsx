import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax and fade effects
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const imageOpacity1 = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const imageOpacity2 = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <div ref={containerRef} className="relative h-[150vh] bg-espresso">
      {/* Sticky container for the cinematic view */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Scene 1: Silk texture */}
        <motion.div
          className="absolute inset-0 w-full h-full"
          style={{ opacity: imageOpacity1, scale: imageScale }}
        >
          <div className="absolute inset-0 bg-espresso/30 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=2574&auto=format&fit=crop" 
            alt="Luxury Silk" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Scene 2: Salon Interior */}
        <motion.div
          className="absolute inset-0 w-full h-full"
          style={{ opacity: imageOpacity2, scale: imageScale }}
        >
          <div className="absolute inset-0 bg-espresso/40 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop" 
            alt="Salon Interior" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Overlay Content */}
        <motion.div 
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4"
          style={{ y: textY }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="text-beige tracking-[0.2em] uppercase text-sm md:text-base mb-6"
          >
            The Art of Transformation
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-cream max-w-4xl leading-tight mb-8"
          >
            Where Beauty <br /> Meets Luxury
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="text-beige/90 max-w-lg mx-auto text-lg mb-12 font-light"
          >
            Experience premium beauty treatments, wellness rituals, and personalized care in the heart of Karachi.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.8 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <a href="#book" className="bg-terracotta text-cream px-10 py-4 uppercase tracking-widest text-sm hover:bg-cream hover:text-espresso transition-colors duration-500">
              Book Your Appointment
            </a>
            <a href="#services" className="border border-beige/30 text-beige px-10 py-4 uppercase tracking-widest text-sm hover:border-beige hover:bg-beige/10 transition-colors duration-500">
              Explore Services
            </a>
          </motion.div>
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4 hidden md:flex"
        >
          <span className="text-beige/60 text-xs tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-beige/30 relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full h-full bg-terracotta"
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

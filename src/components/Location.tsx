import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

export function Location() {
  return (
    <section className="py-24 px-6 relative flex flex-col justify-center min-h-[60vh]">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-cream z-0"></div>
      
      <div className="max-w-5xl mx-auto w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white p-8 md:p-16 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-beige/20 flex flex-col md:flex-row gap-12"
        >
          <div className="md:w-1/2 flex flex-col justify-center">
            <h2 className="font-serif text-3xl mb-6 text-espresso">Visit Our Retreat</h2>
            
            <div className="flex items-start gap-4 mb-6">
              <MapPin className="text-terracotta shrink-0 mt-1" size={20} />
              <div>
                <h4 className="font-semibold text-espresso uppercase tracking-wider text-sm mb-2">Address</h4>
                <p className="text-espresso/70 font-light leading-relaxed">
                  Boulevard Salon & Spa<br />
                  Ground Floor, Plot 13C Nishat Lane 3,<br />
                  Ittehad Commercial Area,<br />
                  Phase 6 DHA Karachi,<br />
                  75500 Pakistan
                </p>
              </div>
            </div>

            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-terracotta text-cream px-8 py-3 text-center uppercase tracking-widest text-sm hover:bg-espresso transition-colors duration-300 mt-4 md:self-start"
            >
              Get Directions
            </a>
          </div>

          <div className="md:w-1/2 bg-beige/10 min-h-[300px] flex items-center justify-center border border-beige/30 overflow-hidden relative group cursor-pointer">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105 opacity-80" />
            <div className="absolute inset-0 bg-espresso/20" />
            <div className="relative z-10 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full text-sm font-medium tracking-widest text-espresso uppercase">
              View on Map
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

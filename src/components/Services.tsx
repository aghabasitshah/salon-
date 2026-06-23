import { motion } from 'motion/react';

const services = [
  {
    title: "Hair Styling",
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=2000&auto=format&fit=crop",
    desc: "Bespoke cuts, master coloring, and luxury treatments."
  },
  {
    title: "Skin Treatments",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2000&auto=format&fit=crop",
    desc: "Advanced clinical facials and radiant skincare rituals."
  },
  {
    title: "Makeup Artistry",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=2000&auto=format&fit=crop",
    desc: "Bridal elegance and flawless event makeup."
  },
  {
    title: "Spa & Wellness",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2000&auto=format&fit=crop",
    desc: "Restorative massages and holistic body therapies."
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-beige/20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="uppercase tracking-[0.2em] text-terracotta text-sm"
          >
            Our Offerings
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-serif text-4xl md:text-5xl mt-4 text-espresso"
          >
            Curated Beauty Services
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-6">
                <div className="absolute inset-0 bg-espresso/20 z-10 transition-opacity duration-500 group-hover:opacity-0" />
                
                {/* Image Scale on Hover */}
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                
                {/* Gold Border Animation */}
                <div className="absolute inset-4 border border-gold/0 z-20 transition-all duration-500 group-hover:border-gold/50 scale-95 group-hover:scale-100" />
              </div>
              
              <h3 className="font-serif text-2xl text-espresso mb-2 group-hover:text-terracotta transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-espresso/60 font-light text-sm">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

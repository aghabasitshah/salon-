import { motion } from 'motion/react';
import { Sparkles, Users, HeartHandshake, Droplets, Flower2 } from 'lucide-react';

const reasons = [
  { icon: Flower2, title: "Luxury Atmosphere", desc: "A tranquil environment designed to soothe the senses." },
  { icon: Users, title: "Expert Professionals", desc: "Master stylists and certified wellness therapists." },
  { icon: HeartHandshake, title: "Bespoke Treatments", desc: "Personalized care honoring your unique beauty." },
  { icon: Droplets, title: "Premium Products", desc: "Exclusive use of high-end international salon brands." },
  { icon: Sparkles, title: "Immaculate Hygiene", desc: "Stringent cleanliness and sterilization protocols." },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 px-6 bg-beige/20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:items-center">
        
        <div className="lg:w-1/3">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl text-espresso mb-6"
          >
            The Boulevard Difference
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-espresso/70 font-light mb-8"
          >
            We believe that true beauty services require an uncompromising commitment to quality, ambiance, and expertise.
          </motion.p>
        </div>

        <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col gap-4"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                <reason.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl text-espresso">{reason.title}</h3>
              <p className="text-sm font-light text-espresso/60">{reason.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

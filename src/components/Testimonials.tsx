import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const reviews = [
  {
    text: "Amazing service! Staff is professional and friendly. The salon is clean, comfortable, and the results were exactly what I wanted.",
    author: "Sheeza Sadiq"
  },
  {
    text: "Very relaxing experience. Great service and staff. Definitely visiting again.",
    author: "The Ethnic Stop"
  },
  {
    text: "Loved the ambiance and relaxing experience.",
    author: "Masooma Rizvi"
  }
];

export function Testimonials() {
  return (
    <section id="reviews" className="py-24 px-6 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center gap-1 mb-4 text-gold"
          >
             {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" strokeWidth={0} />)}
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl text-espresso mb-2"
          >
            Client Experiences
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-espresso/60"
          >
            4.9 ★ Rating on Google
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-beige/10 border border-beige/30 p-10 flex flex-col justify-between h-full hover:shadow-xl hover:shadow-beige/20 transition-all duration-500"
            >
              <p className="font-serif text-lg leading-relaxed text-espresso/80 italic mb-8">
                "{review.text}"
              </p>
              <div>
                <div className="w-10 h-[1px] bg-terracotta mb-4"></div>
                <p className="tracking-widest uppercase text-xs font-semibold text-espresso">
                  {review.author}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';

export function Appointment() {
  return (
    <section id="book" className="py-24 md:py-32 px-6 bg-cream">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="uppercase tracking-[0.2em] text-terracotta text-sm">Reservations</span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 mb-4 text-espresso">
            Reserve Your Beauty Experience
          </h2>
          <p className="text-espresso/60 font-light">
            Secure your time with our specialists. We will confirm your appointment shortly.
          </p>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-espresso font-semibold block">Full Name</label>
            <input 
              type="text" 
              className="w-full border-b border-espresso/30 bg-transparent py-3 focus:outline-none focus:border-terracotta transition-colors text-espresso"
              placeholder="Jane Doe"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-espresso font-semibold block">Phone Number</label>
            <input 
              type="tel" 
              className="w-full border-b border-espresso/30 bg-transparent py-3 focus:outline-none focus:border-terracotta transition-colors text-espresso"
              placeholder="+92 3XX XXXXXXX"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-espresso font-semibold block">Service Required</label>
            <select className="w-full border-b border-espresso/30 bg-transparent py-3 focus:outline-none focus:border-terracotta transition-colors text-espresso appearance-none">
              <option value="">Select a service</option>
              <option value="hair">Hair Styling & Color</option>
              <option value="skin">Skin Treatments</option>
              <option value="makeup">Bridal / Event Makeup</option>
              <option value="spa">Spa & Massage</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-espresso font-semibold block">Preferred Date</label>
            <input 
              type="date" 
              className="w-full border-b border-espresso/30 bg-transparent py-3 focus:outline-none focus:border-terracotta transition-colors text-espresso"
              required
            />
          </div>
          
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs uppercase tracking-widest text-espresso font-semibold block">Message (Optional)</label>
            <textarea 
              rows={4}
              className="w-full border-b border-espresso/30 bg-transparent py-3 focus:outline-none focus:border-terracotta transition-colors text-espresso resize-none"
              placeholder="Any specific requests or questions?"
            ></textarea>
          </div>
          
          <div className="md:col-span-2 text-center mt-8">
            <button 
              type="button" 
              className="bg-espresso text-cream hover:bg-terracotta px-12 py-4 uppercase tracking-widest text-sm transition-colors duration-500 w-full md:w-auto"
            >
              Book Your Appointment
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

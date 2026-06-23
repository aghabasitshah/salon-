export function Footer() {
  return (
    <footer className="bg-espresso text-cream py-20 px-6 font-light">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-cream/10 pb-16">
        
        <div className="md:col-span-1">
          <h2 className="font-serif text-3xl mb-6">BOULEVARD</h2>
          <p className="text-cream/60 text-sm leading-relaxed mb-6">
            A luxury beauty and wellness sanctuary where every woman feels seen, celebrated, and transformed.
          </p>
        </div>
        
        <div>
          <h4 className="uppercase tracking-widest text-xs font-semibold mb-6">Contact</h4>
          <ul className="space-y-4 text-cream/70 text-sm">
            <li className="hover:text-gold transition-colors"><a href="tel:+922135243636">+92 21 35243636</a></li>
            <li className="hover:text-gold transition-colors"><a href="mailto:info@boulevardsalon.com">info@boulevardsalon.com</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="uppercase tracking-widest text-xs font-semibold mb-6">Location</h4>
          <p className="text-cream/70 text-sm leading-relaxed">
            Ground Floor, Plot 13C<br />
            Nishat Lane 3, Phase 6 DHA<br />
            Karachi, 75500 Pakistan
          </p>
        </div>
        
        <div>
          <h4 className="uppercase tracking-widest text-xs font-semibold mb-6">Hours</h4>
          <ul className="space-y-4 text-cream/70 text-sm">
            <li className="flex justify-between"><span>Monday - Sunday</span> <span>11:00 AM - 8:00 PM</span></li>
          </ul>
          
          <div className="mt-8">
            <a 
              href="https://instagram.com/boulevard.salonspa" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block border border-cream/30 px-6 py-2 uppercase tracking-widest text-xs hover:bg-cream hover:text-espresso transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-cream/40">
        <p>&copy; {new Date().getFullYear()} Boulevard Salon & Spa. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cream transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

// Safely get Framer Motion from global scope
const { motion, useScroll, useTransform } = window['framer-motion'] || window.Motion || {};
const { useState, useEffect } = React;

// ==========================================
// SUB-COMPONENT: HERO SECTION (Wow-factor!)
// ==========================================
const Hero = () => {
  return (
    <section className="relative h-[120vh] overflow-hidden flex items-center justify-center bg-brown-950 text-cream-50">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brown-950 z-10" />
        <img
          src="https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?q=80&w=2400&auto=format&fit=crop"
          alt="Baking Hands"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-gold-300 uppercase tracking-[0.6em] text-sm mb-4 font-cinzel"
        >
          Master Bakers since 1994
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-6xl md:text-8xl lg:text-[10rem] font-playfair italic leading-[0.85] mb-8"
        >
          The <span className="text-gold-500">Art</span><br />
          of Baking
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-xl md:text-2xl max-w-2xl mx-auto opacity-80 mb-12 font-light"
        >
          Where tradition meets artistry, and every loaf tells a story of passion and perfection.
        </motion.p>

        <motion.button
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="relative group overflow-hidden bg-gold-500 text-brown-950 px-12 py-5 text-lg font-semibold uppercase tracking-widest"
        >
          <span className="relative z-10 transition-colors duration-300">Begin the Journey</span>
          <motion.div
            className="absolute inset-0 bg-cream-50"
            initial={{ x: "-100%" }}
            whileHover={{ x: "0%" }}
            transition={{ ease: "circOut", duration: 0.4 }}
          />
        </motion.button>
      </div>
    </section>
  );
};


// ==========================================
// SUB-COMPONENT: OUR STORY SECTION
// ==========================================
const OurStory = () => {
  return (
    <section className="py-32 px-6 bg-cream-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="rounded-3xl overflow-hidden shadow-2xl h-80 md:h-96"
          >
             <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1600" className="w-full h-full object-cover" alt="Old Bakery" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="rounded-3xl overflow-hidden shadow-2xl h-80 md:h-96 md:mt-12"
          >
             <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1600" className="w-full h-full object-cover" alt="Sourdough" />
          </motion.div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-gold-700 uppercase tracking-[0.4em] text-sm mb-4 font-cinzel"
          >
            Our Heritage
          </motion.p>
          
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-5xl font-playfair text-brown-950 mb-8"
          >
            Crafted with <span className="text-gold-600 italic">Passion</span> Since 1994
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl text-brown-800/80 leading-relaxed font-dmsans"
          >
            What started as a small family kitchen has grown into a haven for bread lovers. We still wake at 3 AM,
            we still use our grandmother's starter, and we still believe that great bread takes time.
          </motion.p>
        </div>
      </div>
    </section>
  );
};


// ==========================================
// SUB-COMPONENT: BENTO CARD
// ==========================================
const BentoCard = ({ title, image, children, size = "default" }) => {
  let gridClass = 'col-span-1 row-span-1';
  let imageHeight = 'h-48';
  
  if (size === 'large') {
    gridClass = 'col-span-2 row-span-2';
    imageHeight = 'h-64';
  }

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`bg-white rounded-2xl p-8 shadow-lg shadow-black/5 border border-amber-100 overflow-hidden product-card ${gridClass}`}
    >
      <div className={`relative ${imageHeight} overflow-hidden mb-6 rounded-xl`}>
        <motion.img
          src={image}
          alt={title}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.8 }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
      </div>
      <h3 className="text-2xl font-playfair mb-2 text-brown-950">{title}</h3>
      <p className="text-brown-700 font-dmsans">{children}</p>
    </motion.div>
  );
};


// ==========================================
// SUB-COMPONENT: BEST SELLERS (Bento Grid)
// ==========================================
const BestSellers = () => {
  const products = [
    { title: "Heritage Sourdough", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1200", desc: "Our signature 30-year-old starter creates a tangy, complex flavor.", size: "large" },
    { title: "French Croissants", image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?q=80&w=1200", desc: "128 layers of butter and flour.", size: "default" },
    { title: "Velvet Dream Cake", image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?q=80&w=1200", desc: "Belgian chocolate & Madagascar vanilla.", size: "default" },
    { title: "Artisan Bagels", image: "https://images.unsplash.com/photo-1518013431117-eb1446768585?q=80&w=1200", desc: "Boiled then baked to perfection.", size: "default" },
    { title: "Seasonal Tarts", image: "https://images.unsplash.com/photo-1508736940566-371a22931a81?q=80&w=1200", desc: "Freshest seasonal local fruits.", size: "default" }
  ];

  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-gold-700 uppercase tracking-[0.4em] text-sm mb-4 font-cinzel">Curated Selection</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-5xl font-playfair text-brown-950">Our Best Sellers</motion.h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 auto-rows-[minmax(300px,auto)]">
        {products.map((p, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6, ease: "backOut" }}
          >
            <BentoCard title={p.title} image={p.image} size={p.size}>{p.desc}</BentoCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};


// ==========================================
// SUB-COMPONENT: FOOTER
// ==========================================
const Footer = () => {
  return (
    <footer className="bg-brown-950 text-cream-50 py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h2 className="text-4xl font-playfair mb-6">Family <span className="text-gold-500">Bakery</span></h2>
          <p className="text-cream-50/70 mb-6 font-dmsans">Elevating the art of baking to a luxury experience. Every grain matters.</p>
          <div className="flex gap-4 text-2xl">
            {['Instagram', 'Facebook', 'Twitter'].map(icon => (
              <span key={icon} className="hover:text-gold-500 transition-colors cursor-pointer">
                {icon}
              </span>
            ))}
          </div>
        </div>
        
        <div>
            <h4 className="text-gold-500 font-cinzel uppercase tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-3 font-dmsans text-cream-50/70">
                {['Our Story', 'Menu', 'Gallery', 'Contact'].map(link => (
                    <li key={link} className="hover:text-gold-300 cursor-pointer transition-colors">{link}</li>
                ))}
            </ul>
        </div>

        <div>
            <h4 className="text-gold-500 font-cinzel uppercase tracking-widest mb-6">Find Us</h4>
            <div className="space-y-3 font-dmsans text-cream-50/70">
                <p>123 Baker Avenue, Beverly Hills</p>
                <p>(555) 888-0000</p>
                <p>excellence@familybakery.com</p>
            </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 text-center text-cream-50/50 text-sm">
        &copy; 2026 Family Bakery. Portfolio Project.
      </div>
    </footer>
  );
};


// ==========================================
// MAIN APP COMPONENT
// ==========================================
const App = () => {
  return (
    <div className="min-h-screen bg-cream-50">
      <Hero />
      <OurStory />
      <BestSellers />
      <Footer />
    </div>
  );
};

// Render the App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Menu, X, Scissors, MapPin, Phone, Clock, 
  MessageCircle, Star, ChevronRight, Instagram, Facebook 
} from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/2348028482375?text=Hello!%20I%27d%20like%20to%20inquire%20about%20your%20tailoring%20services.";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#FAF6F0]/95 backdrop-blur-sm shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#home" className="text-2xl font-serif font-bold text-primary tracking-tight">
            Flower House
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-text-main hover:text-secondary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Book Consultation
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-text-main"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 bg-[#FAF6F0] shadow-lg border-t border-accent py-4 px-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-text-main py-2 border-b border-accent/50"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-6 py-3 rounded-full text-center font-medium mt-4"
            >
              Book Consultation
            </a>
          </motion.div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/40 via-bg-main to-rose/10" />
            {/* Abstract floral shapes */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <span className="inline-block py-1 px-3 rounded-full bg-accent/50 text-secondary font-medium text-sm mb-6 border border-secondary/20">
                Ikorodu's Premier Fashion Destination
              </span>
              <h1 className="text-5xl md:text-7xl font-serif text-primary leading-tight mb-6">
                Where Fashion <br/>
                <span className="text-secondary italic">Blooms.</span>
              </h1>
              <p className="text-lg md:text-xl text-text-main/80 mb-10 max-w-lg leading-relaxed">
                Expert tailoring & bespoke fashion in the heart of Ikorodu, Lagos. We craft garments that celebrate your unique beauty.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group"
                >
                  Book a Consultation
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#gallery"
                  className="bg-transparent text-primary border border-primary px-8 py-4 rounded-full font-medium hover:bg-primary/5 transition-colors flex items-center justify-center"
                >
                  View Our Work
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden md:block h-[600px]"
            >
              <div className="absolute inset-0 bg-accent rounded-t-full overflow-hidden border-8 border-white shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?q=80&w=1000&auto=format&fit=crop" 
                  alt="Elegant tailoring fabric" 
                  className="w-full h-full object-cover opacity-90 mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative badge */}
              <div className="absolute bottom-12 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4">
                <div className="bg-accent p-3 rounded-full text-secondary">
                  <Star fill="currentColor" size={24} />
                </div>
                <div>
                  <p className="font-bold text-text-main">5.0 Rating</p>
                  <p className="text-sm text-text-main/70">Google Reviews</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="order-2 md:order-1 grid grid-cols-2 gap-4"
              >
                <div className="space-y-4 mt-8">
                  <img src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=600&auto=format&fit=crop" alt="Tailoring details" className="w-full h-64 object-cover rounded-2xl shadow-md" referrerPolicy="no-referrer" />
                  <div className="bg-accent p-6 rounded-2xl">
                    <h4 className="font-serif text-xl text-primary mb-2">24/7 Service</h4>
                    <p className="text-sm text-text-main/80">Always open to meet your fashion emergencies.</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-rose/10 p-6 rounded-2xl">
                    <h4 className="font-serif text-xl text-rose mb-2">Local & Trusted</h4>
                    <p className="text-sm text-text-main/80">Deeply rooted in the Igbogbo, Ikorodu community.</p>
                  </div>
                  <img src="https://images.unsplash.com/photo-1605289355680-75fb41239154?q=80&w=600&auto=format&fit=crop" alt="Sewing machine" className="w-full h-80 object-cover rounded-2xl shadow-md" referrerPolicy="no-referrer" />
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="order-1 md:order-2"
              >
                <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">A Tailor with Heart & Creativity</h2>
                <p className="text-lg text-text-main/80 mb-6 leading-relaxed">
                  At Flower House, we believe that clothing is an extension of your personality. Just like every flower is unique, every garment we craft is tailored specifically to your body and style.
                </p>
                <p className="text-lg text-text-main/80 mb-10 leading-relaxed">
                  Located in Igbogbo, Ikorodu, we blend traditional Nigerian fashion culture with modern aesthetics. Whether it's a bespoke Aso-Ebi for a weekend Owambe or a perfectly fitted suit, we bring your vision to life with expert craftsmanship.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 text-secondary"><Scissors size={20} /></div>
                    <div>
                      <h4 className="font-bold text-text-main">Expert Craftsmanship</h4>
                      <p className="text-sm text-text-main/70">Attention to every stitch</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 text-secondary"><Star size={20} /></div>
                    <div>
                      <h4 className="font-bold text-text-main">Affordable Pricing</h4>
                      <p className="text-sm text-text-main/70">Luxury within reach</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-bg-main relative">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">What We Create</h2>
              <p className="text-lg text-text-main/80">From everyday elegance to unforgettable occasion wear, our services cover all your fashion needs.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "Custom Tailoring",
                  desc: "Bespoke outfits designed and fitted perfectly to your unique measurements.",
                  icon: <Scissors size={28} />
                },
                {
                  title: "Occasion Wear",
                  desc: "Stunning Aso-Oke, Ankara, and Lace styles for weddings and special events.",
                  icon: <Star size={28} />
                },
                {
                  title: "Fabric Sourcing",
                  desc: "Expert assistance in selecting the highest quality fabrics for your designs.",
                  icon: <MapPin size={28} />
                },
                {
                  title: "Alterations",
                  desc: "Professional repairs and adjustments to breathe new life into your wardrobe.",
                  icon: <Clock size={28} />
                }
              ].map((service, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border border-accent/30"
                >
                  <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-serif text-primary mb-3">{service.title}</h3>
                  <p className="text-text-main/70 leading-relaxed">{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Our Craft in Bloom</h2>
                <p className="text-lg text-text-main/80">A glimpse into our recent creations and the beautiful people who wear them.</p>
              </div>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-secondary font-medium hover:text-primary transition-colors flex items-center gap-1">
                Follow on Instagram <ChevronRight size={16} />
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {/* Image 1 - Large */}
              <motion.div 
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                className="col-span-2 md:col-span-2 row-span-2 relative group rounded-2xl overflow-hidden aspect-square md:aspect-auto md:h-[600px]"
              >
                <img src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1000&auto=format&fit=crop" alt="Elegant African Fashion" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/40 mix-blend-multiply pointer-events-none" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8 pointer-events-none">
                  <p className="text-white font-serif text-2xl">Bespoke Ankara Gown</p>
                </div>
              </motion.div>

              {/* Image 2 */}
              <motion.div 
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                className="relative group rounded-2xl overflow-hidden aspect-square md:h-[288px]"
              >
                <img src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=600&auto=format&fit=crop" alt="Fabric details" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-br from-rose/20 to-accent/40 mix-blend-multiply pointer-events-none" />
              </motion.div>

              {/* Image 3 */}
              <motion.div 
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                className="relative group rounded-2xl overflow-hidden aspect-square md:h-[288px]"
              >
                <img src="https://images.unsplash.com/photo-1612423284934-2850a4ea6b0f?q=80&w=600&auto=format&fit=crop" alt="Men's tailoring" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/20 mix-blend-multiply pointer-events-none" />
              </motion.div>

              {/* Image 4 */}
              <motion.div 
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                className="relative group rounded-2xl overflow-hidden aspect-square md:h-[288px]"
              >
                <img src="https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?q=80&w=600&auto=format&fit=crop" alt="Sewing details" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-br from-accent/40 to-rose/20 mix-blend-multiply pointer-events-none" />
              </motion.div>

              {/* Image 5 */}
              <motion.div 
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                className="col-span-2 md:col-span-2 relative group rounded-2xl overflow-hidden h-48 md:h-[288px]"
              >
                <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop" alt="Fashion collection" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent mix-blend-multiply pointer-events-none" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="reviews" className="py-24 bg-accent/30 relative overflow-hidden">
          {/* Decorative curve */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-white rounded-b-[100%] scale-x-150 -translate-y-1/2" />
          
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">What Our Customers Say</h2>
              <div className="flex justify-center items-center gap-2 text-secondary">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" size={24} />)}
              </div>
              <p className="mt-4 text-text-main/80 font-medium">5.0 Rating on Google</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Barakat Salaudeen",
                  text: "It has a lot of flowers which signifies nature",
                  initial: "B"
                },
                {
                  name: "Christopher Joseph",
                  text: "Is in a nice view direction",
                  initial: "C"
                },
                {
                  name: "Yusuff Adekunle",
                  text: "So nice to be there",
                  initial: "Y"
                }
              ].map((review, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-sm relative"
                >
                  <div className="text-secondary mb-4 flex gap-1">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" size={16} />)}
                  </div>
                  <p className="text-lg text-text-main/80 italic mb-6">"{review.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center font-serif font-bold text-xl">
                      {review.initial}
                    </div>
                    <div>
                      <h4 className="font-bold text-text-main">{review.name}</h4>
                      <p className="text-sm text-text-main/60">Google Review</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">Come Find Us</h2>
                <p className="text-lg text-text-main/80 mb-10">
                  Ready to create something beautiful? Visit our shop in Ikorodu or send us a message on WhatsApp to start your fashion journey.
                </p>

                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-secondary shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-text-main text-lg">Address</h4>
                      <p className="text-text-main/70">70, Ilori Street, off Igbe Road<br/>Igbogbo, Ikorodu, Lagos, Nigeria</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-secondary shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-text-main text-lg">Phone</h4>
                      <p className="text-text-main/70">0802 848 2375</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-secondary shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-text-main text-lg">Hours</h4>
                      <p className="text-text-main/70">Open 24 Hours<br/>Monday - Sunday</p>
                    </div>
                  </div>
                </div>

                <a 
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-white px-8 py-4 rounded-full font-medium hover:bg-[#20bd5a] transition-colors inline-flex items-center gap-3 shadow-lg shadow-[#25D366]/20"
                >
                  <MessageCircle size={24} />
                  Chat With Us on WhatsApp
                </a>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="h-[500px] rounded-3xl overflow-hidden shadow-xl border-8 border-accent/20"
              >
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.266205799307!2d3.518683!3d6.551187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103be8c4f4f4f4f4%3A0x4f4f4f4f4f4f4f4f!2sIgbogbo%2C%20Ikorodu!5e0!3m2!1sen!2sng!4v1620000000000!5m2!1sen!2sng" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Flower House Location"
                ></iframe>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <h3 className="text-3xl font-serif font-bold mb-4">Flower House</h3>
              <p className="text-white/70 max-w-sm mb-8">
                Where Fashion Blooms. Expert tailoring and bespoke fashion in the heart of Ikorodu, Lagos.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors">
                  <Facebook size={20} />
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#25D366] transition-colors">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-accent">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-white/70 hover:text-white transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-accent">Contact</h4>
              <ul className="space-y-3 text-white/70">
                <li>70, Ilori Street, off Igbe Rd</li>
                <li>Igbogbo, Ikorodu, Lagos</li>
                <li>0802 848 2375</li>
                <li className="text-secondary font-medium mt-4">Open 24 Hours</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/50 text-sm">
            <p>© 2025 Flower House. All rights reserved.</p>
            <p>Designed with elegance in Lagos.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group"
        aria-label="Chat with us on WhatsApp"
      >
        <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        <MessageCircle size={32} />
        
        {/* Tooltip */}
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-text-main text-sm font-medium px-4 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Chat with us!
        </span>
      </a>
    </div>
  );
}

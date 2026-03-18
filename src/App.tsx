import { motion } from "motion/react";
import { 
  Scissors, 
  Sparkles, 
  Palette, 
  User, 
  Heart, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  MessageCircle,
  Star,
  CheckCircle2,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

const SERVICES = [
  {
    title: "Haircut & Styling",
    description: "Expert cuts and styles tailored to your face shape and personality.",
    icon: <Scissors className="w-6 h-6" />,
  },
  {
    title: "Hair Spa",
    description: "Deep conditioning treatments to restore shine and health to your hair.",
    icon: <Sparkles className="w-6 h-6" />,
  },
  {
    title: "Hair Coloring",
    description: "From subtle highlights to bold transformations using premium colors.",
    icon: <Palette className="w-6 h-6" />,
  },
  {
    title: "Facial & Skin Care",
    description: "Rejuvenating facials for a glowing, healthy complexion.",
    icon: <User className="w-6 h-6" />,
  },
  {
    title: "Bridal Makeup",
    description: "Exquisite bridal looks to make your special day unforgettable.",
    icon: <Heart className="w-6 h-6" />,
  },
  {
    title: "Party Makeup",
    description: "Glamorous makeup for any occasion, from subtle to dramatic.",
    icon: <Star className="w-6 h-6" />,
  },
  {
    title: "Manicure & Pedicure",
    description: "Relaxing nail care services for perfectly groomed hands and feet.",
    icon: <Sparkles className="w-6 h-6" />,
  },
  {
    title: "Threading & Waxing",
    description: "Precise hair removal services for smooth, clean skin.",
    icon: <User className="w-6 h-6" />,
  },
];

const WHY_CHOOSE_US = [
  { title: "Experienced Stylists", icon: <User className="w-5 h-5" /> },
  { title: "Premium Products", icon: <Sparkles className="w-5 h-5" /> },
  { title: "Hygienic Environment", icon: <CheckCircle2 className="w-5 h-5" /> },
  { title: "Affordable Pricing", icon: <Palette className="w-5 h-5" /> },
  { title: "Friendly Staff", icon: <Heart className="w-5 h-5" /> },
  { title: "Modern Equipment", icon: <Scissors className="w-5 h-5" /> },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    text: "The best salon experience in Asalpha! The staff is so professional and the environment is very hygienic.",
    rating: 5,
  },
  {
    name: "Rahul Mehta",
    text: "Got a haircut and hair spa. Extremely satisfied with the results. Highly recommended for men too!",
    rating: 5,
  },
  {
    name: "Anjali Gupta",
    text: "Their bridal makeup is just amazing. They made me look exactly how I wanted on my big day.",
    rating: 5,
  },
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800",
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('hero')}>
            <span className={`text-2xl font-serif font-bold ${scrolled ? "text-salon-dark" : "text-white"}`}>
              Trupti <span className="text-salon-gold">Salon</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {['About', 'Services', 'Gallery', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm font-medium transition-colors hover:text-salon-gold ${scrolled ? "text-salon-dark" : "text-white"}`}
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-salon-gold text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-opacity-90 transition-all"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={scrolled ? "text-salon-dark" : "text-white"}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg py-4 px-4 flex flex-col space-y-4"
          >
            {['About', 'Services', 'Gallery', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-left text-salon-dark font-medium py-2 border-b border-gray-100"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-salon-gold text-white px-6 py-3 rounded-full text-center font-semibold"
            >
              Book Appointment
            </button>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920" 
            alt="Salon Interior" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif text-white mb-6"
          >
            Trupti Hair & Beauty Salon
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 mb-10 font-light"
          >
            Professional Hair & Beauty Services in Asalpha, Mumbai
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-salon-gold text-white px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform shadow-lg"
            >
              Book Appointment
            </button>
            <a 
              href="tel:+919821746963"
              className="bg-white text-salon-dark px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform shadow-lg flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" /> Call Now
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-24 bg-salon-beige/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-salon-gold font-semibold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
              <h2 className="text-4xl font-serif mb-6">A Trusted Beauty Destination</h2>
              <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                Trupti Hair & Beauty Salon is a premier unisex beauty destination in Asalpha, Mumbai. We pride ourselves on offering high-quality hair, skin, and grooming services in a professional and hygienic environment. Our team of experienced stylists and therapists are dedicated to enhancing your natural beauty using premium products and modern techniques. Whether you're looking for a simple haircut or a complete bridal transformation, we ensure a personalized experience that leaves you feeling refreshed and confident.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="bg-salon-pink p-2 rounded-full">
                    <CheckCircle2 className="text-salon-gold w-5 h-5" />
                  </div>
                  <span className="font-medium">Hygienic Setup</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-salon-pink p-2 rounded-full">
                    <CheckCircle2 className="text-salon-gold w-5 h-5" />
                  </div>
                  <span className="font-medium">Expert Staff</span>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800" 
                alt="Salon Experience" 
                className="rounded-2xl shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-6 -right-6 w-full h-full border-2 border-salon-gold rounded-2xl z-0" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-salon-gold font-semibold tracking-widest uppercase text-sm mb-4 block">What We Do</span>
            <h2 className="text-4xl font-serif">Our Premium Services</h2>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-white border border-gray-100 hover:border-salon-gold transition-all hover:shadow-xl group"
              >
                <div className="w-12 h-12 bg-salon-pink rounded-xl flex items-center justify-center text-salon-gold mb-6 group-hover:bg-salon-gold group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-salon-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-salon-gold font-semibold tracking-widest uppercase text-sm mb-4 block">Excellence</span>
              <h2 className="text-4xl font-serif mb-8">Why Choose Trupti Salon?</h2>
              <div className="grid sm:grid-cols-2 gap-8">
                {WHY_CHOOSE_US.map((item, index) => (
                  <motion.div 
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="bg-white/10 p-3 rounded-lg text-salon-gold">
                      {item.icon}
                    </div>
                    <span className="font-medium">{item.title}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-full border-2 border-salon-gold/30 absolute -inset-4 animate-pulse" />
              <img 
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800" 
                alt="Professional Stylist" 
                className="rounded-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-salon-gold font-semibold tracking-widest uppercase text-sm mb-4 block">Portfolio</span>
            <h2 className="text-4xl font-serif">Our Work Gallery</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY_IMAGES.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="aspect-square overflow-hidden rounded-xl group cursor-pointer"
              >
                <img 
                  src={img} 
                  alt={`Gallery ${index}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-salon-pink/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-salon-gold font-semibold tracking-widest uppercase text-sm mb-4 block">Reviews</span>
            <h2 className="text-4xl font-serif">What Our Clients Say</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm relative"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-salon-gold text-salon-gold" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-salon-beige rounded-full flex items-center justify-center font-bold text-salon-gold">
                    {t.name[0]}
                  </div>
                  <span className="font-bold">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-serif mb-8">Visit Our Salon</h2>
              <div className="space-y-6 mb-10">
                <div className="flex gap-4">
                  <div className="bg-salon-pink p-3 rounded-lg text-salon-gold h-fit">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Address</h4>
                    <p className="text-gray-600">8/8 Maratha, Sahakar Niwas, Kailash Puram Rd,<br />Bandi Bazaar, Nair Wadi, Asalpha,<br />Mumbai, Maharashtra 400072, India</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-salon-pink p-3 rounded-lg text-salon-gold h-fit">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone</h4>
                    <p className="text-gray-600">+91 9821746963</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-salon-pink p-3 rounded-lg text-salon-gold h-fit">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Opening Hours</h4>
                    <p className="text-gray-600">Mon - Sun: 10:00 AM - 9:00 PM</p>
                  </div>
                </div>
              </div>
              
              <div className="rounded-2xl overflow-hidden h-[300px] shadow-lg border border-gray-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.473523456789!2d72.89876543210987!3d19.08765432109876!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c7b8e9f0a1b2%3A0xc3d4e5f6a7b8c9d0!2sTrupti%20Hair%20%26%20Beauty%20Salon!5e0!3m2!1sen!2sin!4v1234567890123" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <div className="bg-salon-beige/20 p-8 md:p-12 rounded-3xl">
              <h3 className="text-2xl font-serif mb-6">Book an Appointment</h3>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-salon-gold outline-none transition-all" />
                  <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-salon-gold outline-none transition-all" />
                </div>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-salon-gold outline-none transition-all bg-white">
                  <option value="">Select Service</option>
                  {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                </select>
                <textarea placeholder="Message (Optional)" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-salon-gold outline-none transition-all"></textarea>
                <button className="w-full bg-salon-gold text-white py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all shadow-lg">
                  Send Request
                </button>
              </form>
              
              <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col items-center">
                <p className="text-gray-500 mb-4">Or chat with us on WhatsApp</p>
                <a 
                  href="https://wa.me/919821746963" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#25D366] text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                >
                  <MessageCircle className="w-5 h-5" /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-salon-gold">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-8">Ready for a Beautiful Transformation?</h2>
          <button 
            onClick={() => scrollToSection('contact')}
            className="bg-white text-salon-gold px-10 py-4 rounded-full text-xl font-bold hover:bg-salon-beige transition-colors shadow-2xl"
          >
            Book Your Appointment Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-salon-dark text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <span className="text-2xl font-serif font-bold mb-6 block">
                Trupti <span className="text-salon-gold">Salon</span>
              </span>
              <p className="text-gray-400 text-sm leading-relaxed">
                Your destination for premium hair and beauty services in the heart of Mumbai. We believe in beauty with a personal touch.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><button onClick={() => scrollToSection('hero')} className="hover:text-salon-gold transition-colors">Home</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-salon-gold transition-colors">About Us</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-salon-gold transition-colors">Services</button></li>
                <li><button onClick={() => scrollToSection('gallery')} className="hover:text-salon-gold transition-colors">Gallery</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Contact Us</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li className="flex gap-3">
                  <MapPin className="w-4 h-4 text-salon-gold shrink-0" />
                  <span>Asalpha, Mumbai, Maharashtra 400072</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="w-4 h-4 text-salon-gold shrink-0" />
                  <span>+91 9821746963</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-salon-gold transition-all"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-salon-gold transition-all"><Facebook className="w-5 h-5" /></a>
                <a href="https://wa.me/919821746963" className="bg-white/10 p-3 rounded-full hover:bg-salon-gold transition-all"><MessageCircle className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/10 text-center text-gray-500 text-xs">
            <p>&copy; {new Date().getFullYear()} Trupti Hair & Beauty Salon. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

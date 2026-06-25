import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const tempErrors: Partial<FormState> = {};
    if (!formData.fullName.trim()) tempErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) tempErrors.phone = 'Phone number is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
    }
  };

  return (
    <section id="contact" className="bg-brand-dark text-white py-24 relative overflow-hidden">
      {/* Background neon glows */}
      <div className="absolute top-1/2 left-[10%] -translate-y-1/2 w-80 h-80 rounded-full bg-brand-blue/15 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            <div>
              <span className="text-xs md:text-sm font-bold tracking-widest text-brand-blue uppercase mb-3 block">
                Get In Touch
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">
                Let's Connect
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8 max-w-sm">
                Ready to accelerate your business with custom software development and future-ready technology solutions? Contact our worldwide locations.
              </p>
            </div>

            <div className="space-y-8">
              {/* Email */}
              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-brand-blue group-hover:border-brand-blue/20 transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold font-mono">Email Us</p>
                  <a href="mailto:info@dataapps.com" className="text-sm text-gray-200 hover:text-brand-blue transition-colors">
                    info@dataapps.com
                  </a>
                </div>
              </div>

              {/* Phones */}
              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-brand-blue group-hover:border-brand-blue/20 transition-all duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-gray-500 uppercase font-semibold font-mono">Call Us</p>
                  <p className="text-sm text-gray-200">
                    India: <a href="tel:+919895553353" className="hover:text-brand-blue transition-colors">+91 9895553353</a>
                  </p>
                  <p className="text-sm text-gray-200">
                    Canada: <a href="tel:+16479012007" className="hover:text-brand-blue transition-colors">+1 (647) 901-2007</a>
                  </p>
                  <p className="text-sm text-gray-200">
                    UK: <a href="tel:+447424075734" className="hover:text-brand-blue transition-colors">+44 7424 075734</a>
                  </p>
                </div>
              </div>

              {/* Locations */}
              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-brand-blue group-hover:border-brand-blue/20 transition-all duration-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-gray-500 uppercase font-semibold font-mono">Our Global Locations</p>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase">India</p>
                    <p className="text-sm text-gray-200">UL Cyberpark, Calicut, Kerala, India</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase">Canada</p>
                    <p className="text-sm text-gray-200">42, 60 Brickyard Way, Brampton, ON L6V 4P1</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase">United Kingdom</p>
                    <p className="text-sm text-gray-200">36 St. Annes Road, Manchester, M21 8TR</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-7">
            <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 md:p-10 relative overflow-hidden shadow-2xl backdrop-blur-md">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Full Name */}
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 font-mono">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className={`w-full px-5 py-3.5 bg-white/[0.03] border rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:bg-white/[0.05] transition-all duration-200 ${
                          errors.fullName ? 'border-red-500' : 'border-white/10 focus:border-brand-blue'
                        }`}
                        placeholder="Your Name"
                      />
                      {errors.fullName && <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.fullName}</p>}
                    </div>

                    {/* Email and Phone */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 font-mono">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full px-5 py-3.5 bg-white/[0.03] border rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:bg-white/[0.05] transition-all duration-200 ${
                            errors.email ? 'border-red-500' : 'border-white/10 focus:border-brand-blue'
                          }`}
                          placeholder="your.email@example.com"
                        />
                        {errors.email && <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 font-mono">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={`w-full px-5 py-3.5 bg-white/[0.03] border rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:bg-white/[0.05] transition-all duration-200 ${
                            errors.phone ? 'border-red-500' : 'border-white/10 focus:border-brand-blue'
                          }`}
                          placeholder="Your Phone Number"
                        />
                        {errors.phone && <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 font-mono">
                        Message
                      </label>
                      <textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows={4}
                        className={`w-full px-5 py-3.5 bg-white/[0.03] border rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:bg-white/[0.05] resize-none transition-all duration-200 ${
                          errors.message ? 'border-red-500' : 'border-white/10 focus:border-brand-blue'
                        }`}
                        placeholder="Tell us about your requirements..."
                      />
                      {errors.message && <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.message}</p>}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-4 bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold rounded-full shadow-lg transition-all duration-300 cursor-pointer"
                    >
                      Send Message
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    className="flex flex-col items-center justify-center py-16 text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-8 h-8 text-emerald-500 animate-bounce" />
                    </div>
                    <h3 className="font-heading font-extrabold text-2xl text-white mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-gray-400 text-sm max-w-sm mb-8">
                      Thank you for contacting us, {formData.fullName}. Our team will get back to you shortly.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          fullName: '',
                          email: '',
                          phone: '',
                          message: ''
                        });
                      }}
                      className="px-6 py-2.5 bg-white/5 border border-white/10 hover:border-brand-blue hover:bg-brand-blue/10 text-gray-300 hover:text-white text-xs font-bold rounded-full transition-all duration-300 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

import { MapPin, Phone, Mail, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-white border-t border-gray-100">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16">
                    <div className="space-y-10">
                        <div>
                            <span className="text-gold-dark text-xs font-bold tracking-widest uppercase block mb-2">Get in Touch</span>
                            <h2 className="text-4xl md:text-5xl font-serif text-charcoal">Visit Our Clinic</h2>
                        </div>

                        <p className="text-gray-600 font-light text-lg leading-relaxed">
                            Experience world-class aesthetic care in a serene, luxurious environment. We are conveniently located in the heart of Madurai.
                        </p>

                        <div className="space-y-8 pt-4">
                            <div className="flex items-start gap-6 group cursor-pointer">
                                <div className="w-12 h-12 bg-white border border-gold-primary/20 rounded-full flex items-center justify-center text-gold-primary group-hover:bg-gold-gradient group-hover:text-charcoal group-hover:border-transparent transition-all duration-300 shadow-sm">
                                    <MapPin size={22} />
                                </div>
                                <div>
                                    <h4 className="font-cinzel font-bold text-charcoal text-lg group-hover:text-gold-dark transition-colors">Address</h4>
                                    <p className="text-gray-500 font-light mt-1">80 Feet Road Anna Nagar,<br />Madurai, Tamil Nadu 625020</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group cursor-pointer">
                                <div className="w-12 h-12 bg-white border border-gold-primary/20 rounded-full flex items-center justify-center text-gold-primary group-hover:bg-gold-gradient group-hover:text-charcoal group-hover:border-transparent transition-all duration-300 shadow-sm">
                                    <Phone size={22} />
                                </div>
                                <div>
                                    <h4 className="font-cinzel font-bold text-charcoal text-lg group-hover:text-gold-dark transition-colors">Phone</h4>
                                    <p className="text-gray-500 font-light mt-1">+91 74186 23366</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group cursor-pointer">
                                <div className="w-12 h-12 bg-white border border-gold-primary/20 rounded-full flex items-center justify-center text-gold-primary group-hover:bg-gold-gradient group-hover:text-charcoal group-hover:border-transparent transition-all duration-300 shadow-sm">
                                    <Mail size={22} />
                                </div>
                                <div>
                                    <h4 className="font-cinzel font-bold text-charcoal text-lg group-hover:text-gold-dark transition-colors">Email</h4>
                                    <p className="text-gray-500 font-light mt-1">skinstoryaesthetics@gmail.com</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8">
                            <h4 className="font-bold text-charcoal mb-6 text-sm uppercase tracking-widest">Connect With Us</h4>
                            <div className="flex gap-4">
                                <a href="#" className="w-12 h-12 rounded-full border border-gold-primary/20 bg-white flex items-center justify-center text-gold-primary hover:bg-gold-gradient hover:text-charcoal hover:border-transparent transition-all duration-300 shadow-sm hover:shadow-lg hover:scale-110"><Instagram size={20} /></a>
                                <a href="#" className="w-12 h-12 rounded-full border border-gold-primary/20 bg-white flex items-center justify-center text-gold-primary hover:bg-gold-gradient hover:text-charcoal hover:border-transparent transition-all duration-300 shadow-sm hover:shadow-lg hover:scale-110"><Facebook size={20} /></a>
                                <a href="#" className="w-12 h-12 rounded-full border border-gold-primary/20 bg-white flex items-center justify-center text-gold-primary hover:bg-gold-gradient hover:text-charcoal hover:border-transparent transition-all duration-300 shadow-sm hover:shadow-lg hover:scale-110"><Youtube size={20} /></a>
                            </div>
                        </div>
                    </div>

                    <div className="h-[400px] lg:h-full min-h-[500px] rounded-3xl overflow-hidden shadow-2xl border-[8px] border-white bg-gray-100 relative group">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62907.3887013897!2d78.07660683647355!3d9.925200778536836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c582b1189633%3A0xdc955b7264f63933!2sMadurai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0 filter grayscale opacity-80 hover:filter-none hover:opacity-100 transition-all duration-700"
                        ></iframe>
                        <div className="absolute bottom-6 left-6 bg-white py-3 px-6 rounded-lg shadow-lg">
                            <p className="font-serif font-bold text-charcoal">Skin Story Clinic</p>
                            <p className="text-xs text-gray-500">Madurai, TN</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

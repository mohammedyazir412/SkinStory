'use client';

import { useState } from 'react';
import { User, Phone, Mail, MessageSquare, ChevronRight, AlertCircle, Loader2, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactForm() {
    const [formData, setFormData] = useState<{
        name: string;
        phone: string;
        email: string;
        message: string;
    }>({
        name: '',
        phone: '',
        email: '',
        message: ''
    });

    const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string; message?: string }>({});
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const validate = () => {
        const newErrors: typeof errors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';

        // Basic 10-digit phone validation
        const phoneRegex = /^[0-9]{10}$/;
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
            newErrors.phone = 'Enter a valid 10-digit number';
        }

        // Email validation (optional but if provided must be valid)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (formData.email && !emailRegex.test(formData.email)) {
            newErrors.email = 'Enter a valid email address';
        }

        if (!formData.message.trim()) newErrors.message = 'Message is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            setIsLoading(true);

            // Simulate processing delay (2 seconds)
            await new Promise(resolve => setTimeout(resolve, 2000));

            setIsLoading(false);
            setShowSuccess(true);

            // Construct WhatsApp Message
            const message = `New Contact Inquiry! \n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email || 'Not provided'}\n\nMessage:\n${formData.message}\n\nPlease respond at your earliest convenience.`;
            const whatsappUrl = `https://wa.me/917418623366?text=${encodeURIComponent(message)}`;

            // Wait 2 seconds to show success message, then redirect and reset
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');

                setFormData({
                    name: '',
                    phone: '',
                    email: '',
                    message: ''
                });
                setErrors({});
                setShowSuccess(false);
            }, 2000);
        }
    };

    return (
        <div className="bg-white/80 backdrop-blur-md p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-gold-primary/20 shadow-2xl shadow-gold-primary/10 relative overflow-hidden">
            {/* Decorative Glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-gold-primary/20 rounded-full blur-3xl pointer-events-none" />

            {/* Success Overlay */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-center"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", duration: 0.6 }}
                            className="w-16 h-16 sm:w-20 sm:h-20 bg-gold-primary/10 rounded-full flex items-center justify-center mb-4 sm:mb-6"
                        >
                            <CheckCircle className="text-gold-primary w-8 h-8 sm:w-10 sm:h-10" />
                        </motion.div>
                        <h4 className="text-xl sm:text-2xl font-bold text-charcoal mb-2">Message Sent!</h4>
                        <p className="text-gray-500 text-xs sm:text-sm mb-4 sm:mb-6">Redirecting to WhatsApp...</p>
                        <div className="h-1 w-24 sm:w-32 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 2 }}
                                className="h-full bg-gold-primary"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Loading Overlay */}
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl"
                    >
                        <Loader2 className="w-10 h-10 sm:w-12 sm:h-12 text-gold-primary animate-spin mb-3 sm:mb-4" />
                        <p className="text-charcoal font-medium animate-pulse text-sm sm:text-base">Sending your message...</p>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="text-center mb-5 sm:mb-6 md:mb-8 relative z-10">
                <h2 className="text-3xl text-charcoal">Send Us a Message</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 relative z-10 transition-opacity duration-300" style={{ opacity: isLoading || showSuccess ? 0.2 : 1 }}>
                {/* Name Input */}
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
                        <User className="text-gold-dark/50 group-focus-within:text-gold-primary transition-colors w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <input
                        type="text"
                        className={`w-full bg-white border-2 ${errors.name ? 'border-red-400' : 'border-gold-primary/20'} focus:border-gold-primary/50 text-charcoal placeholder-gray-500 text-base rounded-full py-3 sm:py-4 pl-11 sm:pl-14 pr-5 sm:pr-6 outline-none shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] focus:shadow-[0_0_20px_-5px_rgba(212,175,55,0.4)] transition-all duration-300`}
                        placeholder="Your Full Name"
                        aria-label="Your full name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => {
                            const val = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                            setFormData({ ...formData, name: val });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                    />
                    {errors.name && <span className="absolute right-4 sm:right-6 top-3 sm:top-4 text-red-500"><AlertCircle size={16} className="sm:w-[18px] sm:h-[18px]" /></span>}
                </div>
                {errors.name && <p role="alert" className="-mt-3 pl-5 text-sm text-red-700">{errors.name}</p>}

                {/* Phone Input */}
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
                        <Phone className="text-gold-dark/50 group-focus-within:text-gold-primary transition-colors w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <input
                        type="tel"
                        className={`w-full bg-white border-2 ${errors.phone ? 'border-red-400' : 'border-gold-primary/20'} focus:border-gold-primary/50 text-charcoal placeholder-gray-500 text-base rounded-full py-3 sm:py-4 pl-11 sm:pl-14 pr-5 sm:pr-6 outline-none shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] focus:shadow-[0_0_20px_-5px_rgba(212,175,55,0.4)] transition-all duration-300`}
                        placeholder="Phone Number"
                        aria-label="Phone number"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, '');
                            setFormData({ ...formData, phone: val });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                    />
                    {errors.phone && <span className="absolute right-4 sm:right-6 top-3 sm:top-4 text-red-500"><AlertCircle size={16} className="sm:w-[18px] sm:h-[18px]" /></span>}
                </div>
                {errors.phone && <p role="alert" className="-mt-3 pl-5 text-sm text-red-700">{errors.phone}</p>}

                {/* Email Input (Optional) */}
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
                        <Mail className="text-gold-dark/50 group-focus-within:text-gold-primary transition-colors w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <input
                        type="email"
                        className={`w-full bg-white border-2 ${errors.email ? 'border-red-400' : 'border-gold-primary/20'} focus:border-gold-primary/50 text-charcoal placeholder-gray-500 text-base rounded-full py-3 sm:py-4 pl-11 sm:pl-14 pr-5 sm:pr-6 outline-none shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] focus:shadow-[0_0_20px_-5px_rgba(212,175,55,0.4)] transition-all duration-300`}
                        placeholder="Email Address (Optional)"
                        aria-label="Email address, optional"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                    />
                    {errors.email && <span className="absolute right-4 sm:right-6 top-3 sm:top-4 text-red-500"><AlertCircle size={16} className="sm:w-[18px] sm:h-[18px]" /></span>}
                </div>
                {errors.email && <p role="alert" className="-mt-3 pl-5 text-sm text-red-700">{errors.email}</p>}

                {/* Message Textarea */}
                <div className="relative group">
                    <div className="absolute top-3 sm:top-4 left-0 pl-4 sm:pl-5 flex items-start pointer-events-none">
                        <MessageSquare className="text-gold-dark/50 group-focus-within:text-gold-primary transition-colors w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <textarea
                        className={`w-full bg-white border-2 ${errors.message ? 'border-red-400' : 'border-gold-primary/20'} focus:border-gold-primary/50 text-charcoal placeholder-gray-500 text-base rounded-xl sm:rounded-2xl py-3 sm:py-4 pl-11 sm:pl-14 pr-5 sm:pr-6 outline-none shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] focus:shadow-[0_0_20px_-5px_rgba(212,175,55,0.4)] transition-all duration-300 resize-none`}
                        placeholder="How can we help you?"
                        aria-label="How can we help you?"
                        rows={3}
                        value={formData.message}
                        onChange={(e) => {
                            setFormData({ ...formData, message: e.target.value });
                            if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                    />
                    {errors.message && <span className="absolute right-4 sm:right-6 top-3 sm:top-4 text-red-500"><AlertCircle size={16} className="sm:w-[18px] sm:h-[18px]" /></span>}
                </div>
                {errors.message && <p role="alert" className="-mt-3 pl-5 text-sm text-red-700">{errors.message}</p>}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isLoading || showSuccess}
                    className="w-full bg-gold-gradient text-charcoal font-bold py-3.5 sm:py-4 rounded-full shadow-[0_10px_30px_-10px_rgba(212,175,55,0.6)] hover:shadow-[0_15px_35px_-10px_rgba(212,175,55,0.7)] hover:scale-[1.02] transition-all text-base flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span>{isLoading ? 'Sending...' : 'Send Message'}</span>
                    {!isLoading && !showSuccess && <ChevronRight size={14} className="sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />}
                </button>
            </form>
        </div>
    );
}

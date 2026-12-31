'use client';

import { useCallback, useState } from 'react';
import { User, Phone, Mail, MessageSquare, ChevronRight, AlertCircle } from 'lucide-react';
import Toast, { type ToastMessage } from './Toast';
import WhatsAppStep from './WhatsAppStep';
import { trackLead } from '../lib/analytics';
import { cleanName, cleanPhone } from '../lib/formInput';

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
    const [whatsappUrl, setWhatsappUrl] = useState('');
    const [toast, setToast] = useState<ToastMessage | null>(null);
    const closeToast = useCallback(() => setToast(null), []);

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

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) {
            setToast({ type: 'error', title: 'Please check the form', text: 'Fill in the fields marked in red.' });
            return;
        }

        const message = `New Contact Inquiry! \n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email || 'Not provided'}\n\nMessage:\n${formData.message}\n\nPlease respond at your earliest convenience.`;
        const url = `https://wa.me/917418623366?text=${encodeURIComponent(message)}`;
        setWhatsappUrl(url);
        trackLead('contact_form');
        setToast({ type: 'success', title: 'Your message is ready', text: 'Press Send in WhatsApp to finish.' });

        // Browsers block new tabs that open long after the click, so keep this short. The "Open WhatsApp" button is there if it is blocked.
        setTimeout(() => window.open(url, '_blank', 'noopener'), 700);
    };

    return (
        <div className="bg-white/80 backdrop-blur-md p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-gold-primary/20 shadow-2xl shadow-gold-primary/10 relative overflow-hidden">
            {/* Decorative Glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-gold-primary/20 rounded-full blur-3xl pointer-events-none" />

            {whatsappUrl && <WhatsAppStep title="One last step" text="Press Send in WhatsApp and our team will reply to you there." href={whatsappUrl} onBack={() => setWhatsappUrl('')} />}
            <Toast message={toast} onClose={closeToast} />

            <div className="text-center mb-5 sm:mb-6 md:mb-8 relative z-10">
                <h2 className="text-3xl text-charcoal">Send Us a Message</h2>
            </div>

            <form noValidate onSubmit={handleSubmit} inert={whatsappUrl !== ''} className="space-y-4 sm:space-y-5 relative z-10">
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
                            const val = cleanName(e.target.value);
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
                            const val = cleanPhone(e.target.value);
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
                    className="w-full bg-gold-gradient text-charcoal font-bold py-3.5 sm:py-4 rounded-full shadow-[0_10px_30px_-10px_rgba(212,175,55,0.6)] hover:shadow-[0_15px_35px_-10px_rgba(212,175,55,0.7)] hover:scale-[1.02] transition-all text-base flex items-center justify-center gap-2 group cursor-pointer"
                >
                    <span>Send on WhatsApp</span>
                    <ChevronRight size={14} className="sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                </button>
            </form>
        </div>
    );
}

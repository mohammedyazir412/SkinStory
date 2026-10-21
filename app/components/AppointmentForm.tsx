import { useState, useRef } from 'react';
import { User, Phone, Sparkles, ChevronRight, Calendar, Clock, AlertCircle, Loader2, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AppointmentForm() {
    const [formData, setFormData] = useState<{
        name: string;
        phone: string;
        service: string;
        treatments: string[];
        date: string;
        time: string;
    }>({
        name: '',
        phone: '',
        service: '',
        treatments: [],
        date: '',
        time: ''
    });

    const [errors, setErrors] = useState<{ name?: string; phone?: string; treatments?: string }>({});
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const services = [
        'Skin Care', 'Hair Care', 'Body Treatment',
        'Lip Care', 'Laser Treatment'
    ];

    const treatmentOptions: Record<string, string[]> = {
        'Skin Care': ['HydraFacial', 'Whitening Treatment', 'Neck Black Treatment', 'Anti-Ageing Treatment', 'Detan Treatment', 'Pimple Treatment', 'Advance Clean Up', 'Peel Off Mask', 'Gold Glow', 'Carbon Laser'],
        'Hair Care': ['Hair Spa', 'Dandruff Treatment', 'Hair Fall Treatment', 'Keratin Treatment', 'Smoothening & Straightening', 'Rebonding', 'Lice Treatment', 'Botox Treatment', 'Nano Plastia'],
        'Body Treatment': ['Pedicure', 'Paraffin Pedicure', 'Instant Detan Pedicure', 'Heel Peel', 'Spa Manicure', 'Paraffin Manicure', 'Anti Tan Manicure', 'Advance Manicure'],
        'Lip Care': ['Lip Pigmentation', 'Lip Lightening', 'Lip Hydration'],
        'Laser Treatment': ['Laser Whitening', 'Advance Laser Whitening', 'Laser Pigmentation', 'Advance Laser Pigmentation', 'Laser Anti Ageing', 'Advance Anti Ageing']
    };

    const dateInputRef = useRef<HTMLInputElement>(null);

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

        /* Optional: Require at least one treatment?
        if (formData.treatments.length === 0) newErrors.treatments = 'Select at least one treatment';
        */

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
            const message = `New Appointment Request! \n\nName: ${formData.name}\nPhone: ${formData.phone}\nService: ${formData.service}\nTreatments: ${formData.treatments.join(', ')}\nDate: ${formData.date}\nTime: ${formData.time}\n\nPlease confirm this appointment.`;
            const whatsappUrl = `https://wa.me/917418623366?text=${encodeURIComponent(message)}`;

            // Wait 2 seconds to show success message, then redirect and reset
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');

                setFormData({
                    name: '',
                    phone: '',
                    service: '',
                    treatments: [],
                    date: '',
                    time: ''
                });
                setErrors({});
                setShowSuccess(false);
            }, 2000);
        }
    };

    const toggleTreatment = (treatment: string) => {
        setFormData(prev => {
            const isSelected = prev.treatments.includes(treatment);
            return {
                ...prev,
                treatments: isSelected
                    ? prev.treatments.filter(t => t !== treatment)
                    : [...prev.treatments, treatment]
            };
        });
    };

    return (
        <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-white shadow-2xl sticky top-24 relative overflow-hidden min-h-[600px]">
            {/* Decorative Glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-gold-primary/20 rounded-full blur-3xl pointer-events-none" />

            {/* Success Overlay */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm rounded-3xl p-6 text-center"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", duration: 0.6 }}
                            className="w-20 h-20 bg-gold-primary/10 rounded-full flex items-center justify-center mb-6"
                        >
                            <CheckCircle className="text-gold-primary w-10 h-10" />
                        </motion.div>
                        <h4 className="text-2xl font-bold text-charcoal mb-2">Booking Successful!</h4>
                        <p className="text-gray-500 text-sm mb-6">Redirecting to WhatsApp to finalize details...</p>
                        <div className="h-1 w-32 bg-gray-100 rounded-full overflow-hidden">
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
                        className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm rounded-3xl"
                    >
                        <Loader2 className="w-12 h-12 text-gold-primary animate-spin mb-4" />
                        <p className="text-charcoal font-medium animate-pulse">Processing your request...</p>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="text-center mb-8 relative z-10">
                <h3 className="text-2xl font-serif text-charcoal mb-2">Book Appointment</h3>
                <p className="text-gold-dark text-xs font-bold uppercase tracking-widest">Start Your Journey</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10 transition-opacity duration-300" style={{ opacity: isLoading || showSuccess ? 0.2 : 1 }}>
                {/* Name Input */}
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <User className="text-gold-dark/50 group-focus-within:text-gold-primary transition-colors" size={20} />
                    </div>
                    <input
                        type="text"
                        className={`w-full bg-white border-2 ${errors.name ? 'border-red-400' : 'border-gold-primary/20'} focus:border-gold-primary/50 text-charcoal placeholder-gray-400 text-sm rounded-full py-4 pl-14 pr-6 outline-none shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] focus:shadow-[0_0_20px_-5px_rgba(212,175,55,0.4)] transition-all duration-300`}
                        placeholder="Your Full Name"
                        value={formData.name}
                        onChange={(e) => {
                            const val = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                            setFormData({ ...formData, name: val });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                    />
                    {errors.name && <span className="absolute right-6 top-4 text-red-500"><AlertCircle size={18} /></span>}
                </div>

                {/* Phone Input */}
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <Phone className="text-gold-dark/50 group-focus-within:text-gold-primary transition-colors" size={20} />
                    </div>
                    <input
                        type="tel"
                        className={`w-full bg-white border-2 ${errors.phone ? 'border-red-400' : 'border-gold-primary/20'} focus:border-gold-primary/50 text-charcoal placeholder-gray-400 text-sm rounded-full py-4 pl-14 pr-6 outline-none shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] focus:shadow-[0_0_20px_-5px_rgba(212,175,55,0.4)] transition-all duration-300`}
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, '');
                            setFormData({ ...formData, phone: val });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                    />
                    {errors.phone && <span className="absolute right-6 top-4 text-red-500"><AlertCircle size={18} /></span>}
                </div>

                {/* Date & Time Row */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="relative group">
                        <div
                            className="absolute inset-y-0 left-0 pl-5 flex items-center cursor-pointer z-10"
                            onClick={() => dateInputRef.current?.showPicker()}
                        >
                            <Calendar className="text-gold-dark/50 group-focus-within:text-gold-primary transition-colors" size={20} />
                        </div>
                        <input
                            ref={dateInputRef}
                            type="date"
                            className="w-full bg-white border-2 border-gold-primary/20 focus:border-gold-primary/50 text-charcoal text-sm rounded-full py-4 pl-12 pr-4 outline-none shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] focus:shadow-[0_0_20px_-5px_rgba(212,175,55,0.4)] transition-all duration-300 appearance-none uppercase [&::-webkit-calendar-picker-indicator]:hidden"
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        />
                    </div>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                            <Clock className="text-gold-dark/50 group-focus-within:text-gold-primary transition-colors" size={20} />
                        </div>
                        <select
                            className="w-full bg-white border-2 border-gold-primary/20 focus:border-gold-primary/50 text-charcoal text-sm rounded-full py-4 pl-12 pr-8 outline-none shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] focus:shadow-[0_0_20px_-5px_rgba(212,175,55,0.4)] transition-all duration-300 appearance-none cursor-pointer"
                            value={formData.time}
                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        >
                            <option value="" disabled>Select Time</option>
                            {['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM'].map(t => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
                            <ChevronRight size={14} className="rotate-90" />
                        </div>
                    </div>
                </div>

                {/* Service Selection */}
                <div className="pt-2">
                    <label className="block text-center text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Select Treatments</label>
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
                        {services.map((service) => (
                            <button
                                key={service}
                                type="button"
                                onClick={() => setFormData({ ...formData, service })}
                                className={`
                                    py-3 px-2 rounded-full text-[10px] font-bold uppercase tracking-wide transition-all duration-300 border
                                    ${formData.service === service
                                        ? 'bg-gold-gradient text-charcoal border-transparent shadow-[0_0_15px_-3px_rgba(212,175,55,0.5)] scale-105'
                                        : 'bg-white text-gray-500 border-gold-primary/20 hover:border-gold-primary/30 hover:shadow-lg'}
                                `}
                            >
                                {service}
                            </button>
                        ))}
                    </div>

                    {/* Specific Treatment Selection - Multiple */}
                    <AnimatePresence>
                        {formData.service && treatmentOptions[formData.service] && (
                            <motion.div
                                key="treatment-list"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                            >
                                <label className="block text-center text-xs font-bold uppercase tracking-wider text-gold-dark mb-4">Select Procedures for {formData.service}</label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                                    {treatmentOptions[formData.service].map((treatment) => (
                                        <button
                                            key={treatment}
                                            type="button"
                                            onClick={() => toggleTreatment(treatment)}
                                            className={`
                                                py-2.5 px-3 rounded-xl text-[11px] font-medium text-left transition-all duration-200 border flex items-center justify-between
                                                ${formData.treatments.includes(treatment)
                                                    ? 'bg-charcoal text-white border-charcoal shadow-md'
                                                    : 'bg-gray-50 text-gray-600 border-transparent hover:bg-gold-light/10 hover:text-charcoal'}
                                            `}
                                        >
                                            <span className="truncate">{treatment}</span>
                                            {formData.treatments.includes(treatment) && <Sparkles size={12} className="text-gold-primary flex-shrink-0" />}
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Selected Treatments Summary */}
                <AnimatePresence>
                    {formData.treatments.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="bg-gray-50/80 p-4 rounded-2xl border border-gray-100"
                        >
                            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-3">Selected Services ({formData.treatments.length})</label>
                            <div className="flex flex-wrap gap-2">
                                {formData.treatments.map((item) => (
                                    <span key={item} className="bg-white border border-gold-primary/20 text-charcoal pl-3 pr-2 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wide shadow-sm flex items-center gap-2">
                                        {item}
                                        <button
                                            type="button"
                                            onClick={() => toggleTreatment(item)}
                                            className="w-4 h-4 rounded-full bg-gray-100 hover:bg-gold-primary/20 text-gray-500 hover:text-red-500 flex items-center justify-center transition-colors"
                                        >
                                            ×
                                        </button>
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex flex-col gap-2">
                    {errors.treatments && <p className="text-red-500 text-xs text-center">{errors.treatments}</p>}
                    <button
                        type="submit"
                        disabled={isLoading || showSuccess}
                        className="w-full bg-gold-gradient text-charcoal font-bold py-4 rounded-full shadow-[0_10px_30px_-10px_rgba(212,175,55,0.6)] hover:shadow-[0_15px_35px_-10px_rgba(212,175,55,0.7)] hover:scale-[1.02] transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <span>{isLoading ? 'Processing...' : 'Confirm Booking'}</span>
                        {!isLoading && !showSuccess && <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                    </button>
                </div>
            </form>
        </div>
    );
}

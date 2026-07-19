import React, { useState } from "react";
import { DemoFormData } from "../types";
import { Check, Loader2, Sparkles, HelpCircle, ShieldAlert, CheckCircle } from "lucide-react";

export default function DemoForm() {
  const [formData, setFormData] = useState<DemoFormData>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    areaOfInterest: "Digital Marketing - Reporting",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof DemoFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof DemoFormData, string>> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required.";
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required.";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (formData.phone.trim().length < 7) {
      newErrors.phone = "Please enter a valid phone number (min 7 digits).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on input
    if (errors[name as keyof DemoFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        areaOfInterest: "Digital Marketing - Reporting",
        message: "",
      });
    }, 1500);
  };

  return (
    <section id="demo" className="py-20 bg-white relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808003_1px,transparent_1px),linear-gradient(to_bottom,#80808003_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

      <div className="absolute top-4 right-4 bg-[#1A1A1A] text-white px-2.5 py-1 rounded-md text-[10px] font-mono font-black tracking-widest uppercase shadow-md select-none z-20 border border-white/10">
        GT
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3.5 py-1.5 rounded-full">
            Summary Dashboard
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 tracking-tight leading-tight">
            Book a Free Consultation
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
            Fill Out the Form Below
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-10 relative overflow-hidden">
          
          {isSuccess ? (
            <div className="text-center py-12 space-y-5 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-md">
                <CheckCircle className="w-9 h-9" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-xl text-gray-900">Consultation Booked!</h3>
                <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                  Thank you! Your free consultation has been scheduled. Our system engineering team will reach out shortly.
                </p>
              </div>
              <button
                onClick={() => setIsSuccess(false)}
                className="text-xs font-bold text-brand-orange hover:underline cursor-pointer"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                <div className="space-y-1.5">
                  <label htmlFor="firstName" className="block text-xs font-bold text-gray-700 uppercase tracking-wide">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/20 transition-all ${
                      errors.firstName ? "border-red-400 focus:border-red-500" : "border-gray-200 focus:border-brand-orange"
                    }`}
                  />
                  {errors.firstName && (
                    <p className="text-xs text-red-500 font-semibold flex items-center space-x-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>{errors.firstName}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="lastName" className="block text-xs font-bold text-gray-700 uppercase tracking-wide">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/20 transition-all ${
                      errors.lastName ? "border-red-400 focus:border-red-500" : "border-gray-200 focus:border-brand-orange"
                    }`}
                  />
                  {errors.lastName && (
                    <p className="text-xs text-red-500 font-semibold flex items-center space-x-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>{errors.lastName}</span>
                    </p>
                  )}
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-bold text-gray-700 uppercase tracking-wide">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email ID"
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/20 transition-all ${
                      errors.email ? "border-red-400 focus:border-red-500" : "border-gray-200 focus:border-brand-orange"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 font-semibold flex items-center space-x-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="phone" className="block text-xs font-bold text-gray-700 uppercase tracking-wide">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/20 transition-all ${
                      errors.phone ? "border-red-400 focus:border-red-500" : "border-gray-200 focus:border-brand-orange"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-500 font-semibold flex items-center space-x-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

              </div>

              <div className="space-y-1.5">
                <label htmlFor="areaOfInterest" className="block text-xs font-bold text-gray-700 uppercase tracking-wide">
                  Area of Interest *
                </label>
                <div className="relative">
                  <select
                    id="areaOfInterest"
                    name="areaOfInterest"
                    value={formData.areaOfInterest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-slate-50 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange appearance-none text-gray-800"
                  >
                    <option value="Digital Marketing - Reporting">Digital Marketing - Reporting</option>
                    <option value="Ecommerce - Reporting">Ecommerce - Reporting</option>
                    <option value="BI Managed Service">BI Managed Service</option>
                    <option value="Finance & Accounting - Reporting">Finance & Accounting - Reporting</option>
                    <option value="BI Consulting">BI Consulting</option>
                    <option value="Other">Other</option>
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 border-l border-gray-200 pl-3 text-gray-500">
                    ▼
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-xs font-bold text-gray-700 uppercase tracking-wide">
                  Comment or Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Comments or Message"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-slate-50 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full brand-button text-white font-bold py-4 rounded shadow-lg shadow-orange-500/20 active:scale-95 disabled:opacity-75 disabled:pointer-events-none transition-all text-sm uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Submitting Consultation Request...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Submit</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}

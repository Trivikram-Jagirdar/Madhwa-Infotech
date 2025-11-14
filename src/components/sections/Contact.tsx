import React, { useState, useRef } from 'react';
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react';
import AnimatedSection from '../AnimatedSection';
import PhoneInput from 'react-phone-input-2';
import emailjs from '@emailjs/browser';
import 'react-phone-input-2/lib/style.css';

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  consent: boolean;
}

interface ValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  consent?: string;
}

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
    consent: false
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [showThankYou, setShowThankYou] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const services = [
    'AI Driven Development Solutions',
    'AI Data Analytics & Insights',
    'AI Business Automation',
    'AI for Marketing & Sales',
    'Video & Creative Solutions',
    'Conversational AI Solutions',
  ];

  const budgetRanges = [
    'Below ₹50K',
    'Below ₹100K',
    'Above ₹2 Lakhs'
  ];

  const validateForm = () => {
    const newErrors: ValidationErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.service) {
      newErrors.service = 'Please select a service';
    }

    if (!formData.budget) {
      newErrors.budget = 'Please select a budget range';
    }

    if (!formData.consent) {
      newErrors.consent = 'Please provide your consent to be contacted';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm() && !isSubmitting) {
      setIsSubmitting(true);

      try {
        const result = await emailjs.sendForm(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          formRef.current,
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY

        );

        if (result.text === 'OK') {
          setShowThankYou(true);
          setFormData({
            name: '',
            email: '',
            phone: '',
            service: '',
            budget: '',
            message: '',
            consent: false
          });

          setTimeout(() => {
            setShowThankYou(false);
          }, 10000);
        }
      } catch (error) {
        console.error('Failed to send email:', error);
        alert('Failed to send message. Please try again later.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name as keyof ValidationErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  return (
    <div id="contact" className="pt-0">
      {/* Hero Section */}
      <section className="relative py-4 pb-4 bg-gradient-to-b from-purple-900/20 via-black to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Get in <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Touch</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Ready to transform your business with AI? We're here to help you get started.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <AnimatedSection delay={0.2} className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
                
                {/* Company Logo */}
                <div className="mb-8 flex justify-center">
                  <img 
                    src="mlogo.png"
                    alt="Madhwa Infotech Logo"
                    className="w-64 h-auto"
                  />
                </div>
                
                {/* Added message as requested */}
                <div className="mb-8 text-gray-300">
                  <p className="mb-4">Thank you for reaching out!</p>
                  <p className="mb-4">If you have any questions or feedback, we'd love to hear from you. Feel free to contact us using the details below:</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-fuchsia-500/20 flex items-center justify-center">
                      <Mail className="h-6 w-6 text-fuchsia-500" />
                    </div>
                    <div>
                      <p className="text-gray-400">Email</p>
                      <a href="mailto:business@madhwainfotech.com" className="text-white hover:text-fuchsia-500 transition-colors">
                        business@madhwainfotech.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-fuchsia-500/20 flex items-center justify-center">
                      <Phone className="h-6 w-6 text-fuchsia-500" />
                    </div>
                    <div>
                      <p className="text-gray-400">Phone</p>
                      <a href="tel:+917996900699" className="text-white hover:text-fuchsia-500 transition-colors">
                       +91 79969 00699
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-fuchsia-500/20 flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-fuchsia-500" />
                    </div>
                    <div>
                      <p className="text-gray-400">Website</p>
                      <a href="https://www.madhwainfotech.in" target="_blank" rel="noopener noreferrer" className="text-white hover:text-fuchsia-500 transition-colors">
                        www.madhwainfotech.in
                      </a>
                    </div>
                  </div>
                  <p>We look forward to connecting with you!</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection delay={0.4} className="p-8 rounded-xl bg-gradient-to-b from-purple-900/20 to-transparent border border-purple-900/50">
              {showThankYou ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-8">
                  <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-4">Thank You!</h3>
                  <p className="text-gray-300 text-lg mb-2">Your message has been received.</p>
                  <p className="text-gray-300">Our experts will contact you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                        Name*
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg bg-purple-900/20 border border-purple-900 text-white focus:outline-none focus:border-fuchsia-500 transition-colors"
                        required
                      />
                      {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                        Mobile Number*
                      </label>
                      <div className="phone-input">
                        <PhoneInput
                          country={'in'}
                          value={formData.phone}
                          onChange={phone => setFormData(prev => ({ ...prev, phone }))}
                          inputProps={{
                            required: true,
                            className: 'w-full px-4 py-2 rounded-lg bg-purple-900/20 border border-purple-900 text-white focus:outline-none focus:border-fuchsia-500 transition-colors'
                          }}
                          containerClass="phone-input"
                          buttonClass="flag-dropdown"
                          dropdownClass="country-list"
                        />
                      </div>
                      {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        Email*
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg bg-purple-900/20 border border-purple-900 text-white focus:outline-none focus:border-fuchsia-500 transition-colors"
                        required
                      />
                      {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
                        Select Service*
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg bg-purple-900/20 border border-purple-900 text-white focus:outline-none focus:border-fuchsia-500 transition-colors"
                        required
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>{service}</option>
                        ))}
                      </select>
                      {errors.service && <p className="mt-1 text-sm text-red-500">{errors.service}</p>}
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium text-gray-300 mb-2">
                        Budget Range*
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg bg-purple-900/20 border border-purple-900 text-white focus:outline-none focus:border-fuchsia-500 transition-colors"
                        required
                      >
                        <option value="">Select budget range</option>
                        {budgetRanges.map((range) => (
                          <option key={range} value={range}>{range}</option>
                        ))}
                      </select>
                      {errors.budget && <p className="mt-1 text-sm text-red-500">{errors.budget}</p>}
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                        Describe Your Need
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-2 rounded-lg bg-purple-900/20 border border-purple-900 text-white focus:outline-none focus:border-fuchsia-500 transition-colors"
                      ></textarea>
                    </div>

                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="consent"
                          name="consent"
                          type="checkbox"
                          checked={formData.consent}
                          onChange={handleChange}
                          className="h-4 w-4 rounded border-purple-900 text-fuchsia-500 focus:ring-fuchsia-500"
                          required
                        />
                      </div>
                      <label htmlFor="consent" className="ml-2 text-sm text-gray-300">
                        I consent to be contacted by Madhwa Infotech via phone or email.
                      </label>
                    </div>
                    {errors.consent && <p className="mt-1 text-sm text-red-500">{errors.consent}</p>}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full px-6 py-3 rounded-lg font-medium bg-gradient-to-r from-purple-900 to-fuchsia-600 text-white hover:from-purple-800 hover:to-fuchsia-500 transition-all duration-200 transform hover:scale-105 ${
                        isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                      }`}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                </>
              )}
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
import React from 'react';
import { ShoppingBag, Building2, GraduationCap, HeartPulse, Landmark } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const industries = [
  {
    icon: ShoppingBag,
    title: 'E-commerce',
    description: 'Transform your online retail experience with AI-powered chatbots for order tracking, product recommendations, and 24/7 customer support.',
    features: [
      'Automated Order Processing',
      'Smart Product Recommendations',
      'Inventory Management',
      'Customer Support Automation',
    ],
  },
  {
    icon: HeartPulse,
    title: 'Healthcare',
    description: 'Streamline healthcare operations with automated appointment booking, patient care management, and AI-assisted diagnostics.',
    features: [
      'Appointment Scheduling',
      'Patient Record Management',
      'Medical Image Analysis',
      'Healthcare Chatbots',
    ],
  },
  {
    icon: Building2,
    title: 'Real Estate',
    description: 'Enhance property management and customer service with AI assistants for property inquiries, virtual tours, and automated responses.',
    features: [
      'Property Matching',
      'Virtual Tours',
      'Lead Management',
      'Market Analysis',
    ],
  },
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Revolutionize learning with AI-powered platforms for personalized education, student engagement, and administrative automation.',
    features: [
      'Learning Management',
      'Student Analytics',
      'Course Recommendations',
      'Administrative Automation',
    ],
  },
  {
    icon: Landmark,
    title: 'Finance',
    description: 'Secure and optimize financial operations with AI-driven fraud detection, risk assessment, and automated customer service.',
    features: [
      'Fraud Detection',
      'Risk Analysis',
      'Transaction Processing',
      'Customer Service Automation',
    ],
  },
];

const Industries = () => {
  return (
    <div id="industries" className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-purple-900/20 via-black to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Industries We <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Serve</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Tailored AI solutions for diverse industries, driving innovation and efficiency across sectors.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12">
            {industries.map((industry, index) => (
              <AnimatedSection
                key={index}
                delay={index * 0.1}
                className="p-8 rounded-xl bg-gradient-to-b from-purple-900/20 to-transparent border border-purple-900/50 hover:border-purple-500 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-2/3">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-fuchsia-500/20 flex items-center justify-center">
                        <industry.icon className="h-6 w-6 text-fuchsia-500" />
                      </div>
                      <h2 className="text-2xl font-bold text-white">{industry.title}</h2>
                    </div>
                    <p className="text-gray-300 mb-6">{industry.description}</p>
                    <button
                      onClick={() => {
                        const contact = document.getElementById('contact');
                        if (contact) {
                          contact.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium bg-gradient-to-r from-purple-900 to-fuchsia-600 text-white hover:from-purple-800 hover:to-fuchsia-500 transition-all duration-200 transform hover:scale-105"
                    >
                      Learn More
                    </button>
                  </div>
                  <div className="md:w-1/3">
                    <ul className="space-y-3">
                      {industry.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2 text-gray-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-black via-purple-900/20 to-black">
        <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Industry?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how our AI solutions can revolutionize your business operations.
          </p>
          <button
            onClick={() => {
              const contact = document.getElementById('contact');
              if (contact) {
                contact.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium bg-gradient-to-r from-purple-900 to-fuchsia-600 text-white hover:from-purple-800 hover:to-fuchsia-500 transition-all duration-200 transform hover:scale-105"
          >
            Explore Industry Solutions
          </button>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Industries;
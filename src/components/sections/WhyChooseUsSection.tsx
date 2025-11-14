import React from 'react';
import { Shield, Zap, Target, Users } from 'lucide-react';
import AnimatedSection from '../AnimatedSection';

const features = [
  {
    icon: Shield,
    title: 'Cutting-Edge AI Solutions',
    description: 'We build intelligent AI chatbots & voice assistants powered by the latest NLP and machine learning technologies for seamless human-like interactions.',
  },
  {
    icon: Zap,
    title: 'Faster Deployment, Quicker ROI',
    description: 'With our streamlined development process, we deliver fast, scalable AI solutions that provide rapid returns on investment.',
  },
  {
    icon: Users,
    title: '24/7 Customer Support & Engagement',
    description: 'Reduce response times and enhance customer satisfaction with AI that operates round-the-clock, handling queries instantly.',
  },
  {
    icon: Target,
    title: 'Cost-Effective & Scalable',
    description: 'Avoid heavy infrastructure costs—our AI solutions scale with your business, adapting to growing demands without extra overhead.',
  },
];

const WhyChooseUsSection = () => {
  return (
    <section className="py-4 bg-gradient-to-b from-black via-purple-900/20 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-4">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Why Choose <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Us</span>
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            We combine cutting-edge AI technology with industry expertise to deliver exceptional results
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <AnimatedSection
              key={index}
              delay={index * 0.1}
              className="p-6 rounded-xl bg-gradient-to-b from-purple-900/20 to-transparent border border-purple-900/50 hover:border-purple-500 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-fuchsia-500/20 flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-fuchsia-500" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AnimatedSection from '../../components/AnimatedSection';
import { 
  ArrowLeft, 
  Clock, 
  Users, 
  Zap, 
  TrendingUp,
  ShoppingBag,
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark 
} from 'lucide-react';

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

const benefits = [
  {
    icon: Clock,
    title: 'Save Time and Resources Effortlessly',
    description: 'AI chatbots automate repetitive tasks like answering FAQs, capturing leads, and scheduling meetings. This helps businesses optimize customer interactions without expanding their team, reducing costs and improving efficiency.'
  },
  {
    icon: Users,
    title: 'Deliver Personalized, Instant Support',
    description: "Madhwa Infotech's custom AI chatbots, powered by tailored knowledge bases, provide precise, on-brand responses to customer queries. This enhances satisfaction by ensuring every interaction is relevant and meaningful."
  },
  {
    icon: Zap,
    title: 'Operate Smarter with 24/7 Availability',
    description: 'Unlike human teams, chatbots work non-stop, ensuring no customer inquiry is missed. They also integrate smoothly with your CRM and other tools, enabling seamless data flow and workflow automation.'
  },
  {
    icon: TrendingUp,
    title: 'Accelerate Growth, Not Just Support',
    description: "By automating customer engagement, businesses can redirect their efforts toward innovation and expansion, while Madhwa Infotech's AI chatbots handle customer experiences reliably in the background."
  }
];

const ChatbotService = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBackClick = () => {
    navigate('/#services');
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={handleBackClick}
          className="flex items-center gap-2 text-gray-400 hover:text-fuchsia-500 transition-colors mb-8"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Services
        </button>

        <AnimatedSection className="text-center mb-6 ">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            AI Chatbot <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Development</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Next-generation conversational AI solutions for modern businesses
          </p>
        </AnimatedSection>

        {/* Why Businesses Are Adopting AI Chatbots */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-6">
            Why Businesses Are Adopting <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">AI Chatbots</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <AnimatedSection
                key={index}
                delay={index * 0.1}
                className="p-6 rounded-xl bg-gradient-to-b from-purple-900/20 to-transparent border border-purple-900/50 hover:border-purple-500 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-fuchsia-500/20 flex items-center justify-center">
                    <benefit.icon className="h-6 w-6 text-fuchsia-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{benefit.title}</h3>
                </div>
                <p className="text-gray-300">{benefit.description}</p>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Service Image Section */}
        <AnimatedSection className="mb-20">
          <div className="relative h-[400px] w-full rounded-xl overflow-hidden">
            <img 
              src="genchat.png"
              alt="AI Chatbot Service"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="text-2xl font-bold text-white mb-2">Next-Generation AI Chatbots</h3>
              <p className="text-gray-200">Transforming customer interactions with intelligent, context-aware conversations</p>
            </div>
          </div>
        </AnimatedSection>

        {/* Madhwa Infotech Introduction Section */}
        <AnimatedSection className="mb-20 p-8 rounded-xl bg-gradient-to-b from-purple-900/30 to-transparent border border-purple-900/50">
          <h2 className="text-3xl font-bold text-center mb-8">
            Your <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Technology Partner</span> for AI Innovation
          </h2>
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            At <strong>Madhwa Infotech</strong>, we are not just another AI solutions provider—we are your <strong>technology partner</strong> in revolutionizing customer engagement. As an <strong>AI agency</strong>, we specialize in building intelligent chatbots that <strong>transform how businesses interact</strong> with their customers. Our AI-powered chatbot is designed to <strong>automate conversations, generate leads, and enhance customer experiences</strong>, ensuring that your business stays ahead in this competitive digital world.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            It's a <strong>smart assistant</strong> that understands your customers, engages with them naturally, and provides real-time solutions. Whether it's <strong>handling customer inquiries, booking appointments, managing orders, or even driving sales</strong>, our chatbot works seamlessly across multiple platforms, including <strong>websites, WhatsApp, and social media</strong>. By integrating AI into your business, you can save time, reduce operational costs, and improve customer satisfaction effortlessly.
          </p>
        </AnimatedSection>

        <div className="grid gap-12 py-12">
          {/* Natural Language Processing */}
          <AnimatedSection className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">Natural Language Processing</h2>
              <p className="text-gray-300 mb-4">
                Our advanced NLP technology enables chatbots to understand and process human language naturally. 
                Using state-of-the-art machine learning models, our chatbots can:
              </p>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Understand context and maintain conversation flow
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Handle complex queries with high accuracy
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Learn from interactions to improve responses
                </li>
              </ul>
            </div>
            <div className="rounded-xl overflow-hidden">
              <img 
                src="NLP.png" 
                alt="Natural Language Processing"
                className="w-full h-full object-cover"
              />
            </div>
          </AnimatedSection>

          {/* Multi-language Support */}
          <AnimatedSection className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <img 
                src="24.png" 
                alt="Multi-language Support"
                className="w-full rounded-xl"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-2xl font-bold mb-4">24/7 Availability</h2>
              <p className="text-gray-300 mb-4">
              Ensure uninterrupted support and engagement at any time of day:
              </p>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Always active, no downtime
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Supports global customer time zones
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Reduces wait times and boosts satisfaction
                </li>
              </ul>
            </div>
          </AnimatedSection>

          {/* Custom Knowledge Base */}
          <AnimatedSection className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">Custom Knowledge Base</h2>
              <p className="text-gray-300 mb-4">
                Build a comprehensive knowledge base tailored to your business:
              </p>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Easy content management
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Automatic updates
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Integration with existing systems
                </li>
              </ul>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&q=80&w=800" 
                alt="Custom Knowledge Base"
                className="w-full rounded-xl"
              />
            </div>
          </AnimatedSection>

          {/* Industries We Serve Section */}
          <section className="py-20 bg-gradient-to-b from-black via-purple-900/20 to-black">
            <AnimatedSection className="text-center mb-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Industries We <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Serve</span>
              </h2>
              <p className="text-gray-300 max-w-3xl mx-auto">
                Our AI chatbot solutions are tailored for diverse industries, driving innovation and efficiency across sectors
              </p>
            </AnimatedSection>

            <div className="grid gap-8">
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
                        Contact Us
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
          </section>
        </div>
      </div>
    </div>
  );
};

export default ChatbotService;
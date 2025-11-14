import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AnimatedSection from '../../components/AnimatedSection';
import { Bot, Mic, Cpu, ArrowLeft } from 'lucide-react';

interface ServiceContent {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  benefits: string[];
  icon: React.ElementType;
  image: string;
}

const serviceContent: Record<string, ServiceContent> = {
  chatbot: {
    title: 'AI Chatbot Development',
    subtitle: 'Next-Generation Conversational AI Solutions',
    description: 'Transform your customer interactions with intelligent chatbots that understand context, learn from conversations, and provide personalized responses.',
    features: [
      'Natural Language Processing',
      'Personalized User Experiences',
      'Context-aware Responses',
      'Custom Knowledge Base Integration',
      '24/7 Availability',
      'Seamless Platform Integration'
    ],
    benefits: [
      'Reduce Customer Service Costs',
      'Improve Response Times',
      'Increase Customer Satisfaction',
      'Scale Support Operations',
      'Generate Quality Leads'
    ],
    icon: Bot,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200'
  },
  voice: {
    title: 'AI Voice Assistant',
    subtitle: 'Advanced Voice-Enabled AI Solutions',
    description: 'Empower your applications with intelligent voice assistants that provide natural, hands-free interaction and seamless voice command processing.',
    features: [
      'Speech Recognition',
      'Natural Voice Synthesis',
      'Voice Command Processing',
      'Multi-accent Support',
      'Voice Authentication',
      'Custom Voice Training'
    ],
    benefits: [
      'Enhanced User Experience',
      'Improved Accessibility',
      'Increased Efficiency',
      'Reduced Input Errors',
      'Better User Engagement'
    ],
    icon: Mic,
    image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=1200'
  },
  automation: {
    title: 'Business Automation',
    subtitle: 'Intelligent Process Automation Solutions',
    description: 'Streamline your business operations with AI-powered automation that reduces manual work, improves accuracy, and increases operational efficiency.',
    features: [
      'Workflow Automation',
      'Document Processing',
      'Data Analysis',
      'Process Optimization',
      'Custom Integration',
      'Real-time Monitoring'
    ],
    benefits: [
      'Increased Productivity',
      'Reduced Operational Costs',
      'Improved Accuracy',
      'Better Resource Utilization',
      'Enhanced Compliance'
    ],
    icon: Cpu,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200'
  }
};

interface AIServicePageProps {
  serviceType: 'chatbot' | 'voice' | 'automation';
}

const AIServicePage: React.FC<AIServicePageProps> = ({ serviceType }) => {
  const navigate = useNavigate();
  const content = serviceContent[serviceType];
  const Icon = content.icon;

  const handleBackClick = () => {
    navigate('/#services');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={handleBackClick}
          className="flex items-center gap-2 text-gray-400 hover:text-fuchsia-500 transition-colors mb-8"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Services
        </button>

        <AnimatedSection className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-xl bg-fuchsia-500/20 flex items-center justify-center">
              <Icon className="h-8 w-8 text-fuchsia-500" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                {content.title}
              </h1>
              <p className="text-xl text-fuchsia-500">{content.subtitle}</p>
            </div>
          </div>
          
          <div className="rounded-xl overflow-hidden mb-12">
            <img 
              src={content.image}
              alt={content.title}
              className="w-full h-[400px] object-cover"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Overview</h2>
              <p className="text-gray-300 mb-8">{content.description}</p>
              
              <h3 className="text-xl font-bold text-white mb-4">Key Features</h3>
              <ul className="space-y-3 mb-8">
                {content.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-4">Benefits</h3>
              <ul className="space-y-4">
                {content.benefits.map((benefit, index) => (
                  <li key={index} className="bg-purple-900/20 border border-purple-900/50 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-fuchsia-500/20 flex items-center justify-center">
                        <span className="text-fuchsia-500 font-bold">{index + 1}</span>
                      </div>
                      <span className="text-white">{benefit}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default AIServicePage;
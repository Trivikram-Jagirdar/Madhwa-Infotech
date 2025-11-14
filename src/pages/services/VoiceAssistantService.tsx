import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AnimatedSection from '../../components/AnimatedSection';
import { ArrowLeft, Clock, Users, Zap, BarChart } from 'lucide-react';

const VoiceAssistantService = () => {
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

        <AnimatedSection className="text-center mb-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            AI Voice <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Assistant</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Advanced voice-enabled AI solutions for seamless interaction
          </p>
        </AnimatedSection>

        {/* Why Businesses Are Adopting AI Voice Assistants Section */}
        <AnimatedSection className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-6">
            Why Businesses Are Adopting <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">AI Voice Assistants</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="bg-purple-900/20 border border-purple-900/50 rounded-xl p-6">
              <div className="bg-purple-900/80 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Cost Reduction & Operational Efficiency</h3>
              <p className="text-gray-300 leading-relaxed">
                By automating repetitive tasks like answering FAQs, scheduling appointments, and processing orders, AI Voice Assistants help businesses reduce the need for human intervention, cutting down on operational costs and increasing overall efficiency.
              </p>
            </div>
            
            {/* Card 2 */}
            <div className="bg-purple-900/20 border border-purple-900/50 rounded-xl p-6">
              <div className="bg-purple-900/80 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Enhanced Customer Experience</h3>
              <p className="text-gray-300 leading-relaxed">
                AI Voice Assistants provide instant, personalized responses to customer inquiries, ensuring that customers have a seamless and efficient experience. This 24/7 availability improves customer satisfaction and engagement, fostering stronger relationships.
              </p>
            </div>
            
            {/* Card 3 */}
            <div className="bg-purple-900/20 border border-purple-900/50 rounded-xl p-6">
              <div className="bg-purple-900/80 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Scalability & Flexibility</h3>
              <p className="text-gray-300 leading-relaxed">
                AI Voice Assistants can handle a high volume of interactions simultaneously, allowing businesses to scale their customer support and services without the need to hire additional staff. This flexibility ensures that businesses can meet growing demands without compromising on service quality.
              </p>
            </div>
            
            {/* Card 4 */}
            <div className="bg-purple-900/20 border border-purple-900/50 rounded-xl p-6">
              <div className="bg-purple-900/80 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <BarChart className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Data-Driven Insights</h3>
              <p className="text-gray-300 leading-relaxed">
                AI Voice Assistants collect valuable data from customer interactions, helping businesses gain insights into customer preferences, pain points, and behaviors. This information can be used to improve products, services, and marketing strategies, ultimately driving growth and customer loyalty.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Service Image Section */}
        <AnimatedSection className="mb-20">
          <div className="relative h-[400px] w-full rounded-xl overflow-hidden">
            <img 
              src="AVT.png"
              alt="AI Voice Assistant Service"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="text-2xl font-bold text-white mb-2">Advanced Voice AI Technology</h3>
              <p className="text-gray-200">Empowering seamless voice interactions with natural language understanding</p>
            </div>
          </div>
        </AnimatedSection>

        {/* Madhwa Infotech Introduction Section */}
        <AnimatedSection className="mb-20 p-8 rounded-xl bg-gradient-to-b from-purple-900/30 to-transparent border border-purple-900/50">
          <h2 className="text-3xl font-bold text-center mb-8">
            The Future of <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Voice Technology</span>
          </h2>
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            At <strong>Madhwa Infotech</strong>, we are revolutionizing the way businesses interact with their customers through our <strong>AI-powered Voice Assistants</strong>. As an <strong>AI agency</strong>, we specialize in building advanced voice solutions that provide <strong>seamless, human-like conversations</strong>, making customer interactions faster, smarter, and more efficient. Whether it's handling inquiries, automating appointment bookings, or providing real-time assistance, our AI Voice Assistant ensures that your business is always <strong>one step ahead</strong> in delivering exceptional customer experiences.
          </p>
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            Our <strong>intelligent voice assistant</strong> is designed to work across multiple industries, enabling businesses to automate customer support, enhance engagement, and boost conversions. From <strong>answering calls instantly</strong> to <strong>handling complex queries</strong> without human intervention, our solution helps reduce operational costs while increasing efficiency.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            At <strong>Madhwa Infotech</strong>, we empower businesses in <strong>E-commerce, Healthcare, Real Estate, Education, and Finance</strong> by offering cutting-edge AI voice technology that transforms traditional customer support into a <strong>fully automated, personalized, and engaging experience</strong>. The future is voice-driven, and we're here to make sure your business stays ahead. <strong>Let's build the next-generation voice experience together!</strong>
          </p>
        </AnimatedSection>

        <div className="grid gap-12 py-12">
          {/* Speech Recognition */}
          <AnimatedSection className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">Speech Recognition</h2>
              <p className="text-gray-300 mb-4">
                State-of-the-art speech recognition technology that accurately converts spoken language into text:
              </p>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  High accuracy in noisy environments
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Support for multiple accents and dialects
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Real-time transcription capabilities
                </li>
              </ul>
            </div>
            <div className="rounded-xl overflow-hidden">
              <img 
                src="SR.png" 
                alt="Speech Recognition"
                className="w-full h-full object-cover"
              />
            </div>
          </AnimatedSection>

          {/* Voice Command Processing */}
          <AnimatedSection className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <img 
                src="VCP.png" 
                alt="Voice Command Processing"
                className="w-full rounded-xl"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-2xl font-bold mb-4">Voice Command Processing</h2>
              <p className="text-gray-300 mb-4">
                Intelligent processing of voice commands for seamless system control:
              </p>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Natural command interpretation
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Context-aware responses
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Custom command configuration
                </li>
              </ul>
            </div>
          </AnimatedSection>

          {/* Voice Authentication */}
          <AnimatedSection className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">Voice Authentication</h2>
              <p className="text-gray-300 mb-4">
                Secure voice biometric authentication for enhanced security:
              </p>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Unique voice pattern recognition
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Anti-spoofing protection
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 mr-2"></span>
                  Multi-factor authentication support
                </li>
              </ul>
            </div>
            <div>
              <img 
                src="VA.png" 
                alt="Voice Authentication"
                className="w-full rounded-xl"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistantService;
import React, { useState } from 'react';
import { Bot, Mic, Cpu, MessageSquare, Zap, TrendingUp, BarChart, Building2, Sparkles, Cloud, ChevronDown, ChevronRight, ArrowRight, Code } from 'lucide-react';
import AnimatedSection from '../AnimatedSection';
import { motion, AnimatePresence } from 'framer-motion';

const services = [
  {
    id: 'development',
    icon: Code,
    title: 'AI Driven Development Solutions',
    count: 6,
    color: 'from-indigo-500 to-blue-500',
    services: [
      {
        name: 'Web Application Development',
        description: [
          'We build scalable, high-performance web applications tailored to your business needs.',
          'Our team uses modern frameworks (React, Next.js, Node.js) to ensure speed and security.',
          'Web apps are optimized for all devices, delivering seamless user experience.',
          'Whether it\'s a customer portal or internal dashboard, we\'ve got you covered.',
          'Your business gets a reliable, future-ready solution that grows with you.'
        ]
      },
      {
        name: 'Mobile App Development (iOS & Android)',
        description: [
          'Create user-friendly, feature-rich apps for iOS, Android, or cross-platform.',
          'We design apps with intuitive UI/UX to keep users engaged.',
          'From MVP to full-scale product, we handle the entire development cycle.',
          'Apps are fast, secure, and built to scale as your user base grows.',
          'Perfect for startups and enterprises looking to go mobile-first.'
        ]
      },
      {
        name: 'Custom Software Development',
        description: [
          'We design software solutions specifically for your business workflow.',
          'Our custom software solves challenges off-the-shelf tools can\'t.',
          'Built to integrate with your existing systems seamlessly.',
          'Improve efficiency, automate tasks, and eliminate manual errors.',
          'This gives you a competitive edge and long-term cost savings.'
        ]
      },
      {
        name: 'E-Commerce Development',
        description: [
          'Build secure, high-converting online stores with AI personalization.',
          'We integrate payment gateways, inventory management, and analytics.',
          'Deliver a smooth shopping experience with lightning-fast performance.',
          'AI recommendations boost average order value and repeat purchases.',
          'Your brand stands out with a beautiful, fully responsive storefront.'
        ]
      },
      {
        name: 'SaaS Product Development',
        description: [
          'We turn your ideas into scalable SaaS products that generate recurring revenue.',
          'Our team handles architecture, development, and deployment.',
          'Products are built to handle high traffic with minimal downtime.',
          'Easily integrate subscription billing and user management.',
          'Launch faster and focus on growing your user base, not tech hassles.'
        ]
      },
      {
        name: 'UI/UX Design & Prototyping',
        description: [
          'We craft visually stunning and user-centric designs.',
          'Clickable prototypes help you test and validate ideas early.',
          'Designs are data-driven to maximize user engagement.',
          'Reduce development costs by eliminating guesswork in UX.',
          'Deliver a delightful experience to every user, every time.'
        ]
      }
    ]
  },
  {
    id: 'data-analytics',
    icon: BarChart,
    title: 'AI Data Analytics & Insights',
    count: 5,
    color: 'from-purple-500 to-violet-500',
    services: [
      {
  name: 'AI Business Dashboards',
  description: [
    'Visualize KPIs and business performance in real time.',
    'Get a single source of truth for decision-making.',
    'Dashboards are interactive and customizable for each department.',
    'Spot problems before they impact business performance.'
  ]
},
{
  name: 'AI Data Preprocessing & Cleaning',
  description: [
    'Automatically remove duplicates, missing values, and errors from raw datasets.',
    'Standardize formats (dates, currencies, text) for consistency across reports.',
    'Merge and transform multiple data sources into one clean dataset.',
    'Save hours of manual data preparation and reduce human errors.'
  ]
},
{
  name: 'AI Descriptive & Diagnostic Analytics',
  description: [
    'Get instant summaries of sales, revenue, and key metrics.',
    'Identify trends, seasonality, and performance patterns in seconds.',
    'Drill down to find the root cause of sudden changes or anomalies.',
    'Empower teams to make informed decisions based on facts, not guesses.'
  ]
},
{
  name: 'AI Predictive Analytics',
  description: [
    'Forecast sales, demand, or customer churn using machine learning.',
    'Simulate “what-if” scenarios to plan for different business outcomes.',
    'Identify risks early and take proactive measures.',
    'Gain a competitive edge with accurate, data-driven predictions.'
  ]
},
{
  name: 'AI Data Visualization & Insights',
  description: [
    'Convert complex data into interactive charts, heatmaps, and dashboards.',
    'Customize visualizations for each department or stakeholder.',
    'Highlight key metrics and KPIs automatically.',
    'Make insights easier to understand and share with the team.'
  ]
}
]
},

  {
    id: 'business-automation',
    icon: Zap,
    title: 'AI Business Automation',
    count: 5,
    color: 'from-orange-500 to-red-500',
    services: [
      {
        name: 'AI CRM & Workflow Automation',
        description: [
          'Automate data entry, lead tracking, and follow-up reminders.',
          'This reduces manual work and keeps your CRM always updated.',
          'Your sales team gets more time to focus on closing deals.',
          'Smart alerts notify you of leads that need attention.'
        ]
      },
      {
        name: 'AI Document Processing (NLP)',
        description: [
          'Extract data from invoices, contracts, and receipts automatically.',
          'Our system understands context, not just text, for high accuracy.',
          'This eliminates human error and speeds up processing by 90%.',
          'Perfect for finance, legal, and compliance-heavy businesses.'
        ]
      },
      {
        name: 'AI HR & Recruitment Automation',
        description: [
          'Automatically screen resumes and shortlist the best candidates.',
          'Schedule interviews without human intervention.',
          'Provide instant updates to candidates via email or chatbots.',
          'Improve hiring speed while reducing HR workload.'
        ]
      },
      {
        name: 'AI Email Automation & Smart Responses',
        description: [
          'Draft and send replies based on email content automatically.',
          'Categorize and prioritize incoming mail intelligently.',
          'Reduce response times and improve client satisfaction.',
          'Handle large email volumes without hiring extra staff.'
        ]
      },
      {
        name: 'AI Project Management Bots',
        description: [
          'Track project deadlines and send reminders to your team.',
          'Generate progress reports automatically with real-time updates.',
          'Assign tasks intelligently based on workload distribution.',
          'Projects stay on track, and delays are reduced significantly.'
        ]
      }
    ]
  },
  {
    id: 'marketing-sales',
    icon: TrendingUp,
    title: 'AI for Marketing & Sales',
    count: 4,
    color: 'from-green-500 to-emerald-500',
    services: [
      {
        name: 'AI Ad Copy Generator',
        description: [
          'Create engaging ad copy instantly for Google, Meta, and LinkedIn ads.',
          'Copy is tailored to your audience and optimized for conversions.',
          'Reduce dependency on creative teams for basic ad writing.',
          'Test multiple ad variations quickly to see what performs best.'
        ]
      },
      {
        name: 'AI Social Media Content Planner',
        description: [
          'Generate post ideas, captions, and hashtags automatically.',
          'Schedule posts at times when engagement is highest.',
          'Keep your social presence consistent without manual planning.',
          'Save hours every week on social media management.'
        ]
      },
      {
        name: 'AI Predictive Lead Scoring',
        description: [
          'Identify high-potential leads automatically.',
          'AI ranks leads based on buying intent and past behavior.',
          'Sales teams can focus on the most valuable prospects.',
          'Close deals faster with data-backed prioritization.'
        ]
      },
      {
        name: 'AI Personalized Campaigns',
        description: [
          'Send hyper-personalized messages to customers at scale.',
          'Increase open rates by delivering content users actually want.',
          'AI chooses the right channel and timing for each customer.',
          'Improve retention and repeat purchase rates significantly.'
        ]
      }
    ]
  },
 {
  id: 'video-creative-solutions',
  icon: Sparkles,
  title: 'Video & Creative Solutions',
  count: 6,
  color: 'from-pink-500 to-rose-500',
  services: [
    {
      name: 'Video Editing (Long & Short Form)',
      description: [
        'Professionally edit long-format YouTube videos with smooth transitions.',
        'Create scroll-stopping Instagram reels and short-form videos.',
        'Focus on consistency for polished channel and profile appearance.',
        'Fast turnaround edits tailored to your unique style.'
      ]
    },
    {
      name: 'Content Repurposing',
      description: [
        'Convert long-form content into engaging short clips.',
        'Repurpose existing videos for Instagram, LinkedIn, or TikTok.',
        'Maximize reach without re-shooting or re-recording content.',
        'Keep your social media feed active and engaging consistently.'
      ]
    },
    {
      name: 'Thumbnail & Poster Design',
      description: [
        'Create eye-catching thumbnails that boost click-through rates.',
        'Maintain brand identity with consistent styles and colors.',
        'Design posters and creatives for campaigns, events, and ads.',
        'Help your content stand out in crowded social media feeds.'
      ]
    },
    {
      name: '3D Product Visualization',
      description: [
        'Create realistic 3D mockups and animations of your products.',
        'Allow customers to view products interactively from all angles.',
        'Reduce photography costs and time for physical prototypes.',
        'Deliver immersive product experiences for online customers.'
      ]
    },
    {
      name: 'Post-Production Services',
      description: [
        'Handle color correction, sound mixing, and professional effects.',
        'Add cinema-grade music, animations, and visual enhancements.',
        'Maintain consistent tone and style across all content.',
        'Perfect for product launches, promos, and corporate videos.'
      ]
    },
    {
      name: 'PR Handling & Brand Management',
      description: [
        'Manage public relations to maintain strong brand image.',
        'Handle media coverage, influencer outreach, and collaborations.',
        'Monitor brand mentions and maintain positive online presence.',
        'Strategically grow your reputation and market visibility.'
      ]
    }
  ]
},
  {
    id: 'conversational-ai',
    icon: MessageSquare,
    title: 'Conversational AI',
    count: 4,
    color: 'from-blue-500 to-cyan-500',
    services: [
      {
        name: 'AI Chatbots (Web, WhatsApp, Instagram, Facebook)',
        description: [
          'Our AI chatbots are available 24/7, instantly responding to customer queries.',
          'They reduce wait times and improve customer satisfaction dramatically.',
          'We integrate them into multiple channels like WhatsApp, Instagram, and websites.',
          'Your business never misses a lead, even outside office hours.'
        ]
      },
      {
        name: 'AI Voice Assistants',
        description: [
          'We build AI assistants that handle inbound and outbound calls.',
          'They can schedule appointments, take feedback, or qualify leads automatically.',
          'This reduces human workload and improves call response times.',
          'Our assistants sound natural and human-like, building customer trust.'
        ]
      },
      {
        name: 'Industry-Specific Bots (Real Estate, Healthcare, E-commerce, Education)',
        description: [
          'Tailored bots solve your industry\'s unique challenges.',
          'For real estate, they book property visits and capture buyer details.',
          'For healthcare, they schedule appointments and send reminders.',
          'For e-commerce, they track orders and suggest upsells.'
        ]
      },
      {
        name: 'AI Sales Assistants & Call Center Automation',
        description: [
          'Qualify leads automatically before sending them to your sales team.',
          'Route calls to the right agent based on intent and priority.',
          'Automate follow-ups, reminders, and cold calls efficiently.',
          'Reduce your call center costs by 50% while increasing productivity.'
        ]
      }
    ]
  }
];

const ServicesSection = () => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
    setExpandedService(null); // Close any expanded service when switching categories
  };

  const toggleService = (serviceName: string) => {
    setExpandedService(expandedService === serviceName ? null : serviceName);
  };

  const scrollToContact = () => {
    const contact = document.getElementById('contact');
    if (contact) {
      const navbarHeight = 64;
      const elementPosition = contact.offsetTop - navbarHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-black via-purple-900/20 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Services</span>
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Comprehensive AI solutions designed to revolutionize your business operations
          </p>
        </AnimatedSection>

        {/* Desktop Layout (1200px+) - Grid with inline expansion */}
        <div className="hidden xl:block">
          <div className="grid gap-6 grid-cols-3">
            {services.map((category, index) => (
              <motion.div
                key={category.id}
                layout
                transition={{ duration: 0.7, ease: [0.23, 1, 0.320, 1] }}
                className={expandedCategory === category.id ? 'col-span-3' : 'col-span-1'}
              >
                <AnimatedSection
                  delay={expandedCategory ? 0 : index * 0.1}
                  className="rounded-xl bg-gradient-to-b from-purple-900/20 to-transparent border border-purple-900/50 hover:border-purple-500 transition-all duration-300"
                >
                  {/* Category Card */}
                  <div
                    onClick={() => toggleCategory(category.id)}
                    className="p-6 cursor-pointer hover:bg-purple-900/10 transition-colors rounded-xl"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                        <category.icon className="h-6 w-6 text-white" />
                      </div>
                      <motion.div
                        animate={{ rotate: expandedCategory === category.id ? 90 : 0 }}
                        transition={{ duration: 0.5, ease: [0.23, 1, 0.320, 1] }}
                      >
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </motion.div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2">{category.title}</h3>
                    <p className="text-gray-400 text-sm mb-2">
                      {category.count} service{category.count > 1 ? 's' : ''} available
                    </p>
                    <p className="text-purple-300 text-xs font-medium">
                      Click to explore services →
                    </p>
                  </div>

                  {/* Expanded Services - Inline */}
                  <AnimatePresence>
                    {expandedCategory === category.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, y: -20 }}
                        animate={{ height: 'auto', opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -20 }}
                        transition={{ duration: 0.7, ease: [0.23, 1, 0.320, 1] }}
                        className="border-t border-purple-900/30"
                      >
                        <div className="p-6 pt-4">
                          <div className="grid gap-4 grid-cols-2">
                            {category.services.map((service, serviceIndex) => (
                              <div key={serviceIndex} className="border border-purple-900/30 rounded-lg overflow-hidden bg-purple-900/10">
                                {/* Service Header */}
                                <div
                                  onClick={() => toggleService(`${category.id}-${serviceIndex}`)}
                                  className="p-4 cursor-pointer hover:bg-purple-900/20 transition-colors flex items-center justify-between"
                                >
                                  <h4 className="text-white font-semibold text-sm">{service.name}</h4>
                                  <motion.div
                                    animate={{ rotate: expandedService === `${category.id}-${serviceIndex}` ? 180 : 0 }}
                                    transition={{ duration: 0.5, ease: [0.23, 1, 0.320, 1] }}
                                  >
                                    <ChevronDown className="h-4 w-4 text-gray-400" />
                                  </motion.div>
                                </div>

                                {/* Service Description */}
                                <AnimatePresence>
                                  {expandedService === `${category.id}-${serviceIndex}` && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0, y: -15 }}
                                      animate={{ height: 'auto', opacity: 1, y: 0 }}
                                      exit={{ height: 0, opacity: 0, y: -15 }}
                                      transition={{ duration: 0.6, ease: [0.23, 1, 0.320, 1] }}
                                      className="border-t border-purple-900/20"
                                    >
                                      <div className="p-4 pt-3">
                                        <div className="space-y-2 mb-4">
                                          {service.description.map((line, lineIndex) => (
                                            <div key={lineIndex} className="flex items-start gap-2">
                                              <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0"></div>
                                              <p className="text-gray-300 text-sm leading-relaxed">
                                                {line}
                                              </p>
                                            </div>
                                          ))}
                                        </div>
                                        
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            scrollToContact();
                                          }}
                                          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white text-sm font-medium rounded-lg transition-all duration-200 transform hover:scale-105"
                                        >
                                          Contact Us
                                          <ArrowRight className="h-4 w-4" />
                                        </button>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </AnimatedSection>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Laptop Layout (768px - 1199px) - Grid with dropdown overlays */}
        <div className="hidden md:block xl:hidden">
          <div className="grid gap-6 grid-cols-2 lg:grid-cols-3">
            {services.map((category, index) => (
              <div key={category.id} className="relative">
                <AnimatedSection
                  delay={index * 0.1}
                  className="rounded-xl bg-gradient-to-b from-purple-900/20 to-transparent border border-purple-900/50 hover:border-purple-500 transition-all duration-300 overflow-visible"
                >
                  {/* Category Card */}
                  <div
                    onClick={() => toggleCategory(category.id)}
                    className="p-6 cursor-pointer hover:bg-purple-900/10 transition-colors rounded-xl"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                        <category.icon className="h-6 w-6 text-white" />
                      </div>
                      <motion.div
                        animate={{ rotate: expandedCategory === category.id ? 90 : 0 }}
                        transition={{ duration: 0.5, ease: [0.23, 1, 0.320, 1] }}
                      >
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </motion.div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2">{category.title}</h3>
                    <p className="text-gray-400 text-sm mb-2">
                      {category.count} service{category.count > 1 ? 's' : ''} available
                    </p>
                    <p className="text-purple-300 text-xs font-medium">
                      Click to explore services →
                    </p>
                  </div>
                </AnimatedSection>

                {/* Expanded Services - Positioned as Dropdown */}
                <AnimatePresence>
                  {expandedCategory === category.id && (
                    <motion.div
                      initial={{ opacity: 0, y: -20, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.9 }}
                      transition={{ duration: 0.6, ease: [0.23, 1, 0.320, 1] }}
                      className={`absolute z-50 mt-2 w-80 ${
                        (index % 3 === 2) || (index % 2 === 1 && index >= 2) 
                          ? 'right-0' 
                          : 'left-0'
                      } ${
                        index >= 3 ? 'bottom-full mb-2' : 'top-full'
                      }`}
                      style={{
                        maxWidth: 'min(20rem, 85vw)'
                      }}
                    >
                      <div className="bg-gradient-to-b from-purple-900/95 to-black/95 backdrop-blur-xl border border-purple-500/50 rounded-xl shadow-2xl overflow-hidden">
                        <div className="p-4 space-y-3">
                          {category.services.map((service, serviceIndex) => (
                            <div key={serviceIndex} className="border border-purple-900/30 rounded-lg overflow-hidden">
                              {/* Service Header */}
                              <div
                                onClick={() => toggleService(`${category.id}-${serviceIndex}`)}
                                className="p-3 cursor-pointer hover:bg-purple-900/20 transition-colors flex items-center justify-between"
                              >
                                <h4 className="text-white font-semibold text-xs">{service.name}</h4>
                                <motion.div
                                  animate={{ rotate: expandedService === `${category.id}-${serviceIndex}` ? 180 : 0 }}
                                  transition={{ duration: 0.5, ease: [0.23, 1, 0.320, 1] }}
                                >
                                  <ChevronDown className="h-3 w-3 text-gray-400" />
                                </motion.div>
                              </div>

                              {/* Service Description */}
                              <AnimatePresence>
                                {expandedService === `${category.id}-${serviceIndex}` && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0, y: -10 }}
                                    animate={{ height: 'auto', opacity: 1, y: 0 }}
                                    exit={{ height: 0, opacity: 0, y: -10 }}
                                    transition={{ duration: 0.5, ease: [0.23, 1, 0.320, 1] }}
                                    className="border-t border-purple-900/20"
                                  >
                                    <div className="p-3 pt-2">
                                      <div className="space-y-1 mb-3">
                                        {service.description.map((line, lineIndex) => (
                                          <div key={lineIndex} className="flex items-start gap-2">
                                            <div className="w-1 h-1 rounded-full bg-purple-400 mt-1.5 flex-shrink-0"></div>
                                            <p className="text-gray-300 text-xs leading-relaxed">
                                              {line}
                                            </p>
                                          </div>
                                        ))}
                                      </div>
                                      
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          scrollToContact();
                                        }}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white text-xs font-medium rounded-lg transition-all duration-200 transform hover:scale-105"
                                      >
                                        Contach Us
                                        <ArrowRight className="h-3 w-3" />
                                      </button>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Layout - Stack (unchanged) */}
        <div className="md:hidden space-y-6">
          {services.map((category, index) => (
            <AnimatedSection
              key={category.id}
              delay={index * 0.1}
              className="rounded-xl bg-gradient-to-b from-purple-900/20 to-transparent border border-purple-900/50 hover:border-purple-500 transition-all duration-300 overflow-hidden"
            >
              {/* Category Card */}
              <div
                onClick={() => toggleCategory(category.id)}
                className="p-6 cursor-pointer hover:bg-purple-900/10 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                    <category.icon className="h-6 w-6 text-white" />
                  </div>
                  <motion.div
                    animate={{ rotate: expandedCategory === category.id ? 90 : 0 }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.320, 1] }}
                  >
                    <ChevronRight className="h-5 w-5 text-gray-400" />
                  </motion.div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">{category.title}</h3>
                <p className="text-gray-400 text-sm mb-2">
                  {category.count} service{category.count > 1 ? 's' : ''} available
                </p>
                <p className="text-purple-300 text-xs font-medium">
                  Click to explore services →
                </p>
              </div>

              {/* Expanded Services */}
              <AnimatePresence>
                {expandedCategory === category.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, y: -20 }}
                    animate={{ height: 'auto', opacity: 1, y: 0 }}
                    exit={{ height: 0, opacity: 0, y: -20 }}
                    transition={{ duration: 0.6, ease: [0.23, 1, 0.320, 1] }}
                    className="border-t border-purple-900/30"
                  >
                    <div className="p-6 pt-4 space-y-4">
                      {category.services.map((service, serviceIndex) => (
                        <div key={serviceIndex} className="border border-purple-900/30 rounded-lg overflow-hidden">
                          {/* Service Header */}
                          <div
                            onClick={() => toggleService(`${category.id}-${serviceIndex}`)}
                            className="p-4 cursor-pointer hover:bg-purple-900/10 transition-colors flex items-center justify-between"
                          >
                            <h4 className="text-white font-semibold text-sm">{service.name}</h4>
                            <motion.div
                              animate={{ rotate: expandedService === `${category.id}-${serviceIndex}` ? 180 : 0 }}
                              transition={{ duration: 0.5, ease: [0.23, 1, 0.320, 1] }}
                            >
                              <ChevronDown className="h-4 w-4 text-gray-400" />
                            </motion.div>
                          </div>

                          {/* Service Description */}
                          <AnimatePresence>
                            {expandedService === `${category.id}-${serviceIndex}` && (
                              <motion.div
                                initial={{ height: 0, opacity: 0, y: -15 }}
                                animate={{ height: 'auto', opacity: 1, y: 0 }}
                                exit={{ height: 0, opacity: 0, y: -15 }}
                                transition={{ duration: 0.5, ease: [0.23, 1, 0.320, 1] }}
                                className="border-t border-purple-900/20"
                              >
                                <div className="p-4 pt-3">
                                  <div className="space-y-2 mb-4">
                                    {service.description.map((line, lineIndex) => (
                                      <div key={lineIndex} className="flex items-start gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0"></div>
                                        <p className="text-gray-300 text-sm leading-relaxed">
                                          {line}
                                        </p>
                                      </div>
                                    ))}
                                  </div>
                                  
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      scrollToContact();
                                    }}
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white text-sm font-medium rounded-lg transition-all duration-200 transform hover:scale-105"
                                  >
                                    Contact Us
                                    <ArrowRight className="h-4 w-4" />
                                  </button>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
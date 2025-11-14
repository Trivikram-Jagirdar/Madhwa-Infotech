import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Bot, Code, Cloud, Database, MessageSquare, Globe, Cpu, Network } from 'lucide-react';

const NetworkGraph = () => {
  const nodes = [
    { icon: Brain, x: '50%', y: '30%', delay: 0 },
    { icon: Bot, x: '30%', y: '40%', delay: 0.2 },
    { icon: Code, x: '70%', y: '40%', delay: 0.4 },
    { icon: Cloud, x: '20%', y: '60%', delay: 0.6 },
    { icon: Database, x: '40%', y: '70%', delay: 0.8 },
    { icon: MessageSquare, x: '60%', y: '70%', delay: 1 },
    { icon: Globe, x: '80%', y: '60%', delay: 1.2 },
    { icon: Cpu, x: '35%', y: '50%', delay: 1.4 },
    { icon: Network, x: '65%', y: '50%', delay: 1.6 },
  ];

  const nodeVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { scale: 1, opacity: 1 }
  };

  const lineVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 0.3 }
  };

  return (
    <div className="relative w-full h-[600px] bg-gradient-to-b from-white via-purple-100 to-white overflow-hidden">
      <svg className="absolute inset-0 w-full h-full">
        {/* Connection lines */}
        {nodes.map((node, i) => 
          nodes.slice(i + 1).map((target, j) => (
            <motion.line
              key={`line-${i}-${j}`}
              x1={node.x}
              y1={node.y}
              x2={target.x}
              y2={target.y}
              stroke="rgb(147, 51, 234)"
              strokeWidth="1"
              variants={lineVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 1.5, delay: Math.min(node.delay, target.delay) }}
            />
          ))
        )}
      </svg>

      {/* Nodes */}
      {nodes.map((node, index) => {
        const Icon = node.icon;
        return (
          <motion.div
            key={index}
            className="absolute"
            style={{ left: node.x, top: node.y, transform: 'translate(-50%, -50%)' }}
            variants={nodeVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: node.delay }}
          >
            <div className="w-12 h-12 rounded-full bg-purple-100 backdrop-blur-sm border border-purple-500/50 flex items-center justify-center">
              <Icon className="w-6 h-6 text-fuchsia-500" />
            </div>
          </motion.div>
        );
      })}

      {/* Text overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Powering the Future with{' '}
            <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">
              AI Innovation
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto px-4">
            Our interconnected AI solutions work seamlessly together to transform your business operations
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default NetworkGraph;
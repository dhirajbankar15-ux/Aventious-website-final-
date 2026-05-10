import { motion } from 'framer-motion'
import { Award, Users, Target } from 'lucide-react'
import EvolutionSection from '../components/EvolutionSection'
import { useTheme } from '../contexts/ThemeContext'
import '../components/marquee.css'

const LiveSymbol = ({ className }) => (
  <div className={className}>
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      className="w-12 h-12 text-primary mx-auto mb-4"
    >
      <defs>
        <linearGradient id="liveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="1">
            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2s" repeatCount="indefinite" />
          </stop>
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="1">
            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2s" repeatCount="indefinite" />
          </stop>
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Outer ring - pulsing */}
      <circle 
        cx="12" cy="12" r="10" 
        stroke="url(#liveGradient)" 
        strokeWidth="2" 
        fill="none"
        filter="url(#glow)"
      >
        <animate attributeName="r" values="10;11;10" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="stroke-width" values="2;3;2" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite" />
      </circle>
      
      {/* Middle ring - rotating */}
      <circle 
        cx="12" cy="12" r="6" 
        stroke="url(#liveGradient)" 
        strokeWidth="2" 
        fill="none"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 12 12"
          to="360 12 12"
          dur="3s"
          repeatCount="indefinite"
        />
        <animate attributeName="opacity" values="0.6;1;0.6" dur="1s" repeatCount="indefinite" />
      </circle>
      
      {/* Inner circle - breathing */}
      <circle 
        cx="12" cy="12" r="2" 
        fill="url(#liveGradient)"
        filter="url(#glow)"
      >
        <animate attributeName="r" values="2;3;2" dur="0.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.9;1;0.9" dur="0.8s" repeatCount="indefinite" />
      </circle>
      
      {/* Live particles */}
      <circle cx="12" cy="2" r="1" fill="#fbbf24">
        <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 0,-8; 0,0"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>
      
      <circle cx="22" cy="12" r="1" fill="#f97316">
        <animate attributeName="opacity" values="0;1;0" dur="2s" begin="0.5s" repeatCount="indefinite" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 8,0; 0,0"
          dur="2s"
          begin="0.5s"
          repeatCount="indefinite"
        />
      </circle>
      
      <circle cx="12" cy="22" r="1" fill="#fbbf24">
        <animate attributeName="opacity" values="0;1;0" dur="2s" begin="1s" repeatCount="indefinite" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 0,8; 0,0"
          dur="2s"
          begin="1s"
          repeatCount="indefinite"
        />
      </circle>
      
      <circle cx="2" cy="12" r="1" fill="#f97316">
        <animate attributeName="opacity" values="0;1;0" dur="2s" begin="1.5s" repeatCount="indefinite" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; -8,0; 0,0"
          dur="2s"
          begin="1.5s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  </div>
);

const MissionRocketSymbol = ({ className }) => (
  <div className={className}>
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      className="w-12 h-12 text-primary mx-auto mb-4"
    >
      <defs>
        <linearGradient id="rocketGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="1">
            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.5s" repeatCount="indefinite" />
          </stop>
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="1">
            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.5s" repeatCount="indefinite" />
          </stop>
        </linearGradient>
        <linearGradient id="flameGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="1">
            <animate attributeName="stop-opacity" values="1;0.6;1" dur="0.5s" repeatCount="indefinite" />
          </stop>
          <stop offset="100%" stopColor="#f97316" stopOpacity="1">
            <animate attributeName="stop-opacity" values="0.6;1;0.6" dur="0.5s" repeatCount="indefinite" />
          </stop>
        </linearGradient>
        <filter id="rocketGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Rocket body */}
      <g filter="url(#rocketGlow)">
        {/* Main rocket body */}
        <path 
          d="M12 2 L8 8 L8 16 L12 18 L16 16 L16 8 Z" 
          fill="url(#rocketGradient)"
          stroke="url(#rocketGradient)"
          strokeWidth="1"
        >
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0,0; 0,-2; 0,0"
            dur="2s"
            repeatCount="indefinite"
          />
          <animate attributeName="opacity" values="0.9;1;0.9" dur="2s" repeatCount="indefinite" />
        </path>
        
        {/* Rocket window */}
        <circle 
          cx="12" cy="8" r="2" 
          fill="none"
          stroke="url(#rocketGradient)"
          strokeWidth="1.5"
        >
          <animate attributeName="r" values="2;2.5;2" dur="1s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="1s" repeatCount="indefinite" />
        </circle>
        
        {/* Rocket fins */}
        <path 
          d="M8 12 L6 16 M16 12 L18 16" 
          stroke="url(#rocketGradient)"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <animate attributeName="opacity" values="0.7;1;0.7" dur="1.5s" repeatCount="indefinite" />
        </path>
        
        {/* Flame exhaust */}
        <g>
          <path 
            d="M10 18 L12 22 L14 18" 
            fill="url(#flameGradient)"
            opacity="0.8"
          >
            <animate attributeName="opacity" values="0.4;0.9;0.4" dur="0.3s" repeatCount="indefinite" />
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1,1; 1.1,1.3; 1,1"
              dur="0.3s"
              repeatCount="indefinite"
              additive="sum"
            />
          </path>
          
          <path 
            d="M11 18 L12 20 L13 18" 
            fill="#fbbf24"
            opacity="0.9"
          >
            <animate attributeName="opacity" values="0.5;1;0.5" dur="0.2s" repeatCount="indefinite" />
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1,1; 1.2,1.5; 1,1"
              dur="0.2s"
              repeatCount="indefinite"
              additive="sum"
            />
          </path>
        </g>
      </g>
      
      {/* Orbit ring */}
      <circle 
        cx="12" cy="12" r="10" 
        stroke="url(#rocketGradient)" 
        strokeWidth="1" 
        fill="none"
        stroke-dasharray="2 2"
        opacity="0.6"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 12 12"
          to="360 12 12"
          dur="20s"
          repeatCount="indefinite"
        />
      </circle>
      
      {/* Stars */}
      <circle cx="6" cy="6" r="1" fill="#fbbf24">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
      </circle>
      
      <circle cx="18" cy="6" r="1" fill="#f97316">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" begin="0.5s" repeatCount="indefinite" />
      </circle>
      
      <circle cx="18" cy="18" r="1" fill="#fbbf24">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" begin="1s" repeatCount="indefinite" />
      </circle>
      
      <circle cx="6" cy="18" r="1" fill="#f97316">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" begin="1.5s" repeatCount="indefinite" />
      </circle>
      
      {/* Launch particles */}
      <circle cx="12" cy="20" r="0.5" fill="#fbbf24">
        <animate attributeName="opacity" values="0;1;0" dur="1.5s" repeatCount="indefinite" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 0,3; 0,6"
          dur="1.5s"
          repeatCount="indefinite"
        />
      </circle>
      
      <circle cx="10" cy="20" r="0.5" fill="#f97316">
        <animate attributeName="opacity" values="0;1;0" dur="1.5s" begin="0.3s" repeatCount="indefinite" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; -1,3; -2,6"
          dur="1.5s"
          begin="0.3s"
          repeatCount="indefinite"
        />
      </circle>
      
      <circle cx="14" cy="20" r="0.5" fill="#fbbf24">
        <animate attributeName="opacity" values="0;1;0" dur="1.5s" begin="0.6s" repeatCount="indefinite" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 1,3; 2,6"
          dur="1.5s"
          begin="0.6s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  </div>
);

const CustomerSymbol = ({ className }) => (
  <div className={className}>
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      className="w-12 h-12 text-primary mx-auto mb-4"
    >
      <defs>
        <linearGradient id="customerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="1">
            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2.5s" repeatCount="indefinite" />
          </stop>
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="1">
            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2.5s" repeatCount="indefinite" />
          </stop>
        </linearGradient>
        <filter id="customerGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Main group - pulsing */}
      <g filter="url(#customerGlow)">
        <path 
          d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" 
          stroke="url(#customerGradient)" 
          strokeWidth="2" 
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <animate attributeName="stroke-width" values="2;3;2" dur="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="1.8s" repeatCount="indefinite" />
        </path>
        
        <circle 
          cx="9" cy="7" r="4" 
          stroke="url(#customerGradient)" 
          strokeWidth="2" 
          fill="none"
        >
          <animate attributeName="r" values="4;4.5;4" dur="1.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.9;1;0.9" dur="1.2s" repeatCount="indefinite" />
        </circle>
        
        <path 
          d="M22 21v-2a4 4 0 0 0-3-3.87" 
          stroke="url(#customerGradient)" 
          strokeWidth="2" 
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
        </path>
        
        <path 
          d="M16 3.13a4 4 0 0 1 0 7.75" 
          stroke="url(#customerGradient)" 
          strokeWidth="2" 
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" begin="1s" repeatCount="indefinite" />
        </path>
      </g>
      
      {/* Heart pulse */}
      <circle cx="9" cy="7" r="1" fill="url(#customerGradient)">
        <animate attributeName="r" values="1;2;1" dur="1s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;1;0.8" dur="1s" repeatCount="indefinite" />
      </circle>
    </svg>
  </div>
);

const ExcellenceSymbol = ({ className }) => (
  <div className={className}>
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      className="w-12 h-12 text-primary mx-auto mb-4"
    >
      <defs>
        <linearGradient id="excellenceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="1">
            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="3s" repeatCount="indefinite" />
          </stop>
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="1">
            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="3s" repeatCount="indefinite" />
          </stop>
        </linearGradient>
        <filter id="excellenceGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Award star - rotating and pulsing */}
      <g filter="url(#excellenceGlow)">
        <circle 
          cx="12" cy="8" r="6" 
          stroke="url(#excellenceGradient)" 
          strokeWidth="2" 
          fill="none"
        >
          <animate attributeName="r" values="6;7;6" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite" />
        </circle>
        
        <path 
          d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" 
          stroke="url(#excellenceGradient)" 
          strokeWidth="2" 
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <animate attributeName="opacity" values="0.7;1;0.7" dur="1.5s" repeatCount="indefinite" />
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 12 12"
            to="5 12 12"
            dur="3s"
            repeatCount="indefinite"
            additive="sum"
          />
        </path>
        
        {/* Star center */}
        <circle 
          cx="12" cy="8" r="2" 
          fill="url(#excellenceGradient)"
        >
          <animate attributeName="r" values="2;3;2" dur="1s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.9;1;0.9" dur="1s" repeatCount="indefinite" />
        </circle>
      </g>
      
      {/* Sparkle particles */}
      <circle cx="12" cy="2" r="1" fill="#fbbf24">
        <animate attributeName="opacity" values="0;1;0" dur="2.5s" repeatCount="indefinite" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 0,-6; 0,0"
          dur="2.5s"
          repeatCount="indefinite"
        />
      </circle>
      
      <circle cx="20" cy="8" r="1" fill="#f97316">
        <animate attributeName="opacity" values="0;1;0" dur="2.5s" begin="0.6s" repeatCount="indefinite" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 6,0; 0,0"
          dur="2.5s"
          begin="0.6s"
          repeatCount="indefinite"
        />
      </circle>
      
      <circle cx="12" cy="14" r="1" fill="#fbbf24">
        <animate attributeName="opacity" values="0;1;0" dur="2.5s" begin="1.2s" repeatCount="indefinite" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 0,6; 0,0"
          dur="2.5s"
          begin="1.2s"
          repeatCount="indefinite"
        />
      </circle>
      
      <circle cx="4" cy="8" r="1" fill="#f97316">
        <animate attributeName="opacity" values="0;1;0" dur="2.5s" begin="1.8s" repeatCount="indefinite" />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; -6,0; 0,0"
          dur="2.5s"
          begin="1.8s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  </div>
);

const About = () => {
  const theme = useTheme();
  const values = [
    {
      icon: MissionRocketSymbol,
      title: 'Mission-Driven',
      description: 'We are committed to solving real-world problems with innovative AI solutions.'
    },
    {
      icon: CustomerSymbol,
      title: 'Customer-Centric',
      description: 'Your success is our success. We build solutions that truly matter to your business.'
    },
    {
      icon: LiveSymbol,
      title: 'Living Innovation',
      description: 'Our AI systems are alive, constantly evolving and adapting to new challenges in real-time.'
    },
    {
      icon: ExcellenceSymbol,
      title: 'Excellence',
      description: 'Delivering world-class quality and exceptional results in every project.'
    }
  ]

  const timeline = [
    {
      year: '2021',
      title: 'Founded',
      description: 'Started with a vision to democratize AI for businesses of all sizes.'
    },
    {
      year: '2022',
      title: 'First AI Agent',
      description: 'Launched our first conversational AI agent for customer service.'
    },
    {
      year: '2023',
      title: 'Rapid Growth',
      description: 'Expanded to serve 100+ clients across multiple industries.'
    },
    {
      year: '2024',
      title: 'Enterprise Solutions',
      description: 'Deployed enterprise-grade AI systems for Fortune 500 companies.'
    },
    {
      year: '2025',
      title: 'Global Expansion',
      description: 'Reached 500+ clients worldwide with advanced AI automation solutions.'
    }
  ]

  return (
    <>
      {/* Global Background Effects */}
      <div className="global-grid"></div>
      <div className="global-glow"></div>
      <div className="global-grain"></div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900 perspective-container">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About <span className="text-shimmer">AI Solutions</span>
            </h1>
            <p className="text-xl text-white/60 mb-8">
              We're on a mission to transform businesses through intelligent automation and cutting-edge AI technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-black">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our <span className="text-shimmer">Story</span>
              </h2>
              <p className="text-white/60 mb-4">
                Founded in 2021, AI Solutions emerged from a simple observation: businesses were struggling to keep up with the rapid pace of digital transformation. Traditional automation was rigid, and AI was too complex for most organizations to implement effectively.
              </p>
              <p className="text-white/60 mb-4">
                We set out to change that. Our team of AI researchers, engineers, and business strategists came together to create intelligent automation solutions that are powerful, accessible, and transformative.
              </p>
              <p className="text-white/60">
                Today, we're proud to serve over 50 clients worldwide, helping them automate workflows, enhance customer experiences, and drive unprecedented growth through the power of AI.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass-effect rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">50+</div>
                    <div className="text-white/60">Happy Clients</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">95%</div>
                    <div className="text-white/60">Success Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">12</div>
                    <div className="text-white/60">Expert Team Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                    <div className="text-white/60">Support</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-shimmer">Values</span>
            </h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect rounded-xl p-6 text-center hover:border-primary/30 transition-all duration-300"
              >
                <value.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                <p className="text-white/60">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Evolution Section */}
      <EvolutionSection />
    </>
  )
}

export default About

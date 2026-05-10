import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight, Clock, Shield, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import '../components/marquee.css'

const Services = () => {
  const services = [
    {
      title: 'AI Agent Development',
      description: 'Custom-built AI agents tailored to your specific business needs and workflows.',
      features: ['Custom conversation flows', 'Multi-language support', 'Integration with existing systems', 'Continuous learning'],
      price: 'Custom Quote',
      popular: true
    },
    {
      title: 'Process Automation',
      description: 'Automate repetitive tasks and workflows to boost efficiency and reduce costs.',
      features: ['Workflow mapping', 'Automated approvals', 'Data entry automation', 'Error reduction'],
      price: 'Starting at $5,000/month',
      popular: false
    },
    {
      title: 'AI Consulting',
      description: 'Strategic guidance to help you leverage AI for maximum business impact.',
      features: ['AI readiness assessment', 'Implementation roadmap', 'Team training', 'Ongoing support'],
      price: 'Starting at $2,000/month',
      popular: false
    },
    {
      title: 'Enterprise Integration',
      description: 'Seamlessly integrate AI solutions with your existing enterprise systems.',
      features: ['ERP integration', 'CRM integration', 'Custom API development', 'Data migration'],
      price: 'Custom Quote',
      popular: false
    }
  ]

  const benefits = [
    {
      icon: Clock,
      title: '24/7 Operation',
      description: 'AI agents work around the clock without breaks or holidays.'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level security with compliance and data protection.'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Process tasks in seconds that would take humans hours.'
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our <span className="text-shimmer">Services</span>
            </h1>
            <p className="text-xl text-white/60 mb-8">
              Comprehensive AI solutions designed to transform your business operations and drive exponential growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-black">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 text-primary mx-auto mb-4">
                  {benefit.title === '24/7 Operation' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="clockGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="3s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="3s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                      </defs>
                      <circle cx="12" cy="12" r="10" stroke="url(#clockGradient)">
                        <animate attributeName="stroke-dasharray" values="0 63;63 63" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="stroke-dashoffset" values="63;-63" dur="2s" repeatCount="indefinite" />
                      </circle>
                      <polyline points="12 6 12 12 16 14" stroke="url(#clockGradient)">
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from="0 12 12"
                          to="360 12 12"
                          dur="4s"
                          repeatCount="indefinite"
                        />
                      </polyline>
                      <circle cx="12" cy="12" r="1" fill="url(#clockGradient)">
                        <animate attributeName="r" values="1;1.5;1" dur="1s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {benefit.title === 'Enterprise Security' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="3s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="3s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="shieldGlow">
                          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" stroke="url(#shieldGradient)" filter="url(#shieldGlow)">
                        <animate attributeName="stroke-width" values="2;3;2" dur="2s" repeatCount="indefinite" />
                      </path>
                      <path d="M12 8v4l3 1" stroke="url(#shieldGradient)">
                        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite" />
                      </path>
                      <circle cx="12" cy="12" r="0.5" fill="url(#shieldGradient)">
                        <animate attributeName="r" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                  {benefit.title === 'Lightning Fast' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                      <defs>
                        <linearGradient id="lightningGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f97316">
                            <animate attributeName="stop-color" values="#f97316;#fbbf24;#f97316" dur="2s" repeatCount="indefinite" />
                          </stop>
                          <stop offset="100%" stopColor="#fbbf24">
                            <animate attributeName="stop-color" values="#fbbf24;#f97316;#fbbf24" dur="2s" repeatCount="indefinite" />
                          </stop>
                        </linearGradient>
                        <filter id="lightningGlow">
                          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" stroke="url(#lightningGradient)" filter="url(#lightningGlow)">
                        <animate attributeName="stroke-width" values="2;4;2" dur="0.5s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="1s" repeatCount="indefinite" />
                      </polygon>
                      <circle cx="12" cy="12" r="1" fill="url(#lightningGradient)" opacity="0.8">
                        <animate attributeName="r" values="1;2;1" dur="0.8s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.8;0.3;0.8" dur="0.8s" repeatCount="indefinite" />
                      </circle>
                    </svg>
                  )}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-white/60">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Choose Your <span className="text-shimmer">AI Solution</span>
            </h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Flexible pricing and service packages to meet your specific needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative glass-effect rounded-xl p-8 hover:border-primary/30 transition-all duration-300 ${
                  service.popular ? 'border-primary/50' : 'border-white/10'
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-white/60 mb-6">{service.description}</p>
                <div className="mb-6">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center mb-2">
                      <CheckCircle className="w-4 h-4 text-primary mr-2" />
                      <span className="text-white/80 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="text-2xl font-bold text-primary mb-6">{service.price}</div>
                <Link
                  to="/contact"
                  className="w-full btn-primary inline-flex items-center justify-center"
                >
                  Get Started
                  <ArrowRight size={16} className="ml-2" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-black">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-shimmer">Process</span>
            </h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              From discovery to deployment, we make AI implementation seamless
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Discovery',
                description: 'We analyze your business needs and identify AI opportunities.'
              },
              {
                step: '02',
                title: 'Design',
                description: 'Create custom AI solutions tailored to your workflows.'
              },
              {
                step: '03',
                title: 'Development',
                description: 'Build and test AI agents with rigorous quality assurance.'
              },
              {
                step: '04',
                title: 'Deployment',
                description: 'Seamless integration and ongoing optimization.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-primary mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/60">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/20 to-primary/10">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-white/60 mb-8 max-w-2xl mx-auto">
              Let's discuss how our AI solutions can help you achieve your goals.
            </p>
            <Link 
              to="/contact" 
              className="btn-primary inline-flex items-center gap-2"
            >
              Schedule Consultation
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default Services

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Star, Users, TrendingUp, Zap, Bot, BarChart3, Globe2, Cpu, ChevronRight } from 'lucide-react'
import LightningEffect from '../components/LightningEffect'
import CursorSpotlight from '../components/CursorSpotlight'
import MarqueeBar from '../components/MarqueeBar'
import Logo3D from '../components/Logo3D'
import AventiousViewport from '../components/AventiousViewport'
import { Button } from '../components/ui/button'
import '../components/marquee.css'

const Home = () => {
  const heroRef = useRef(null)

  const floatingBadges = [
    { label: "AI Agents", icon: Bot,      delay: 0.8,  x: "-62%", y: "10%",   rotation: -6 },
    { label: "Analytics", icon: BarChart3, delay: 1.1,  x: "62%",  y: "0%",    rotation: 5  },
    { label: "Global",    icon: Globe2,    delay: 1.4,  x: "-55%", y: "68%",   rotation: 8  },
    { label: "AI Infra",  icon: Cpu,       delay: 1.7,  x: "58%",  y: "62%",   rotation: -4 },
  ]

  const stats = [
    { icon: Users, value: '50+', label: 'Happy Clients' },
    { icon: TrendingUp, value: '95%', label: 'Success Rate' },
    { icon: Star, value: '4.8/5', label: 'Customer Rating' },
  ]

  // Production Build: Neural Synthesis // Genesis 2021 // v1.0.0
  return (
    <>
      {/* Aventious Viewport */}
      <AventiousViewport />

              
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose <span className="text-shimmer">Our Expert Team</span>
            </h2>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
              Our expert team brings decades of combined experience to solve your most complex challenges.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Bespoke Development',
                description: 'Custom solutions crafted specifically for your unique business requirements and goals.',
                icon: '⚙️'
              },
              {
                title: 'Strategic Planning',
                description: 'Comprehensive analysis and roadmap development to ensure long-term success.',
                icon: '📋'
              },
              {
                title: 'Seamless Integration',
                description: 'Effortlessly connect with your existing systems and enhance their capabilities.',
                icon: '🔗'
              },
              {
                title: 'Performance Optimization',
                description: 'Accelerate your operations with optimized systems and enhanced efficiency.',
                icon: '⚡'
              },
              {
                title: 'Scalable Solutions',
                description: 'Enterprise-grade systems designed to scale with your growing success.',
                icon: '📈'
              },
              {
                title: 'Enterprise Security',
                description: 'Bank-level security with compliance and data protection.',
                icon: '🔒'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect rounded-[13px] p-8 hover:border-primary/30 transition-all duration-300 border-[1px] border-[rgba(255,255,255,0.1)]"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-white/60">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Marquee Bar with Moving Effect */}
          <div className="relative z-20">
            <MarqueeBar />
          </div>
        </div>
      </>
  )
}
export default Home

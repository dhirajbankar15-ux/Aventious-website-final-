import { Link } from 'react-router-dom'
import { Github, Twitter, Linkedin, Mail } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  
  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Mail, href: '#', label: 'Email' },
  ]

  const footerLinks = [
    {
      title: 'Company',
      links: [
        { path: '/about', label: 'About Us' },
        { path: '/why-aventious', label: 'Why Aventious' },
        { path: '/services', label: 'Services' },
        { path: '/ai-agents', label: 'AI Solutions' },
        { path: '/app-development', label: 'App Development' },
        { path: '/crm-solutions', label: 'CRM Solutions' },
        { path: '/hr-application', label: 'HR Application' },
        { path: '/lead-generation', label: 'Lead Generation' },
        { path: '/digital-marketing', label: 'Digital Marketing' },
        { path: '/saas-solutions', label: 'SaaS Solutions' },
        { path: '/website-building', label: 'Website Building' },
        { path: '/contact', label: 'Contact' },
      ]
    },
    {
      title: 'Services',
      links: [
        { path: '/ai-agents', label: 'AI Agents' },
        { path: '/app-development', label: 'App Development' },
        { path: '/crm-solutions', label: 'CRM Solutions' },
        { path: '/hr-application', label: 'HR Application' },
        { path: '/lead-generation', label: 'Lead Generation' },
        { path: '/digital-marketing', label: 'Digital Marketing' },
        { path: '/saas-solutions', label: 'SaaS Solutions' },
        { path: '/website-building', label: 'Website Building' },
        { path: '/services', label: 'Consulting' },
        { path: '/services', label: 'Development' },
        { path: '/services', label: 'Support' },
      ]
    },
    {
      title: 'Resources',
      links: [
        { path: '/', label: 'Documentation' },
        { path: '/', label: 'Blog' },
        { path: '/', label: 'Case Studies' },
        { path: '/app-development', label: 'App Development' },
        { path: '/contact', label: 'Get Started' },
      ]
    }
  ]

  return (
    <footer className="bg-gradient-to-b from-black to-gray-900 border-t border-white/10">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src="/logo.png" 
                alt="Aventious Official Logo" 
                className="h-12 w-auto"
              />
              <span className="text-2xl font-bold gradient-text">AI Solutions</span>
            </div>
            <p className="text-white/60 mb-6 max-w-md">
              Building intelligent AI solutions that transform businesses and automate workflows with cutting-edge technology.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-white/60 hover:text-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-white font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-white/60 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/60 text-sm mb-4 md:mb-0">
              © {currentYear} AI Solutions. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-white/60 hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-white/60 hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

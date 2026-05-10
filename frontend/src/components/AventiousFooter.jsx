import React from 'react';
import { Link } from 'react-router-dom';

const AventiousFooter = () => {
  return (
    <footer className="bg-gradient-to-b from-black to-gray-900 border-t border-white/10">
      <div className="container py-16 px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="text-white font-black text-xl italic">AVENTIOUS</div>
            <p className="text-white/60">
              Architecting Human Capability since 2021. Global Delivery from San Francisco, London, and Singapore.
            </p>
          </div>

          {/* Solutions */}
          <div className="space-y-4">
            <div className="text-white font-bold uppercase tracking-widest">Solutions</div>
            <ul className="space-y-2">
              <li><Link to="/ai-agents" className="text-white/60 hover:text-primary transition-colors">AI Agent Design</Link></li>
              <li><Link to="/lead-generation" className="text-white/60 hover:text-primary transition-colors">NeuralScan™ Lead Gen</Link></li>
              <li><Link to="/saas-solutions" className="text-white/60 hover:text-primary transition-colors">SaaS Architecture</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <div className="text-white font-bold uppercase tracking-widest">Legal</div>
            <ul className="space-y-2">
              <li><Link to="/privacy" className="text-white/60 hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-white/60 hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link to="/cookies" className="text-white/60 hover:text-primary transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4 text-right">
            <p className="text-white/60">hello@aventious.com</p>
            <p className="text-white/60">+1 (800) AVENTIOUS</p>
            <p className="text-white/60">© 2026 Aventious. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AventiousFooter;

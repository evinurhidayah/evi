
import React from 'react';
import { Mail, Linkedin, Github, Twitter, ArrowUpRight, Activity } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Mail className="w-5 h-5" />, href: "mailto:evinur@example.com", label: "Email" },
    { icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com/in/evinur", label: "LinkedIn" },
    { icon: <Github className="w-5 h-5" />, href: "https://github.com/evinur", label: "GitHub" },
    { icon: <Twitter className="w-5 h-5" />, href: "https://twitter.com/evinur", label: "Twitter" },
  ];

  return (
    <footer className="relative z-10 mt-20 bg-space-950">
      {/* Magic Gradient Top Border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-nebula-pink/50 to-transparent shadow-[0_0_15px_rgba(255,0,204,0.5)]" />
      
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold font-sans">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-nebula-pink to-nebula-cyan animate-magic-flow">
                Evi
              </span>
            </h2>
            <p className="text-blue-100/60 max-w-xs leading-relaxed">
              Architecting digital solutions across the vastness of the web. Turning chaos into logic, one system at a time.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full w-fit border border-emerald-400/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              ALL SYSTEMS OPERATIONAL
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-white font-bold mb-6 font-sans tracking-wide">Coordinates</h3>
            <ul className="space-y-4">
              {['Home', 'About', 'Case Studies', 'Process'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-blue-100/60 hover:text-nebula-pink transition-colors flex items-center gap-2 group w-fit">
                    <span className="w-1.5 h-1.5 rounded-full bg-nebula-deep/50 group-hover:bg-nebula-pink transition-colors" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h3 className="text-white font-bold mb-6 font-sans tracking-wide">Establish Comms</h3>
            <p className="text-blue-100/60 mb-6">
              Ready to launch your next mission? I'm currently available for new system architecture projects.
            </p>
            
            <div className="flex gap-4">
              {socialLinks.map((link, index) => (
                <a 
                  key={index}
                  href={link.href}
                  aria-label={link.label}
                  className="p-3 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-nebula-deep/20 hover:border-nebula-pink/50 hover:shadow-[0_0_20px_rgba(183,0,255,0.4)] transition-all duration-300 group relative"
                >
                  {link.icon}
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-nebula-cyan rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-blue-100/40 font-mono">
          <p>© {currentYear} Evi. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-nebula-pink cursor-pointer transition-colors">Privacy Protocol</span>
            <span className="hover:text-nebula-pink cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
      
      {/* Background Glow at bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-nebula-deep/10 blur-[100px] rounded-full pointer-events-none" />
    </footer>
  );
};

// OPTIMASI: Mencegah re-render yang tidak perlu
export default React.memo(Footer);

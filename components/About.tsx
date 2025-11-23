
import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, Code, Database, Layout, 
  GitBranch, Terminal, Brain, Zap, 
  MessageSquare, GraduationCap, Award, 
  TrendingUp, Share2
} from 'lucide-react';

const MotionDiv = motion.div as any;
const MotionH3 = motion.h3 as any;
const MotionP = motion.p as any;

const About: React.FC = () => {
  
  const techStack = {
    modeling: {
      title: "Modeling & Architecture",
      icon: <Layout className="w-5 h-5 text-nebula-cyan" />,
      skills: ["UML Design", "BPMN 2.0", "Sequence Diagrams", "Figma (Wireframing)", "System Architecture"]
    },
    data: {
      title: "Data & Development",
      icon: <Database className="w-5 h-5 text-nebula-pink" />,
      skills: ["SQL (Advanced)", "Python", "REST & GraphQL APIs", "JSON/XML Parsing", "PostgreSQL"]
    },
    tools: {
      title: "Management & Tools",
      icon: <Terminal className="w-5 h-5 text-purple-400" />,
      skills: ["JIRA / Confluence", "Git & Version Control", "Postman", "Tableau", "Agile/Scrum"]
    }
  };

  const softSkills = [
    {
      title: "Analytical Thinking",
      desc: "Deconstructing complex chaos into logical, actionable components.",
      icon: <Brain className="w-6 h-6 text-nebula-cyan" />
    },
    {
      title: "Bridge Communication",
      desc: "Translating 'Dev-Speak' to Business goals and vice versa seamlessly.",
      icon: <MessageSquare className="w-6 h-6 text-nebula-pink" />
    },
    {
      title: "Strategic Problem Solving",
      desc: "Identifying bottlenecks before they become blockers.",
      icon: <Zap className="w-6 h-6 text-yellow-400" />
    }
  ];

  const education = [
    {
      degree: "B.S. Computer Science",
      school: "University of Technology",
      year: "2018 - 2022",
      icon: <GraduationCap className="w-5 h-5" />
    },
    {
      degree: "Google Data Analytics",
      school: "Professional Certification",
      year: "2023",
      icon: <Award className="w-5 h-5" />
    },
    {
      degree: "Certified Business Analysis Pro (CBAP)",
      school: "IIBA (In Progress)",
      year: "2024",
      icon: <Award className="w-5 h-5" />
    }
  ];

  return (
    <section className="relative z-10 py-24 px-4 max-w-6xl mx-auto">
      
      {/* Section Header */}
      <MotionH3 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-center mb-16 text-white font-sans drop-shadow-[0_0_10px_rgba(255,0,204,0.5)]"
      >
        System Profile
      </MotionH3>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Left Col: The Story (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          <MotionDiv
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-space-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 relative overflow-hidden group hover:border-nebula-pink/50 transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(183,0,255,0.2)]"
          >
            {/* Magic Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-nebula-pink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-full bg-nebula-deep/20 text-nebula-light border border-nebula-deep/50 group-hover:scale-110 transition-transform duration-300">
                  <User className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-bold text-white group-hover:text-nebula-pink transition-colors">The Origin Story</h4>
              </div>
              
              <div className="space-y-4 text-blue-100/80 leading-relaxed text-lg">
                <p>
                  My journey didn't start with spreadsheets; it started with <span className="text-nebula-cyan font-mono">console.log('Hello World')</span>. 
                  Starting as a developer, I loved the logic of code but often found myself frustrated by the ambiguity of requirements.
                </p>
                <p>
                  I realized that the most critical bugs weren't in the code, but in the <strong>communication</strong> between business needs and technical implementation.
                  I pivoted to System Analysis to become that missing link—the translator who ensures that what is <em>needed</em> is exactly what gets <em>built</em>.
                </p>
                <p>
                  Today, I leverage my technical background to design architectures that are not only theoretically sound but practically scalable.
                </p>
              </div>
            </div>
          </MotionDiv>

          {/* Soft Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {softSkills.map((skill, idx) => (
              <MotionDiv
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-space-900/40 backdrop-blur-md border border-white/10 p-6 rounded-xl hover:bg-space-800/40 hover:border-nebula-cyan/50 transition-all duration-500 group relative overflow-hidden hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]"
              >
                {/* Cyan Magic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-nebula-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="relative z-10">
                  <div className="mb-4 p-2 bg-space-950 w-fit rounded-lg border border-white/10 group-hover:border-nebula-cyan/50 transition-colors shadow-lg">
                    {skill.icon}
                  </div>
                  <h5 className="text-white font-bold mb-2 group-hover:text-nebula-cyan transition-colors">{skill.title}</h5>
                  <p className="text-sm text-blue-100/60 group-hover:text-blue-100/90 transition-colors">{skill.desc}</p>
                </div>
              </MotionDiv>
            ))}
          </div>
        </div>

        {/* Right Col: Education & Certs (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <MotionDiv
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="h-full bg-space-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 relative overflow-hidden group hover:border-nebula-purple/50 transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(183,0,255,0.2)]"
          >
             {/* Purple Magic Overlay */}
             <div className="absolute inset-0 bg-gradient-to-bl from-nebula-deep/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

             <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                   <GraduationCap className="w-6 h-6 text-nebula-cyan group-hover:text-white transition-colors" />
                   <h4 className="text-xl font-bold text-white group-hover:text-nebula-cyan transition-colors">Flight Academy</h4>
                </div>

                <div className="space-y-8 relative">
                   {/* Vertical Line */}
                   <div className="absolute left-[19px] top-2 bottom-2 w-[2px] bg-white/10 group-hover:bg-nebula-cyan/30 transition-colors" />

                   {education.map((edu, idx) => (
                     <div key={idx} className="relative flex gap-4 group/item">
                       <div className="relative z-10 w-10 h-10 rounded-full bg-space-950 border border-nebula-cyan/50 flex items-center justify-center shadow-[0_0_10px_rgba(0,240,255,0.2)] group-hover/item:shadow-[0_0_15px_rgba(0,240,255,0.5)] group-hover/item:border-nebula-cyan transition-all">
                         {React.cloneElement(edu.icon as any, { className: "w-4 h-4 text-nebula-cyan group-hover/item:text-white transition-colors" })}
                       </div>
                       <div>
                         <h5 className="text-white font-bold text-lg leading-tight group-hover/item:text-nebula-cyan transition-colors">{edu.degree}</h5>
                         <p className="text-nebula-pink text-sm mb-1">{edu.school}</p>
                         <span className="text-xs font-mono text-white/40 bg-white/5 px-2 py-0.5 rounded group-hover/item:bg-white/10 transition-colors">{edu.year}</span>
                       </div>
                     </div>
                   ))}
                </div>
             </div>
          </MotionDiv>
        </div>
      </div>

      {/* Tech Stack / Mission Loadout */}
      <MotionDiv
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-space-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 md:p-10 relative overflow-hidden group hover:border-nebula-pink/30 transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,0,204,0.1)]"
      >
         <div className="absolute inset-0 bg-gradient-to-r from-nebula-pink/5 via-transparent to-nebula-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
         
         <div className="relative z-10">
            <h4 className="text-2xl font-bold text-white mb-8 text-center flex items-center justify-center gap-3">
                <Code className="w-6 h-6 text-nebula-pink group-hover:animate-pulse-glow" />
                Mission Loadout
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {Object.entries(techStack).map(([key, category], idx) => (
                  <div key={key} className="space-y-4">
                    <div className="flex items-center gap-3 mb-2">
                      {category.icon}
                      <h5 className="text-lg font-bold text-white/90 group-hover:text-white transition-colors">{category.title}</h5>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, sIdx) => (
                        <span 
                          key={sIdx} 
                          className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-sm text-blue-100/70 hover:bg-nebula-pink/10 hover:text-white hover:border-nebula-pink/30 hover:shadow-[0_0_15px_rgba(255,0,204,0.1)] transition-all duration-300 cursor-default backdrop-blur-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
         </div>
      </MotionDiv>

    </section>
  );
};

// OPTIMASI: Mencegah re-render yang tidak perlu
export default React.memo(About);


import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';
import { FolderGit2, ExternalLink, ArrowRight } from 'lucide-react';

export const projects: Project[] = [
  {
    id: 1,
    title: "Nebula ERP Integration",
    role: "Lead Analyst",
    description: "Designed the data flow and integration architecture for a large-scale enterprise resource planning migration.",
    challenge: "The client was operating on three disconnected legacy systems, causing a 48-hour delay in data synchronization between sales, inventory, and finance. Data integrity issues were leading to a 15% error rate in monthly reporting.",
    solution: "I architected a centralized middleware solution using an Event-Driven Architecture. We utilized a message queue system to ensure real-time data consistency. I mapped over 500 legacy processes to new system workflows and created comprehensive API contracts for the engineering team.",
    technologies: ["Kafka", "REST APIs", "Python", "PostgreSQL", "UML Modeling"],
    results: [
      "Reduced data synchronization time from 48 hours to < 2 seconds.",
      "Eliminated data integrity errors by 99.9%.",
      "Automated 12 manual reporting workflows."
    ]
  },
  {
    id: 2,
    title: "Stellar FinTech Core",
    role: "System Architect",
    description: "Analyzed security requirements and transaction latency for a high-frequency trading platform.",
    challenge: "The existing platform suffered from latency spikes during market open, leading to failed transactions. Additionally, new compliance regulations required stricter audit trails which the current database couldn't handle efficiently.",
    solution: "Designed a low-latency microservices architecture. I defined the strict non-functional requirements for throughput (10k TPS) and introduced a dedicated immutable ledger service for audit compliance. Produced detailed sequence diagrams to identify and eliminate bottlenecks.",
    technologies: ["Golang", "gRPC", "Redis", "AWS", "Sequence Diagrams"],
    results: [
      "Achieved consistent sub-millisecond latency for 99th percentile.",
      "100% compliance with new financial audit regulations.",
      "Scalability increased to handle 5x peak load."
    ]
  },
  {
    id: 3,
    title: "Orbit Inventory System",
    role: "Business Analyst",
    description: "Conducted stakeholder interviews and requirement gathering for a global warehouse management system.",
    challenge: "Warehouse staff were using paper-based tracking which led to 'ghost inventory'—items listed in the system but physically missing. This caused shipping delays and customer dissatisfaction.",
    solution: "I led the requirements gathering phase for a new RFID-based tracking system. I conducted 20+ stakeholder interviews and created user stories. The solution involved mobile handheld scanners and a real-time dashboard for logic-based stock reconciliation.",
    technologies: ["JIRA", "BPMN 2.0", "Tableau", "RFID Logic", "SQL"],
    results: [
      "Reduced inventory discrepancies (ghost stock) by 40%.",
      "Cut warehouse picking time by 35%.",
      "Improved order fulfillment accuracy to 99.5%."
    ]
  }
];

const MotionH3 = motion.h3 as any;
const MotionDiv = motion.div as any;

interface ProjectsProps {
  onProjectClick: (project: Project) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onProjectClick }) => {
  return (
    <section className="relative z-10 py-20 px-4 max-w-6xl mx-auto">
      <MotionH3 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-center mb-16 text-white font-sans drop-shadow-[0_0_10px_rgba(255,0,204,0.5)]"
      >
        Case Studies
      </MotionH3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <MotionDiv
            key={project.id}
            layoutId={`project-card-${project.id}`}
            onClick={() => onProjectClick(project)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ y: -10 }}
            className="bg-space-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-nebula-pink/50 transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(183,0,255,0.2)] relative overflow-hidden group cursor-pointer flex flex-col"
          >
            {/* Magic Glow Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-nebula-pink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div className="relative z-10 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <FolderGit2 className="w-8 h-8 text-nebula-cyan group-hover:text-white transition-colors" />
                <div className="p-2 rounded-full bg-white/5 group-hover:bg-nebula-pink/20 transition-colors">
                   <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
                </div>
              </div>
              
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-nebula-light transition-colors">
                {project.title}
              </h4>
              
              <div className="inline-block self-start px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-nebula-pink mb-4 font-mono">
                {project.role}
              </div>
              
              <p className="text-blue-100/70 text-sm leading-relaxed mb-4 flex-1">
                {project.description}
              </p>

              <span className="text-xs font-bold text-nebula-cyan uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                View Details
              </span>
            </div>
          </MotionDiv>
        ))}
      </div>
    </section>
  );
};

export default React.memo(Projects);

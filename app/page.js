'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Home() {
  const skills = {
    frontend: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'Tailwind CSS'],
    backend: ['Node.js', 'Express.js', 'MongoDB', 'MySQL'],
    tools: ['GitHub', 'VS Code', 'Vercel']
  };

  // 1. Add your 3 projects data here
  const projects = [
    {
      title: 'Ahmedabad E-sports Platform',
      description: 'A dark-themed gaming community platform engineered with transparent layouts and robust user management interfaces.',
      tags: ['Next.js', 'Tailwind CSS'],
      liveLink: 'https://ahmedabadesports.vercel.app/',
      codeLink: 'https://github.com/YASHH902/AE_PROJECT'
    },
    {
      title: 'Online-Store UI',
      description: 'A clean, responsive online shopping UI built for effortless browsing and purchasing..',
      tags: ['React.js', 'Node.js', 'Tailwind CSS'],
      codeLink: '#'
    },
    {
      title: 'Tech Company Website UI',
      description: 'An automation matrix tool built to capture asset data details and structure them cleanly into organized databases.',
      tags: ['React.js', 'Tailwind CSS', 'JavaScript'],
      codeLink: '#'
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0, transition: { duration: 1.5, ease: 'easeOut' } }
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#f4f4f5] font-sans antialiased selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      
      {/* Dynamic Animated Ambient Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-[10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none animate-pulse duration-[6000ms]" />

      {/* 1. Transparent Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.05] bg-[#0a0a0c]/70 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-mono text-xl tracking-wider bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent font-bold">
            YASH.DEV
          </span>
          <div className="flex gap-6 text-sm text-zinc-400 font-medium">
            <a href="#work" className="hover:text-purple-400 hover:underline transition-colors">Work</a>
            <a href="#skills" className="hover:text-purple-400 hover:underline transition-colors">Skills</a>
            <a href="#contact" className="hover:text-purple-400 hover:underline transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-6 pt-36 pb-24 relative z-10">
        
        {/* 2. Hero Section */}
        <section className="mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for new opportunities
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight mb-6 max-w-3xl leading-[1.1]"
          >
            I'm <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Yash Tayde</span>. I design and build full-stack web applications.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-lg md:text-xl max-w-xl mb-8 leading-relaxed"
          >
            A frontend-focused full-stack developer blending clean interactive design with solid architecture.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <motion.a 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#work" 
              className="px-6 py-3 bg-white text-black font-medium rounded-lg transition-all duration-200 text-sm shadow-lg shadow-white/5"
            >
              View Projects
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.03, backgroundColor: 'rgba(39, 39, 42, 0.8)' }}
              whileTap={{ scale: 0.98 }}
              href="#contact" 
              className="px-6 py-3 bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium rounded-lg transition-all duration-200 text-sm"
            >
              Let's Connect
            </motion.a>
          </motion.div>
        </section>

        {/* 3. The Animated Bento Grid Section */}
        <section id="skills" className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-24">
          {/* Box 1: Core Bio */}
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            whileHover={{ y: -5 }}
            className="md:col-span-2 rounded-2xl border border-white/[0.05] bg-zinc-900/20 p-8 flex flex-col justify-between transition-colors duration-300 hover:border-indigo-500/30 backdrop-blur-sm"
          >
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-4">About Me</p>
              <h3 className="text-xl font-semibold mb-3 text-white">Bridging the gap between code and aesthetic</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                I specialize in building rapid, production-ready user interfaces with Next.js and Tailwind, backed by robust APIs and database architectures. Focused on creating digital experiences that feel smooth, intentional, and highly performant.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/[0.05] flex gap-4 text-xs font-mono text-zinc-500">
              <span>Based in India</span>
              <span>•</span>
              <span>Focused on UX/UI & Performance</span>
            </div>
          </motion.div>

          {/* Box 2: GitHub Callout */}
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            whileHover={{ y: -5 }}
            className="rounded-2xl border border-white/[0.05] bg-zinc-900/20 p-8 flex flex-col justify-between transition-colors duration-300 hover:border-purple-500/30 backdrop-blur-sm group"
          >
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-4">Platform</p>
              <h3 className="text-xl font-semibold mb-2 text-white">Open Source</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                I manage version control, collaborate, and deploy everything transparently.
              </p>
            </div>
            <motion.a 
              whileHover={{ x: 3 }}
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mt-6 flex items-center justify-between w-full px-4 py-3 bg-zinc-800/30 border border-zinc-800 rounded-xl group-hover:bg-purple-500/10 group-hover:border-purple-500/20 transition-all text-sm font-medium"
            >
              <span>Check GitHub Profile</span>
              <svg className="w-4 h-4 text-zinc-400 group-hover:text-purple-400 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.a>
          </motion.div>

          {/* Box 3: Tech Stack Capsule */}
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="md:col-span-3 rounded-2xl border border-white/[0.05] bg-zinc-900/10 p-8 backdrop-blur-sm"
          >
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-6">Expertise Stack</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-sm font-semibold tracking-wider text-indigo-400 uppercase mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Frontend
                </h4>
                <motion.div variants={staggerContainer} className="flex flex-wrap gap-2">
                  {skills.frontend.map((skill) => (
                    <motion.span 
                      variants={fadeInUp}
                      whileHover={{ scale: 1.05, y: -2 }}
                      key={skill} 
                      className="px-3 py-1.5 text-xs font-medium rounded-md bg-zinc-950/60 border border-zinc-800 text-zinc-300 hover:border-indigo-500/40 hover:text-white transition-colors duration-150 cursor-default select-none"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              <div>
                <h4 className="text-sm font-semibold tracking-wider text-purple-400 uppercase mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400" /> Backend & DB
                </h4>
                <motion.div variants={staggerContainer} className="flex flex-wrap gap-2">
                  {skills.backend.map((skill) => (
                    <motion.span 
                      variants={fadeInUp}
                      whileHover={{ scale: 1.05, y: -2 }}
                      key={skill} 
                      className="px-3 py-1.5 text-xs font-medium rounded-md bg-zinc-950/60 border border-zinc-800 text-zinc-300 hover:border-purple-500/40 hover:text-white transition-colors duration-150 cursor-default select-none"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              <div>
                <h4 className="text-sm font-semibold tracking-wider text-purple-400 uppercase mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400" /> Tools
                </h4>
                <motion.div variants={staggerContainer} className="flex flex-wrap gap-2">
                  {skills.tools.map((skill) => (
                    <motion.span 
                      variants={fadeInUp}
                      whileHover={{ scale: 1.05, y: -2 }}
                      key={skill} 
                      className="px-3 py-1.5 text-xs font-medium rounded-md bg-zinc-950/60 border border-zinc-800 text-zinc-300 hover:border-zinc-500/40 hover:text-white transition-colors duration-150 cursor-default select-none"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 4. NEW: Projects Curation Section */}
        <section id="work" className="mb-24 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">Selected Releases</p>
              <h2 className="text-3xl font-bold text-white tracking-tight">Case Studies</h2>
            </div>
            <div className="h-[1px] flex-1 bg-white/[0.05] hidden md:block mx-8 mb-2" />
            <span className="text-xs font-mono text-zinc-600 self-start md:self-auto">[ PORTFOLIO v2.6 ]</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeInUp}
                whileHover={{ y: -6, borderColor: 'rgba(99, 102, 241, 0.25)' }}
                className="rounded-2xl border border-white/[0.04] bg-zinc-900/10 p-6 flex flex-col justify-between backdrop-blur-sm transition-colors duration-300 group"
              >
                <div>
                  {/* Project Meta info */}
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mb-6">
                    <span>0{idx + 1} // RELEASE</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 group-hover:bg-indigo-400 transition-colors" />
                  </div>
                  
                  <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-white transition-colors mb-2">
                    {project.title}
                  </h3>
                  
                  <p className="text-zinc-400 text-xs leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Project Stacks */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 text-[10px] font-mono bg-zinc-950/40 text-zinc-400 border border-zinc-800 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions links */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/[0.03] text-xs font-mono">
                    <a href={project.liveLink} target='_blank' className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1">
                      LIVE_DEMO <span>↗</span>
                    </a>
                    <a href={project.codeLink} target='_blank' className="text-zinc-500 hover:text-zinc-300 transition-colors">
                      REPOSITORY
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. Contact Footer Block */}
        <motion.section 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          id="contact" 
          className="border-t border-white/[0.05] pt-16 text-center max-w-xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-4">Let's create something iconic.</h2>
          <p className="text-zinc-400 text-sm mb-8">
            Looking for a clean developer to jump into a project, build a high-performance frontend, or craft full-stack services? Drop a message.
          </p>
          <motion.a 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="mailto:yash@example.com" 
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm font-medium text-white hover:bg-zinc-800 transition-colors group"
          >
            <span>yashtayde1810@gmail.com</span>
            <svg className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
          </motion.a>
        </motion.section>

      </main>
    </div>
  );
}
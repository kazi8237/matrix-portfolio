// ============================================
// MAIN PORTFOLIO COMPONENT
// Waliyoddin Kazi - Frontend Engineer
// Matrix-themed terminal portfolio
// ============================================

import { useState, useEffect } from 'react';
import MatrixRain from './MatrixRain';
import {
  FaGithub, FaLinkedin, FaEnvelope, FaPhone,
  FaMapMarkerAlt, FaGraduationCap, FaBriefcase,
  FaCode, FaServer, FaDatabase, FaReact,
  FaNodeJs, FaPython, FaDocker, FaGitAlt,
  FaExternalLinkAlt, FaStar, FaTerminal, FaUser,
  FaLaptopCode, FaMobile, FaCloud
} from 'react-icons/fa';
import {
  SiJavascript, SiTypescript, SiMongodb,
  SiExpress, SiRedux, SiTailwindcss,
  SiNextdotjs, SiPostman, SiVite
} from 'react-icons/si';

function App() {
  // ============================================
  // STATE MANAGEMENT
  // ============================================
  const [bootComplete, setBootComplete] = useState(false); // Boot sequence complete hua?
  const [showContent, setShowContent] = useState(false); // Main content dikhana hai?
  const [activeSection, setActiveSection] = useState('home'); // Currently active section
  const [typedText, setTypedText] = useState(''); // Terminal typing effect ke liye
  const [commandHistory, setCommandHistory] = useState([]); // Terminal commands ka history

  // ============================================
  // BOOT SEQUENCE - Site load hone pe pehle ye chalega
  // ============================================
  useEffect(() => {
    // Boot messages jo terminal me dikhenge
    const bootMessages = [
      'Initializing system...',
      'Loading kernel modules...',
      'Establishing secure connection...',
      'Decrypting portfolio data...',
      'Access granted.',
    ];

    let delay = 0;
    bootMessages.forEach((msg, i) => {
      setTimeout(() => {
        setCommandHistory(prev => [...prev, { text: msg, type: 'system' }]);
      }, delay);
      delay += 800; // Har message ke beech 800ms gap
    });

    // 4 second baad boot complete
    setTimeout(() => {
      setBootComplete(true);
      // Aur 1 second baad main content show
      setTimeout(() => setShowContent(true), 1000);
    }, delay);
  }, []);

  // ============================================
  // TYPING ANIMATION - Name type hoga
  // ============================================
  useEffect(() => {
    if (!bootComplete) return;
    const name = 'Waliyoddin_Kazi';
    let i = 0;
    const interval = setInterval(() => {
      if (i < name.length) {
        setTypedText(name.substring(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [bootComplete]);

  // ============================================
  // SCROLL HIGHLIGHT - Current section track karna
  // ============================================
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ============================================
  // SKILLS DATA - Tere skills ka array
  // ============================================
  const skills = [
    { category: 'Frontend', icon: <FaLaptopCode />, items: [
      { name: 'React.js', level: 95, icon: <FaReact className="text-blue-400" /> },
      { name: 'Next.js', level: 85, icon: <SiNextdotjs className="text-white" /> },
      { name: 'JavaScript', level: 95, icon: <SiJavascript className="text-yellow-400" /> },
      { name: 'TypeScript', level: 75, icon: <SiTypescript className="text-blue-600" /> },
      { name: 'Tailwind CSS', level: 92, icon: <SiTailwindcss className="text-cyan-400" /> },
      { name: 'Redux', level: 88, icon: <SiRedux className="text-purple-500" /> },
    ]},
    { category: 'Backend', icon: <FaServer />, items: [
      { name: 'Node.js', level: 80, icon: <FaNodeJs className="text-green-500" /> },
      { name: 'Express.js', level: 78, icon: <SiExpress className="text-white" /> },
      { name: 'MongoDB', level: 72, icon: <SiMongodb className="text-green-400" /> },
      { name: 'REST APIs', level: 90, icon: <FaCloud className="text-orange-400" /> },
    ]},
    { category: 'Tools', icon: <FaTerminal />, items: [
      { name: 'Git', level: 90, icon: <FaGitAlt className="text-red-500" /> },
      { name: 'Postman', level: 85, icon: <SiPostman className="text-orange-500" /> },
      { name: 'Vite', level: 80, icon: <SiVite className="text-purple-400" /> },
      { name: 'Docker', level: 45, icon: <FaDocker className="text-blue-500" /> },
    ]},
  ];

  // ============================================
  // PROJECTS DATA
  // ============================================
  const projects = [
    {
      name: 'Smart Dashboard',
      description: 'Advanced React dashboard with search, sort, real-time filtering, and error boundaries.',
      tech: ['React', 'Axios', 'REST API'],
      stars: 12,
      url: 'https://github.com/kazi8237/smart-dashboard',
      color: '#4A90D9'
    },
    {
      name: 'Auto-Suggest Search',
      description: 'Production-grade auto-complete with 300ms debounce, caching, and keyboard navigation.',
      tech: ['React', 'Custom Hooks', 'Accessibility'],
      stars: 8,
      url: 'https://github.com/kazi8237/auto-suggest-search',
      color: '#00C853'
    },
    {
      name: 'Task Board (Kanban)',
      description: 'Trello-like board with drag-drop, optimistic UI, and local persistence.',
      tech: ['React', 'DnD', 'LocalStorage'],
      stars: 5,
      url: 'https://github.com/kazi8237/task-board',
      color: '#FF6B6B'
    },
    {
      name: 'Matrix Portfolio',
      description: 'Interactive terminal-style portfolio with Matrix rain and glitch effects.',
      tech: ['React', 'Canvas API', 'Tailwind'],
      stars: 3,
      url: 'https://github.com/kazi8237/waliyoddin-kazi-portfolio',
      color: '#00ff41'
    },
  ];

  // ============================================
  // EXPERIENCE DATA
  // ============================================
  const experiences = [
    {
      period: '2024 - 6 julay 2024',
      title: 'Mern Stack Developer Intern',
      company: 'Full Stack Academy Hyderabad TG India',
      duration: '1 Year Experience',
      description: 'Building enterprise-grade web applications. Leading frontend architecture decisions and mentoring junior developers.',
      skills: ['React', 'Next.js', 'TypeScript', 'Redux' , 'Node.js', 'Express.js', 'MongoDB']
    },
    {
      period: '2025 - 6 julay 2025',
      title: 'Mern Stack Developer',
      company: 'Web Development Arena',
      duration: '6 Months',
      description: 'Developed responsive websites and e-commerce solutions. Gained hands-on experience with modern frameworks.',
      skills: ['JavaScript ES6 Fundamentals', 'React', 'CSS', 'REST APIs' , 'Node.js', 'Express.js', 'MongoDB']
    },
    {
      period: ' 6 july 2025 to 12 December 2025',
      title: 'Frontend Intern',
      company: 'Bluestock',
      duration: '6 Months',
      description: 'Started frontend journey building UI components and learning industry best practices.',
      skills: ['HTML', 'CSS', 'JavaScript', 'Git', 'TailwindCSS', 'Bootstrap','React js', 'Next js', 'Redux']
    },
  ];

  // ============================================
  // CONTACT DATA
  // ============================================
  const contactInfo = {
    phone: '+91 9834634951',
    email: 'kaziwaliyoddin8237@gmail.com',
    github: 'https://github.com/kazi8237',
    linkedin: 'https://www.linkedin.com/in/waliyoddin-kazi-7454531a2',
    location: 'India'
  };

  // Agar boot complete nahi hua to sirf Matrix rain dikhao
  if (!showContent) {
    return (
      <div className="relative w-full h-screen bg-black text-green-400 font-mono overflow-hidden">
        <MatrixRain />
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="text-center">
            <h1 className="text-4xl mb-8 glitch">SYSTEM BOOTING...</h1>
            <div className="text-left max-w-lg mx-auto space-y-2 text-sm">
              {commandHistory.map((cmd, i) => (
                <div key={i} className="fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                  <span className="text-green-400">[</span>
                  <span className="text-white">OK</span>
                  <span className="text-green-400">]</span>
                  <span className="ml-2 text-gray-400">{cmd.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================
  // MAIN PORTFOLIO UI - Boot complete ke baad dikhao
  // ============================================
  return (
    <div className="relative min-h-screen bg-black text-green-400 font-mono">
      <MatrixRain />
      <div className="scanline"></div>

      {/* ============================================
          NAVIGATION BAR - Terminal style
          ============================================ */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-sm border-b border-green-500/30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center flex-wrap">
          {/* Left side - Logo */}
          <div className="flex items-center gap-2 text-lg">
            <FaTerminal className="text-green-400" />
            <span className="text-green-400 font-bold">root@kazi:~$</span>
            <span className="cursor">_</span>
          </div>

          {/* Right side - Navigation Links */}
          <div className="flex gap-1 flex-wrap">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'skills', label: 'Skills' },
              { id: 'experience', label: 'Experience' },
              { id: 'projects', label: 'Projects' },
              { id: 'contact', label: 'Contact' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
                className={`px-3 py-2 text-sm transition-all hover:text-green-300 border-b-2 ${
                  activeSection === item.id ? 'border-green-400 text-green-400' : 'border-transparent text-gray-500'
                }`}
              >
                ./{item.label.toLowerCase()}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ============================================
          HERO SECTION - Terminal style introduction
          ============================================ */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          
          {/* Glitch effect name */}
          <div className="mb-6">
            <p className="text-green-400 text-sm mb-2">
              {'>'} initiating connection...
            </p>
            <h1 className="text-6xl md:text-8xl font-bold text-green-400 glitch mb-4">
              {typedText}
              <span className="cursor">_</span>
            </h1>
            <p className="text-xl md:text-2xl text-green-300/70">
              {'>'} Frontend Engineer | MERN Stack Developer
            </p>
          </div>

          {/* Status bars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mt-8 mb-8">
            <div className="border border-green-500/30 bg-black/50 rounded p-3 text-center border-glow">
              <div className="text-green-400 text-2xl font-bold">2+</div>
              <div className="text-xs text-gray-500">Years Experience</div>
            </div>
            <div className="border border-green-500/30 bg-black/50 rounded p-3 text-center border-glow">
              <div className="text-green-400 text-2xl font-bold">20+</div>
              <div className="text-xs text-gray-500">Projects Done</div>
            </div>
            <div className="border border-green-500/30 bg-black/50 rounded p-3 text-center border-glow">
              <div className="text-green-400 text-2xl font-bold">BCA</div>
              <div className="text-xs text-gray-500">Education</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="#projects" className="border border-green-400 text-green-400 px-6 py-2 rounded hover:bg-green-400/10 transition-all">
              {'>'} view_projects
            </a>
            <a href="#contact" className="border border-green-400 text-green-400 px-6 py-2 rounded hover:bg-green-400/10 transition-all">
              {'>'} establish_connection
            </a>
          </div>
        </div>
      </section>

      {/* ============================================
          ABOUT SECTION - Terminal window style
          ============================================ */}
      <section id="about" className="py-24 px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section title */}
          <h2 className="text-3xl font-bold text-green-400 mb-2">
            <span className="text-gray-500">$</span> cat about.txt
          </h2>
          <div className="h-0.5 bg-green-500/30 mb-12"></div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Photo + Glitch border */}
            <div className="flex justify-center">
              <div className="relative w-64 h-64">
                {/* Ye border Matrix style spin effect degi */}
                <div className="absolute inset-0 border-2 border-green-400/50 rounded-lg animate-pulse"></div>
                <div className="absolute inset-2 border border-green-400/30 rounded-lg overflow-hidden bg-black">
           {/* ============================================
    APNI PHOTO YAHA LAGANA:
    Option 1: Local - public folder me photo daal ke '/img.png.jpg' likh
    Option 2: Online - Imgur se link paste kar
    ============================================ */}
<img 
  src="https://via.placeholder.com/300x300/0a0a0a/00ff41?text=WK"
  alt="Waliyoddin Kazi"
  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
/>
                </div>
              </div>
            </div>

            {/* About Text - Terminal style */}
            <div className="space-y-4">
              {/* Terminal prompt with typing effect */}
              <div className="border border-green-500/20 bg-black/80 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3 border-b border-green-500/20 pb-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-xs text-gray-500 ml-2">terminal -- about</span>
                </div>
                <div className="space-y-2 text-sm">
                  <p><span className="text-green-400">$</span> <span className="text-gray-300">whoami</span></p>
                  <p className="text-green-300 ml-4">Waliyoddin Kazi - Frontend Engineer</p>
                  <p><span className="text-green-400">$</span> <span className="text-gray-300">cat education.txt</span></p>
                  <p className="text-green-300 ml-4">Bachelor of Computer Applications (BCA)</p>
                  <p><span className="text-green-400">$</span> <span className="text-gray-300">cat location.txt</span></p>
                  <p className="text-green-300 ml-4 flex items-center gap-2"><FaMapMarkerAlt className="text-red-400" /> India</p>
                  <p><span className="text-green-400">$</span> <span className="text-gray-300">cat expertise.txt</span></p>
                  <p className="text-green-300 ml-4">MERN Stack | React Specialist | 2+ Years Exp</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SKILLS SECTION
          ============================================ */}
      <section id="skills" className="py-24 px-4 relative z-10 bg-black/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-green-400 mb-2">
            <span className="text-gray-500">$</span> ls -la /skills
          </h2>
          <div className="h-0.5 bg-green-500/30 mb-12"></div>

          <div className="grid md:grid-cols-3 gap-6">
            {skills.map((category, i) => (
              <div key={i} className="border border-green-500/20 bg-black/80 rounded-lg p-5 border-glow">
                {/* Category header */}
                <div className="flex items-center gap-2 mb-4 text-green-400 border-b border-green-500/20 pb-2">
                  {category.icon}
                  <span className="font-bold">[{category.category}]</span>
                </div>
                {/* Skills list with progress bars */}
                <div className="space-y-3">
                  {category.items.map((skill, j) => (
                    <div key={j}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-gray-300 flex items-center gap-2">
                          {skill.icon} {skill.name}
                        </span>
                        <span className="text-xs text-green-400">{skill.level}%</span>
                      </div>
                      {/* Skill bar */}
                      <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-400 rounded-full skill-bar-fill"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          EXPERIENCE SECTION - Timeline style
          ============================================ */}
      <section id="experience" className="py-24 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-green-400 mb-2">
            <span className="text-gray-500">$</span> cat /var/log/career.log
          </h2>
          <div className="h-0.5 bg-green-500/30 mb-12"></div>

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-8 border-l-2 border-green-500/30">
                {/* Timeline dot */}
                <div className="absolute left-[-7px] top-0 w-3 h-3 bg-green-400 rounded-full pulse-glow"></div>
                
                <div className="border border-green-500/20 bg-black/80 rounded-lg p-5 border-glow">
                  <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded">
                    {exp.period} • {exp.duration}
                  </span>
                  <h3 className="text-xl font-bold text-green-400 mt-2">
                    {'>'} {exp.title}
                  </h3>
                  <p className="text-gray-400 text-sm mt-1">@ {exp.company}</p>
                  <p className="text-gray-500 text-sm mt-2">{exp.description}</p>
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {exp.skills.map((skill, k) => (
                      <span key={k} className="text-xs border border-green-500/30 text-green-400 px-2 py-1 rounded">
                        #{skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          PROJECTS SECTION
          ============================================ */}
      <section id="projects" className="py-24 px-4 relative z-10 bg-black/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-green-400 mb-2">
            <span className="text-gray-500">$</span> ls /home/kazi/projects/
          </h2>
          <div className="h-0.5 bg-green-500/30 mb-12"></div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <div key={i} className="border border-green-500/20 bg-black/80 rounded-lg overflow-hidden border-glow group">
                {/* Fake terminal header for project card */}
                <div className="flex items-center gap-2 px-4 py-2 bg-black border-b border-green-500/20">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-xs text-gray-500 ml-2">{project.name}.js</span>
                </div>
                
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-green-400">{'//'} {project.name}</h3>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <FaStar className="text-sm" />
                      <span className="text-sm">{project.stars}</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, j) => (
                      <span key={j} className="text-xs border border-green-500/30 text-green-400 px-2 py-1 rounded">
                        &lt;{tech}/&gt;
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm transition-all"
                  >
                    {'>'} view_source_code <FaExternalLinkAlt className="text-xs" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="https://github.com/kazi8237"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-green-400 text-green-400 px-6 py-3 rounded hover:bg-green-400/10 transition-all"
            >
              <FaGithub /> {'>'} clone_all_repositories
            </a>
          </div>
        </div>
      </section>

      {/* ============================================
          CONTACT SECTION
          ============================================ */}
      <section id="contact" className="py-24 px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-green-400 mb-2">
            <span className="text-gray-500">$</span> ssh contact@kazi
          </h2>
          <div className="h-0.5 bg-green-500/30 mb-12"></div>

          <p className="text-gray-500 mb-10 text-sm">
            {'>'} Establishing secure connection...
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {[
              { 
                icon: <FaPhone />, 
                label: 'Phone', 
                value: contactInfo.phone,
                href: `tel:${contactInfo.phone}`,
                color: 'text-green-400'
              },
              { 
                icon: <FaEnvelope />, 
                label: 'Email', 
                value: contactInfo.email,
                href: `mailto:${contactInfo.email}`,
                color: 'text-red-400'
              },
              { 
                icon: <FaGithub />, 
                label: 'GitHub', 
                value: '@kazi8237',
                href: contactInfo.github,
                color: 'text-white'
              },
              { 
                icon: <FaLinkedin />, 
                label: 'LinkedIn', 
                value: 'Waliyoddin Kazi',
                href: contactInfo.linkedin,
                color: 'text-blue-400'
              },
            ].map((contact, i) => (
              <a
                key={i}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-green-500/20 bg-black/80 rounded-lg p-5 border-glow flex flex-col items-center gap-2 hover:scale-105 transition-transform"
              >
                <span className={`text-2xl ${contact.color}`}>{contact.icon}</span>
                <span className="text-xs text-gray-500">{contact.label}</span>
                <span className="text-sm text-green-300 break-all">{contact.value}</span>
              </a>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t border-green-500/20 pt-8 mt-8">
            <p className="text-xs text-gray-600">
              © {new Date().getFullYear()} Waliyoddin Kazi | Built with React & Tailwind CSS
            </p>
            <p className="text-xs text-gray-700 mt-1">
              {'>'} Connection terminated successfully.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
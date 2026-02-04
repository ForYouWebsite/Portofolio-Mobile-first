"use client";

import React, { useState, useEffect } from "react";
import {
  Home,
  Briefcase,
  User,
  Mail,
  ExternalLink,
  Github,
  Linkedin,
  Code2,
  Palette,
  Smartphone,
  Sparkles,
} from "lucide-react";

// --- DATA DUMMY ---
const PROJECTS = [
  {
    id: 1,
    title: "Lumina Finance",
    category: "Mobile App",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000",
    color: "from-indigo-500 to-purple-500",
  },
  {
    id: 2,
    title: "E-Commerce Dash",
    category: "Web Dashboard",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
    color: "from-blue-400 to-emerald-400",
  },
  {
    id: 3,
    title: "Travel.id",
    category: "Landing Page",
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1000",
    color: "from-orange-400 to-pink-500",
  },
];

const SKILLS = [
  { name: "Next.js", icon: Code2 },
  { name: "UI Design", icon: Palette },
  { name: "Mobile", icon: Smartphone },
  { name: "UX Research", icon: User },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // --- KOMPONEN HALAMAN ---

  // 1. HOME SECTION
  const HomeSection = () => (
    <div className="space-y-6 animate-fade-in pb-24">
      {/* Profile Header */}
      <div className="flex items-center space-x-4 mb-8 pt-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-pink-500 to-indigo-500">
            <img
              src="https://i.pravatar.cc/150?img=12"
              alt="Profile"
              className="w-full h-full rounded-full border-2 border-white object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>
        </div>
        <div>
          <h2 className="text-gray-500 text-sm font-medium">Hello, I'm</h2>
          <h1 className="text-2xl font-bold text-slate-800">Rian Adhitya</h1>
        </div>
      </div>

      {/* Hero Card */}
      <div className="glass-card bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 text-white p-6 rounded-3xl relative overflow-hidden shadow-xl shadow-indigo-200">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-10 -mb-10 blur-xl"></div>

        <div className="relative z-10">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium mb-4">
            <Sparkles size={12} className="text-yellow-300" />
            <span>Open for Hire</span>
          </div>
          <h2 className="text-2xl font-bold leading-tight mb-2">
            Creating Digital <br /> Experiences.
          </h2>
          <p className="text-indigo-100 text-sm mb-6 max-w-[80%]">
            Frontend Developer & UI Designer based in Indonesia.
          </p>
          <button className="bg-white text-indigo-600 px-6 py-2.5 rounded-full text-sm font-bold shadow-lg active:scale-95 transition-transform">
            Download CV
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-panel p-5 rounded-3xl flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-transform duration-300">
          <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            3+
          </span>
          <span className="text-xs text-gray-500 font-medium mt-1">
            Years Exp.
          </span>
        </div>
        <div className="glass-panel p-5 rounded-3xl flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-transform duration-300">
          <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-orange-600">
            24+
          </span>
          <span className="text-xs text-gray-500 font-medium mt-1">
            Projects
          </span>
        </div>
      </div>

      {/* Recent Skills */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-800 text-lg">My Expertise</h3>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {SKILLS.map((skill, idx) => (
            <div key={idx} className="flex flex-col items-center space-y-2">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-indigo-500">
                <skill.icon size={24} />
              </div>
              <span className="text-[10px] font-medium text-gray-500">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // 2. PROJECTS SECTION
  const ProjectsSection = () => (
    <div className="space-y-6 animate-fade-in pb-24 pt-4">
      <h2 className="text-2xl font-bold text-slate-800">Featured Works</h2>

      <div className="space-y-6">
        {PROJECTS.map((project) => (
          <div
            key={project.id}
            className="glass-panel p-3 rounded-3xl hover:shadow-lg transition-all duration-300 group"
          >
            <div
              className={`h-40 w-full rounded-2xl bg-gradient-to-br ${project.color} relative overflow-hidden mb-4`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-500 mix-blend-overlay"
              />
              <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md p-2 rounded-full text-white">
                <ExternalLink size={16} />
              </div>
            </div>
            <div className="px-2 pb-2">
              <span className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">
                {project.category}
              </span>
              <h3 className="text-lg font-bold text-slate-800 mt-1">
                {project.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // 3. ABOUT SECTION
  const AboutSection = () => (
    <div className="space-y-6 animate-fade-in pb-24 pt-4">
      <h2 className="text-2xl font-bold text-slate-800">About Me</h2>

      <div className="glass-panel p-6 rounded-3xl text-sm leading-relaxed text-slate-600">
        <p className="mb-4">
          Saya adalah pengembang web yang berfokus pada menciptakan pengalaman
          digital yang intuitif dan menarik secara visual.
        </p>
        <p>
          Spesialisasi saya meliputi React, Next.js, dan Tailwind CSS. Saya
          percaya bahwa desain yang baik bukan hanya tentang bagaimana sesuatu
          terlihat, tetapi bagaimana ia bekerja.
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="font-bold text-slate-800">Connect</h3>
        <a
          href="#"
          className="flex items-center justify-between glass-panel p-4 rounded-2xl group active:scale-95 transition-transform"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-slate-900 text-white rounded-lg">
              <Github size={20} />
            </div>
            <span className="font-medium text-slate-700">Github Profile</span>
          </div>
          <ExternalLink
            size={16}
            className="text-gray-400 group-hover:text-slate-900"
          />
        </a>
        <a
          href="#"
          className="flex items-center justify-between glass-panel p-4 rounded-2xl group active:scale-95 transition-transform"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-600 text-white rounded-lg">
              <Linkedin size={20} />
            </div>
            <span className="font-medium text-slate-700">LinkedIn</span>
          </div>
          <ExternalLink
            size={16}
            className="text-gray-400 group-hover:text-blue-600"
          />
        </a>
      </div>
    </div>
  );

  // 4. CONTACT SECTION
  const ContactSection = () => (
    <div className="space-y-6 animate-fade-in pb-24 pt-4">
      <h2 className="text-2xl font-bold text-slate-800">Let's Talk</h2>

      <div className="glass-panel p-6 rounded-3xl">
        <form className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase ml-1">
              Name
            </label>
            <input
              type="text"
              className="w-full mt-1 p-4 rounded-xl bg-white/50 border border-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 placeholder-slate-400"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase ml-1">
              Email
            </label>
            <input
              type="email"
              className="w-full mt-1 p-4 rounded-xl bg-white/50 border border-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 placeholder-slate-400"
              placeholder="hello@example.com"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase ml-1">
              Message
            </label>
            <textarea
              className="w-full mt-1 p-4 rounded-xl bg-white/50 border border-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 placeholder-slate-400 min-h-[120px]"
              placeholder="Tell me about your project..."
            ></textarea>
          </div>
          <button className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-slate-800 active:scale-95 transition-all">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div
      className={`min-h-screen relative overflow-hidden font-sans text-slate-800 transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}
    >
      {/* --- GLOBAL STYLES (Tailwind Extension) --- */}
      <style>{`
        body { background-color: #f8fafc; }
        .glass-panel {
            background: rgba(255, 255, 255, 0.65);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.4);
        }
        .nav-glass {
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border-top: 1px solid rgba(255, 255, 255, 0.5);
            box-shadow: 0 -10px 40px -10px rgba(0,0,0,0.05);
        }
        @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
            animation: blob 7s infinite;
        }
        .animation-delay-2000 {
            animation-delay: 2s;
        }
        .animation-delay-4000 {
            animation-delay: 4s;
        }
        .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* --- BACKGROUND BLOBS --- */}
      <div className="fixed inset-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob"></div>
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob animation-delay-4000"></div>
      </div>

      {/* --- MAIN CONTAINER --- */}
      <main className="max-w-md mx-auto min-h-screen relative p-6">
        {/* Dynamic Content Rendering */}
        {activeTab === "home" && <HomeSection />}
        {activeTab === "projects" && <ProjectsSection />}
        {activeTab === "about" && <AboutSection />}
        {activeTab === "contact" && <ContactSection />}
      </main>

      {/* --- BOTTOM NAVIGATION --- */}
      <nav className="fixed bottom-0 left-0 w-full z-50">
        <div className="max-w-md mx-auto relative">
          <div className="nav-glass px-6 py-4 flex justify-between items-center pb-8 sm:pb-4 sm:rounded-t-3xl">
            {/* Nav Items */}
            <button
              onClick={() => setActiveTab("home")}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === "home" ? "text-indigo-600 -translate-y-1" : "text-gray-400"}`}
            >
              <div
                className={`p-2 rounded-2xl transition-all ${activeTab === "home" ? "bg-indigo-50 shadow-indigo-100 shadow-md" : "bg-transparent"}`}
              >
                <Home size={24} strokeWidth={activeTab === "home" ? 2.5 : 2} />
              </div>
            </button>

            <button
              onClick={() => setActiveTab("projects")}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === "projects" ? "text-indigo-600 -translate-y-1" : "text-gray-400"}`}
            >
              <div
                className={`p-2 rounded-2xl transition-all ${activeTab === "projects" ? "bg-indigo-50 shadow-indigo-100 shadow-md" : "bg-transparent"}`}
              >
                <Briefcase
                  size={24}
                  strokeWidth={activeTab === "projects" ? 2.5 : 2}
                />
              </div>
            </button>

            <button
              onClick={() => setActiveTab("about")}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === "about" ? "text-indigo-600 -translate-y-1" : "text-gray-400"}`}
            >
              <div
                className={`p-2 rounded-2xl transition-all ${activeTab === "about" ? "bg-indigo-50 shadow-indigo-100 shadow-md" : "bg-transparent"}`}
              >
                <User size={24} strokeWidth={activeTab === "about" ? 2.5 : 2} />
              </div>
            </button>

            <button
              onClick={() => setActiveTab("contact")}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === "contact" ? "text-indigo-600 -translate-y-1" : "text-gray-400"}`}
            >
              <div
                className={`p-2 rounded-2xl transition-all ${activeTab === "contact" ? "bg-indigo-50 shadow-indigo-100 shadow-md" : "bg-transparent"}`}
              >
                <Mail
                  size={24}
                  strokeWidth={activeTab === "contact" ? 2.5 : 2}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}

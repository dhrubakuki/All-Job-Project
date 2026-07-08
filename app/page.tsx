"use client";

import React, { useState, useEffect } from 'react';
import { 
  Search, Bell, Menu, X, ChevronRight, Briefcase, FileText, 
  GraduationCap, Award, BookOpen, Clock, MapPin, Building, 
  Calendar, Share2, Bookmark, CheckCircle2, Youtube, Send, 
  ArrowRight, User, TrendingUp, AlertCircle, Facebook, Twitter, Instagram
} from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';

// --- Mock Data ---
const TickerNews = [
  "ADRE 2.0 Grade III Result Declared - Check Now!",
  "Assam Police Constable Recruitment 2026 - Apply Online",
  "TET Assam 2026 Notification Released",
  "Oil India Limited Hiring 500+ Engineers",
];

const LatestJobs = [
  { id: 1, title: "Assam Police Constable Recruitment 2026", org: "Assam Police", vacancies: 5500, lastDate: "25 Jul 2026", tags: ["10th Pass", "12th Pass"] },
  { id: 2, title: "Oil India Limited Grade C & E Posts", org: "Oil India Ltd", vacancies: 120, lastDate: "10 Aug 2026", tags: ["B.Tech", "Diploma"] },
  { id: 3, title: "Assam Secretariat Junior Assistant", org: "Govt of Assam", vacancies: 340, lastDate: "15 Aug 2026", tags: ["Graduate", "Computer"] },
  { id: 4, title: "SBI Probationary Officer (PO) 2026", org: "State Bank of India", vacancies: 2000, lastDate: "05 Aug 2026", tags: ["Graduate"] },
  { id: 5, title: "Railway RRB NTPC Recruitment", org: "Indian Railways", vacancies: 10500, lastDate: "30 Aug 2026", tags: ["12th Pass", "Graduate"] },
];

const AdmitCards = [
  { id: 1, title: "ADRE Grade IV Skill Test Admit Card", date: "08 Jul 2026" },
  { id: 2, title: "UPSC Civil Services Prelims Admit Card", date: "05 Jul 2026" },
  { id: 3, title: "Assam TET 2026 Hall Ticket Download", date: "02 Jul 2026" },
];

const Results = [
  { id: 1, title: "AHSEC HS Final Year Result 2026", date: "01 Jul 2026" },
  { id: 2, title: "SSC CGL Tier 1 Results Declared", date: "28 Jun 2026" },
  { id: 3, title: "Gauhati University UG 4th Sem Result", date: "25 Jun 2026" },
];

const Categories = [
  { name: "Assam Govt Jobs", icon: Building, color: "text-blue-600", bg: "bg-blue-100" },
  { name: "Central Govt Jobs", icon: Award, color: "text-orange-600", bg: "bg-orange-100" },
  { name: "Admit Cards", icon: FileText, color: "text-indigo-600", bg: "bg-indigo-100" },
  { name: "Results", icon: CheckCircle2, color: "text-green-600", bg: "bg-green-100" },
  { name: "Admissions", icon: GraduationCap, color: "text-purple-600", bg: "bg-purple-100" },
  { name: "Syllabus", icon: BookOpen, color: "text-teal-600", bg: "bg-teal-100" },
];

// --- Components ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar - Ticker */}
      <div className="bg-blue-900 text-white text-[11px] px-4 sm:px-6 py-2 flex items-center justify-between z-50 relative">
        <div className="flex items-center space-x-2 overflow-hidden whitespace-nowrap">
          <span className="bg-orange-500 text-white px-2 py-0.5 rounded-sm font-bold uppercase shrink-0 flex items-center animate-pulse">
            Breaking
          </span>
          <div className="animate-marquee inline-block">
            {TickerNews.map((news, i) => (
              <span key={i} className="mx-4 opacity-90 cursor-pointer hover:text-white transition-colors italic">
                {news} {i < TickerNews.length - 1 && <span className="mx-4">•</span>}
              </span>
            ))}
          </div>
        </div>
        <div className="hidden sm:flex items-center space-x-4 shrink-0 font-medium opacity-90">
          <Link href="#" className="hover:text-blue-200 transition-colors">Facebook</Link>
          <Link href="#" className="hover:text-sky-200 transition-colors">Twitter</Link>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm py-3' : 'bg-white border-b border-slate-200 py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center text-white transition-colors duration-300">
              <span className="font-black text-xl">AJ</span>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-blue-900 leading-none">
                AllJob<span className="text-orange-500">Assam.com</span>
              </h1>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5">Assam's No.1 Job Portal</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-4 lg:space-x-6 text-[13px] font-bold text-slate-600">
            {['HOME', 'ASSAM JOBS', 'CENTRAL JOBS', 'ADMIT CARD', 'RESULTS', 'SYLLABUS'].map((item) => (
              <Link 
                key={item} 
                href="#"
                className="hover:text-blue-700 transition-all"
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <div className="relative">
              <input type="text" placeholder="Search Jobs, Results..." className="bg-slate-100 border-none rounded-full px-4 py-2 text-xs w-48 focus:ring-2 focus:ring-blue-500 transition-all outline-none" />
            </div>
            <button className="bg-blue-700 hover:bg-blue-800 text-white p-2 rounded-full transition-colors shadow-sm">
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-md"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 pt-32 pb-6 px-4 bg-white md:hidden overflow-y-auto"
          >
            <div className="flex flex-col space-y-2">
              {['Home', 'Assam Jobs', 'Central Jobs', 'Admit Card', 'Results', 'Syllabus'].map((item) => (
                <Link 
                  key={item} 
                  href="#"
                  className="px-4 py-3 text-lg font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors border-b border-slate-100"
                >
                  {item}
                </Link>
              ))}
              <div className="pt-6">
                <button className="w-full bg-blue-600 text-white px-5 py-3 rounded-xl font-medium flex justify-center items-center gap-2">
                  <User className="w-5 h-5" />
                  Sign In / Register
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const JobCard = ({ job }: { job: any }) => (
  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden group flex flex-col h-full">
    <div className="absolute top-0 left-0 w-1 bg-blue-700 h-full"></div>
    <div className="flex justify-between items-start mb-2">
      <span className="text-[10px] bg-blue-100 text-blue-800 font-black px-2 py-0.5 rounded uppercase">
        {job.org}
      </span>
      <span className="text-[10px] text-slate-400 font-bold">2 HOURS AGO</span>
    </div>
    
    <h3 className="font-bold text-sm text-slate-900 group-hover:text-blue-700 transition-colors leading-tight mb-2">
      <Link href="#">{job.title}</Link>
    </h3>

    <div className="flex flex-wrap gap-4 text-[11px] text-slate-500 mt-auto">
      <span className="flex items-center gap-1">• {job.vacancies} Posts</span>
      <span className="flex items-center gap-1">• Last Date: {job.lastDate}</span>
    </div>
  </div>
);

const CompactListCard = ({ item, type }: { item: any, type: 'admit' | 'result' }) => (
  <Link href="#" className="p-3 border-b border-slate-50 hover:bg-slate-50 cursor-pointer flex justify-between items-center group transition-colors">
    <p className="text-[12px] font-bold leading-tight text-slate-900 group-hover:text-blue-700 line-clamp-1">{item.title}</p>
    <span className={`text-[10px] font-bold whitespace-nowrap ml-2 ${type === 'admit' ? 'text-indigo-600' : 'text-green-600'}`}>
      {type === 'admit' ? 'OUT NOW' : 'DECLARED'}
    </span>
  </Link>
);

const SocialJoin = () => (
  <div className="flex flex-col gap-3 mb-8">
    <a href="#" className="bg-[#25D366] text-white p-4 rounded-2xl flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity">
      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl font-bold">
        W
      </div>
      <div>
        <p className="text-[11px] font-bold opacity-80 uppercase leading-none">Join Our</p>
        <p className="text-lg font-black leading-tight">WhatsApp Channel</p>
      </div>
    </a>
    <a href="#" className="bg-[#0088cc] text-white p-4 rounded-2xl flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity">
      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl font-bold">
        T
      </div>
      <div>
        <p className="text-[11px] font-bold opacity-80 uppercase leading-none">Join Our</p>
        <p className="text-lg font-black leading-tight">Telegram Group</p>
      </div>
    </a>
  </div>
);

// --- Main Page ---
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Hero / Top Categories */}
        <section className="bg-white border-b border-slate-100 px-4 sm:px-6 lg:px-8 py-4 overflow-x-auto no-scrollbar">
          <div className="max-w-7xl mx-auto flex gap-2 w-max sm:w-auto">
            {Categories.map((cat, idx) => (
              <span key={idx} className={`${cat.bg} ${cat.color} border border-slate-100 px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap cursor-pointer hover:shadow-sm transition-shadow`}>
                {cat.name}
              </span>
            ))}
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-20">
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Column (Main Content) */}
            <div className="w-full lg:w-2/3 space-y-10">
              


              {/* Latest Jobs Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-black text-slate-800 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
                    LATEST NOTIFICATIONS
                  </h2>
                  <Link href="#" className="text-blue-700 text-xs font-bold hover:underline">
                    VIEW ALL →
                  </Link>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {LatestJobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                  {/* View More Card */}
                  <Link href="#" className="bg-slate-50 border border-slate-200 border-dashed rounded-2xl p-4 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors h-full min-h-[140px] group">
                    <span className="font-bold text-sm text-slate-700 group-hover:text-blue-700">BROWSE ALL JOBS →</span>
                  </Link>
                </div>
              </div>

              {/* 2 Column Layout for Admit Cards & Results */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Admit Cards */}
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                  <div className="bg-slate-900 text-white px-4 py-2 text-xs font-black tracking-wider">
                    ADMIT CARDS
                  </div>
                  <div className="p-1">
                    {AdmitCards.map((item) => (
                      <CompactListCard key={item.id} item={item} type="admit" />
                    ))}
                  </div>
                </div>

                {/* Results */}
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                  <div className="bg-blue-800 text-white px-4 py-2 text-xs font-black tracking-wider">
                    LATEST RESULTS
                  </div>
                  <div className="p-1">
                    {Results.map((item) => (
                      <CompactListCard key={item.id} item={item} type="result" />
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column (Sidebar) */}
            <aside className="w-full lg:w-1/3 space-y-8">
              
              <SocialJoin />

              {/* Job Filter Widget */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <h3 className="text-sm font-black text-slate-800 mb-4 border-b border-slate-100 pb-2">
                  QUICK FILTER
                </h3>
                <div className="space-y-3">
                  <select className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-2.5 px-3 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm">
                    <option>Select Qualification</option>
                    <option>10th Pass</option>
                    <option>12th Pass</option>
                    <option>Graduate</option>
                    <option>Post Graduate</option>
                    <option>B.Tech / Diploma</option>
                  </select>
                  <select className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-2.5 px-3 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm">
                    <option>Select Department</option>
                    <option>Police / Defence</option>
                    <option>Education / Teaching</option>
                    <option>Banking</option>
                    <option>Railway</option>
                  </select>
                  <button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-lg font-medium text-sm transition-colors">
                    Apply Filter
                  </button>
                </div>
              </div>

              {/* Trending Now */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <h3 className="text-sm font-black text-slate-800 mb-4 border-b border-slate-100 pb-2">
                  POPULAR CATEGORIES
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['ADRE 2.0', 'Assam Police', 'DHS Assam', 'SBI PO', 'SSC CGL', 'TET Assam', 'Railway NTPC'].map((tag) => (
                    <Link key={tag} href="#" className="text-[11px] font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-md hover:bg-slate-200 transition-colors">
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
                <h3 className="text-sm font-black text-orange-900">Job Alerts in Inbox</h3>
                <p className="text-[11px] text-orange-700 mt-1 mb-3">Never miss a government job update again.</p>
                <form className="flex flex-col gap-2">
                  <input type="email" placeholder="Your Email Address" className="w-full px-3 py-2 text-xs border border-orange-200 rounded-lg outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 bg-white" />
                  <button type="button" className="w-full bg-orange-600 text-white py-2 rounded-lg text-xs font-bold hover:bg-orange-700 transition-colors">SUBSCRIBE NOW</button>
                </form>
              </div>

            </aside>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 mt-12 pb-24 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            
            {/* Brand */}
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4 group">
                <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center text-white transition-colors duration-300">
                  <span className="font-black text-xl">AJ</span>
                </div>
                <span className="text-2xl font-black text-white tracking-tight">
                  AllJob<span className="text-orange-500">Assam.com</span>
                </span>
              </Link>
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                Assam's leading education and employment news portal. We provide the latest updates on Government Jobs, Private Jobs, Admit Cards, and Results.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="#" className="hover:text-white hover:underline underline-offset-4 transition-colors">Home</Link></li>
                <li><Link href="#" className="hover:text-white hover:underline underline-offset-4 transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-white hover:underline underline-offset-4 transition-colors">Contact Us</Link></li>
                <li><Link href="#" className="hover:text-white hover:underline underline-offset-4 transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white hover:underline underline-offset-4 transition-colors">Disclaimer</Link></li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Categories</h4>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="#" className="hover:text-white hover:underline underline-offset-4 transition-colors">Assam Govt Jobs</Link></li>
                <li><Link href="#" className="hover:text-white hover:underline underline-offset-4 transition-colors">Central Govt Jobs</Link></li>
                <li><Link href="#" className="hover:text-white hover:underline underline-offset-4 transition-colors">Admit Cards 2026</Link></li>
                <li><Link href="#" className="hover:text-white hover:underline underline-offset-4 transition-colors">Exam Results</Link></li>
                <li><Link href="#" className="hover:text-white hover:underline underline-offset-4 transition-colors">Syllabus & Pattern</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Get in Touch</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-slate-500 shrink-0" />
                  <span>Guwahati, Assam, India - 781001</span>
                </li>
                <li className="flex items-center gap-3">
                  <Send className="w-5 h-5 text-slate-500 shrink-0" />
                  <a href="mailto:info@alljobassam.com" className="hover:text-white transition-colors">info@alljobassam.com</a>
                </li>
              </ul>
            </div>

          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} AllJobAssam.com. All rights reserved.</p>
            <p>Designed for aspirants.</p>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-3 px-10 flex justify-between items-center z-40 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
        <Link href="#" className="flex flex-col items-center gap-1 text-blue-700">
          <Briefcase className="w-5 h-5" />
          <span className="text-[9px] font-bold">Jobs</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 text-slate-400 hover:text-blue-700 transition-colors">
          <FileText className="w-5 h-5" />
          <span className="text-[9px] font-bold">Admit</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 text-slate-400 hover:text-blue-700 transition-colors">
          <GraduationCap className="w-5 h-5" />
          <span className="text-[9px] font-bold">Admissions</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 text-slate-400 hover:text-blue-700 transition-colors">
          <CheckCircle2 className="w-5 h-5" />
          <span className="text-[9px] font-bold">Results</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 text-slate-400 hover:text-blue-700 transition-colors">
          <User className="w-5 h-5" />
          <span className="text-[9px] font-bold">Profile</span>
        </Link>
      </div>

      {/* Marquee Animation Keyframes injected in CSS globally or locally via style */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        /* Safe area padding for mobile bottom nav on iOS */
        .pb-safe {
          padding-bottom: env(safe-area-inset-bottom, 1rem);
        }
      `}} />
    </div>
  );
}

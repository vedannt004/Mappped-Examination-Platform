import Link from "next/link";
import { Brain, ShieldCheck, GraduationCap, Code2, ArrowRight, ClipboardCheck, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#fbfcfd] text-gray-900 pointer-events-auto">
      {/* Navigation */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
          <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg shadow-blue-200">
            <Brain size={24} />
          </div>
          <span className="text-gray-900">Examination</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="ghost" className="font-semibold text-gray-600 hover:text-blue-600">Login</Button>
          </Link>
          <Link href="/register">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-20 text-center">
        {/* Hero Section */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-8">
          <ShieldCheck size={14} /> AI-Proctored Examination Platform
        </div>
        
        <h1 className="text-6xl md:text-7xl font-black mb-8 tracking-tight text-gray-900 leading-[1.1]">
          Modern Online <br/> 
          <span className="text-blue-600">Examination System.</span>
        </h1>
        
        <p className="text-gray-500 text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
          A comprehensive platform for creating classrooms, managing students, and conducting secure AI-proctored exams for MCQ, Subjective, and Coding challenges.
        </p>

        <div className="flex justify-center gap-6 mb-32">
          <Link href="/register">
            <Button className="h-14 px-10 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
              Get Started Now <ArrowRight size={20} />
            </Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" className="h-14 px-10 bg-white border-2 border-gray-100 hover:border-blue-600 hover:text-blue-600 text-gray-600 rounded-2xl font-bold text-lg transition-all">
              Classroom Access
            </Button>
          </Link>
        </div>

        {/* Feature Grid - Restored Original Focus */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          <div className="p-8 bg-white rounded-[2.5rem] border border-gray-50 text-left hover:border-blue-600/20 hover:shadow-2xl hover:shadow-blue-600/5 transition-all duration-500 group">
             <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                <LayoutDashboard size={24} />
             </div>
             <h3 className="text-xl font-bold mb-3 text-gray-900">Classroom Hub</h3>
             <p className="text-sm text-gray-500 leading-relaxed font-medium">Create classes, generate unique join codes, and organize your students effortlessly.</p>
          </div>

          <div className="p-8 bg-white rounded-[2.5rem] border border-gray-50 text-left hover:border-indigo-600/20 hover:shadow-2xl hover:shadow-indigo-600/5 transition-all duration-500 group">
             <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform">
                <ClipboardCheck size={24} />
             </div>
             <h3 className="text-xl font-bold mb-3 text-gray-900">Versatile Types</h3>
             <p className="text-sm text-gray-500 leading-relaxed font-medium">Supports MCQ, Subjective, and real-time DSA coding tests with integrated editors.</p>
          </div>

          <div className="p-8 bg-white rounded-[2.5rem] border border-gray-50 text-left hover:border-red-600/20 hover:shadow-2xl hover:shadow-red-600/5 transition-all duration-500 group">
             <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck size={24} />
             </div>
             <h3 className="text-xl font-bold mb-3 text-gray-900">AI Proctoring</h3>
             <p className="text-sm text-gray-500 leading-relaxed font-medium">Advanced monitoring for camera, microphone, and tab switching to ensure integrity.</p>
          </div>

          <div className="p-8 bg-white rounded-[2.5rem] border border-gray-50 text-left hover:border-green-600/20 hover:shadow-2xl hover:shadow-green-600/5 transition-all duration-500 group">
             <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:scale-110 transition-transform">
                <Code2 size={24} />
             </div>
             <h3 className="text-xl font-bold mb-3 text-gray-900">Performance</h3>
             <p className="text-sm text-gray-500 leading-relaxed font-medium">Real-time charts and behavioral logs for both teachers and students alike.</p>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-50 py-12 text-center text-gray-400 font-medium text-xs tracking-wide">
        © 2026 Examination Platform. Built with Next.js & Shadcn/UI.
      </footer>
    </div>
  );
}

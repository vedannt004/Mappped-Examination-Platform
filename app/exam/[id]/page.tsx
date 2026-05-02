"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Camera, Mic, AlertTriangle, Clock, Send, Maximize, ChevronLeft, ChevronRight, CheckCircle2, ShieldAlert } from "lucide-react";
import Editor from "@monaco-editor/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

export default function ExamInterface() {
  const { id: examId } = useParams();
  const { data: session } = useSession();
  const router = useRouter();
  const [exam, setExam] = useState<any>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [tabSwitches, setTabSwitches] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    fetchExam();
    setupProctoring();
    return () => {
      mediaStream?.getTracks().forEach(track => track.stop());
    };
  }, [examId]);

  const fetchExam = async () => {
    const res = await fetch(`/api/exams`);
    const exams = await res.json();
    const ex = exams.find((e: any) => e._id === examId);
    if (ex) {
      setExam(ex);
      setTimeLeft(ex.duration * 60);
      setAnswers(ex.questions.map((_: any, i: number) => ({ questionIndex: i, answerText: "" })));
    }
  };

  const setupProctoring = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setMediaStream(stream);
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (err) {
      console.warn("Camera and Mic access are required for this proctored exam.");
    }

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        setTabSwitches(prev => prev + 1);
      }
    });
  };

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && exam) {
      submitExam();
    }
  }, [timeLeft, exam]);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullScreen(true);
    } else {
      document.exitFullscreen();
      setIsFullScreen(false);
    }
  };

  const submitExam = async () => {
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        examId,
        answers,
        proctoringLogs: { tabSwitches }
      }),
    });
    if (res.ok) {
      router.push("/dashboard/student");
    }
  };

  if (!exam) return <div className="min-h-screen bg-white flex items-center justify-center font-black text-blue-600 animate-pulse">Initializing Secured Session...</div>;

  const currentQuestion = exam.questions[currentQ];
  const progress = (answers.filter(a => a.answerText !== "").length / exam.questions.length) * 100;

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col overflow-hidden text-gray-900 border-t-4 border-blue-600">
      {/* Exam Header */}
      <header className="bg-white border-b border-gray-100 h-20 flex justify-between items-center px-10 shadow-sm z-50">
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-2">
              <ShieldAlert className="text-blue-600" size={24} />
              <h1 className="text-lg font-black tracking-tight text-gray-900">{exam.title}</h1>
           </div>
           <Badge variant="secondary" className="bg-blue-50 text-blue-600 font-bold border-none px-3 uppercase tracking-wider text-[10px]">
              Secured Session
           </Badge>
        </div>

        <div className="flex items-center gap-10">
          <div className="flex flex-col items-end">
             <div className="flex items-center gap-2 font-mono text-2xl font-black text-gray-900">
               <Clock className={timeLeft < 300 ? 'text-red-500 animate-pulse' : 'text-blue-600'} size={20} />
               {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
             </div>
             <span className="text-[10px] font-black text-gray-400 tracking-widest uppercase">Remaining Time</span>
          </div>
          
          <button onClick={toggleFullScreen} className="p-3 bg-gray-50 hover:bg-gray-100 rounded-2xl transition-colors">
            <Maximize size={20} className="text-gray-500" />
          </button>
          
          <Button 
            onClick={submitExam}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-sm h-12 px-8 shadow-xl shadow-blue-100"
          >
            <Send size={18} className="mr-2" /> Finish Assessment
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Side: Navigation */}
        <aside className="w-80 bg-white border-r border-gray-100 flex flex-col p-8 overflow-y-auto">
           <div className="mb-10">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Exam Progress</p>
              <div className="flex justify-between items-end mb-2">
                 <h4 className="text-2xl font-black text-gray-900">{progress.toFixed(0)}%</h4>
                 <span className="text-xs font-bold text-gray-400">{answers.filter(a => a.answerText !== "").length}/{exam.questions.length} Solved</span>
              </div>
              <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                 <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
           </div>

           <div className="flex-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Question Map</p>
              <div className="grid grid-cols-5 gap-3">
                 {exam.questions.map((_: any, i: number) => (
                    <button
                      key={i}
                      onClick={() => setCurrentQ(i)}
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs transition-all duration-200 transform hover:scale-105 active:scale-95",
                        i === currentQ 
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-100 ring-4 ring-blue-50" 
                        : answers[i].answerText !== "" 
                        ? "bg-green-50 text-green-600 border border-green-100" 
                        : "bg-gray-50 text-gray-400 border border-gray-100 hover:bg-gray-100"
                      )}
                    >
                       {i + 1}
                    </button>
                 ))}
              </div>
           </div>

           <div className="mt-auto pt-8">
              <div className="bg-orange-50 rounded-2xl p-5 border border-orange-100">
                 <div className="flex items-center gap-2 mb-2 text-orange-600">
                    <AlertTriangle size={16} />
                    <span className="text-xs font-black uppercase tracking-widest">Important Message</span>
                 </div>
                 <p className="text-xs font-medium text-orange-400 leading-relaxed">
                   Do not leave this window or attempt to open other tabs. All activity is being logged in real-time.
                 </p>
              </div>
           </div>
        </aside>

        {/* Main: Question Interface */}
        <main className="flex-1 overflow-y-auto bg-[#fcfdfe] px-20 py-12">
            <Card className="max-w-4xl mx-auto border-none shadow-2xl shadow-gray-200/50 rounded-[2.5rem] overflow-hidden bg-white">
               <CardHeader className="p-10 border-b border-gray-50 bg-[#fafcff]">
                  <div className="flex items-center justify-between mb-4">
                     <Badge variant="outline" className="rounded-lg font-black border-blue-100 text-blue-600 text-[10px] uppercase tracking-widest py-1 px-3">
                        {exam.type} Question
                     </Badge>
                     <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest outline-none">Question {currentQ + 1} of {exam.questions.length}</span>
                  </div>
                  <CardTitle className="text-2xl font-black text-gray-900 leading-tight">
                    {currentQuestion.questionText}
                  </CardTitle>
               </CardHeader>
               
               <CardContent className="p-10 min-h-[400px]">
                  {exam.type === "mcq" && (
                    <div className="grid gap-4">
                      {currentQuestion.options.map((opt: string, i: number) => (
                         <button
                           key={i}
                           onClick={() => {
                             const newAns = [...answers];
                             newAns[currentQ].answerText = opt;
                             setAnswers(newAns);
                           }}
                           className={cn(
                             "group w-full flex items-center justify-between p-6 rounded-2xl border-2 text-left transition-all duration-300 transform active:scale-[0.98]",
                             answers[currentQ].answerText === opt 
                             ? "border-blue-600 bg-blue-50/50" 
                             : "border-gray-50 bg-gray-50/30 hover:border-blue-100 hover:bg-blue-50/20"
                           )}
                         >
                            <div className="flex items-center gap-6">
                               <div className={cn(
                                 "w-10 h-10 rounded-xl flex items-center justify-center font-black transition-colors",
                                 answers[currentQ].answerText === opt 
                                 ? "bg-blue-600 text-white" 
                                 : "bg-white border border-gray-100 text-gray-400 group-hover:bg-blue-50"
                               )}>
                                 {String.fromCharCode(65 + i)}
                               </div>
                               <span className={cn(
                                 "font-bold text-lg",
                                 answers[currentQ].answerText === opt ? "text-blue-700" : "text-gray-600"
                               )}>{opt}</span>
                            </div>
                            <div className={cn(
                              "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                              answers[currentQ].answerText === opt 
                              ? "bg-blue-600 border-blue-600 text-white" 
                              : "border-gray-200 text-transparent group-hover:border-blue-200"
                            )}>
                               <CheckCircle2 size={14} strokeWidth={3} />
                            </div>
                         </button>
                      ))}
                    </div>
                  )}

                  {exam.type === "subjective" && (
                    <textarea
                      className="w-full p-8 bg-gray-50/50 rounded-[2rem] border-2 border-gray-50 focus:border-blue-600/30 focus:bg-white focus:outline-none min-h-[300px] text-lg font-medium transition-all"
                      placeholder="Begin typing your detailed response here..."
                      value={answers[currentQ].answerText}
                      onChange={(e) => {
                        const newAns = [...answers];
                        newAns[currentQ].answerText = e.target.value;
                        setAnswers(newAns);
                      }}
                    />
                  )}

                  {exam.type === "dsa" && (
                     <div className="h-[500px] border-2 border-gray-50 rounded-[2.5rem] overflow-hidden shadow-inner bg-white p-4">
                        <Editor
                          height="100%"
                          defaultLanguage="javascript"
                          theme="vs-light"
                          value={answers[currentQ].answerText || "// Standard library is available\nfunction solve(input) {\n\t// Your implementation here\n\t\n\treturn input;\n}"}
                          onChange={(val) => {
                            const newAns = [...answers];
                            newAns[currentQ].answerText = val || "";
                            setAnswers(newAns);
                          }}
                          options={{ 
                             minimap: { enabled: false }, 
                             fontSize: 15,
                             fontFamily: "var(--font-mono)",
                             lineHeight: 1.6,
                             padding: { top: 20 },
                             cursorStyle: "line"
                          }}
                        />
                     </div>
                  )}
               </CardContent>
               
               <CardFooter className="p-10 bg-gray-50/50 border-t border-gray-50 flex justify-between items-center">
                  <Button 
                    variant="ghost" 
                    disabled={currentQ === 0}
                    onClick={() => setCurrentQ(q => q - 1)}
                    className="font-black text-gray-500 hover:text-blue-600 rounded-xl"
                  >
                    <ChevronLeft size={20} className="mr-2"/> PREVIOUS
                  </Button>
                  
                  <div className="flex gap-2">
                     {exam.questions.map((_: any, i: number) => (
                        <div key={i} className={cn(
                          "w-2 h-2 rounded-full transition-all duration-300",
                          i === currentQ ? "w-6 bg-blue-600" : "bg-gray-200"
                        )} />
                     ))}
                  </div>

                  <Button 
                    disabled={currentQ === exam.questions.length - 1}
                    onClick={() => setCurrentQ(q => q + 1)}
                    className="bg-gray-900 hover:bg-black text-white font-black rounded-xl px-8 h-12"
                  >
                    NEXT QUESTION <ChevronRight size={20} className="ml-2"/>
                  </Button>
               </CardFooter>
            </Card>
        </main>

        {/* Right Side: Proctored Surveillance */}
        <aside className="w-80 bg-white border-l border-gray-100 flex flex-col p-8 z-20">
           <div className="rounded-[2rem] overflow-hidden bg-gray-100 aspect-video border-2 border-white shadow-xl ring-1 ring-gray-100 relative group">
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover scale-x-[-1] opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-4 left-4 bg-red-600/90 text-white text-[8px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 shadow-lg backdrop-blur-md">
                 <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                 LIVESTREAM PROCTORING
              </div>
           </div>

           <div className="mt-10 space-y-8 flex-1">
              <div>
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 px-1">System Health</p>
                 <div className="space-y-3">
                    <ProctorItem icon={<Camera size={16}/>} label="Visual Stream" status="Live" color="green" />
                    <ProctorItem icon={<Mic size={16}/>} label="Auditory Feed" status="Live" color="green" />
                    <ProctorItem icon={<Maximize size={16}/>} label="Full Screen" status={isFullScreen ? "Active" : "Disabled"} color={isFullScreen ? "green" : "orange"} />
                 </div>
              </div>

              <div>
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 px-1">Behavior Analytics</p>
                 <div className={cn(
                   "p-6 rounded-2xl border-2 transition-all duration-500 flex flex-col items-center justify-center text-center",
                   tabSwitches > 0 ? "bg-red-50 border-red-100 text-red-600" : "bg-gray-50/50 border-gray-100 text-gray-400"
                 )}>
                    <AlertTriangle size={32} className={tabSwitches > 0 ? "animate-bounce mb-3" : "mb-3 opacity-20"} />
                    <h3 className="text-3xl font-black tracking-tight leading-none mb-1">{tabSwitches}</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest">Tab Violations</p>
                    {tabSwitches > 5 && <Badge className="mt-4 bg-red-600 text-white border-none font-black animate-pulse">Critical Alert</Badge>}
                 </div>
              </div>
           </div>

           <div className="flex items-center gap-3 p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
              <div className="bg-blue-600 w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0">
                 <ShieldAlert size={20} />
              </div>
              <div>
                 <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Secured</p>
                 <p className="text-[9px] font-bold text-blue-400 leading-tight">Advanced AI proctoring is enabled for this session.</p>
              </div>
           </div>
        </aside>
      </div>
    </div>
  );
}

function ProctorItem({ icon, label, status, color }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
       <div className="flex items-center gap-3 text-gray-500">
          <div className={`p-2 rounded-lg bg-${color}-50 text-${color}-600`}>{icon}</div>
          <span className="text-xs font-bold">{label}</span>
       </div>
       <span className={cn(
         "text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border",
         color === 'green' ? "bg-green-50 text-green-600 border-green-100" : "bg-orange-50 text-orange-600 border-orange-100"
       )}>{status}</span>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}

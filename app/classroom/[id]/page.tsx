"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useParams, useRouter } from "next/navigation";
import { BookOpen, FileText, ClipboardList, Plus, ArrowLeft, Clock, TrendingUp, Award, User, Check, Copy, Share2, Calendar, MoreVertical } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ClassroomDetails() {
  const { data: session } = useSession();
  const { id } = useParams();
  const router = useRouter();
  const [classroom, setClassroom] = useState<any>(null);
  const [exams, setExams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [copySuccess, setCopySuccess] = useState(false);
  const [analyticsData, setAnalyticsData] = useState<any[]>([]);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const classRes = await fetch(`/api/classrooms`);
      const classes = await classRes.json();
      const cls = classes.find((c: any) => c._id === id);
      setClassroom(cls);

      const examRes = await fetch(`/api/exams?classId=${id}`);
      const examData = await examRes.json();
      setExams(examData);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    setAnalyticsLoading(true);
    try {
      const isAdmin = session?.user?.role === "admin";
      const url = isAdmin 
        ? `/api/analytics?classId=${id}` 
        : `/api/analytics?studentId=${session?.user?.id}&classId=${id}`;
      const res = await fetch(url);
      const data = await res.json();
      if (res.ok) setAnalyticsData(data);
    } catch (e) {
      console.error(e);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (classroom?.code) {
      navigator.clipboard.writeText(classroom.code);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  if (loading) return <div className="p-8 text-blue-600 font-bold animate-pulse">Opening Classroom...</div>;
  if (!classroom) return <div className="p-8 text-center text-gray-500 font-medium">Classroom not found</div>;

  const isAdmin = session?.user?.role === "admin";

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumbs & Actions */}
        <div className="flex items-center justify-between mb-8">
          <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-bold transition-all group">
            <div className="p-2 rounded-full group-hover:bg-blue-50 transition-colors">
              <ArrowLeft size={18} />
            </div>
            Back to Hub
          </button>
          
          <div className="flex items-center gap-3">
             <div className="bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
               <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Class Code:</span>
               <span className="text-sm font-black text-blue-600">{classroom.code}</span>
               <button onClick={copyToClipboard} className="text-gray-300 hover:text-blue-600 transition-colors">
                 {copySuccess ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
               </button>
             </div>
             <Button variant="outline" className="rounded-xl border-gray-100 font-bold text-gray-600 hover:bg-gray-50">
               <Share2 size={16} className="mr-2" /> Share
             </Button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="mb-10">
           <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-3">{classroom.name}</h1>
           <p className="text-gray-500 text-lg font-medium max-w-3xl leading-relaxed">{classroom.description}</p>
        </div>

        {/* Tabs System */}
        <Tabs defaultValue="notes" className="w-full" onValueChange={(val) => { if (val === 'analysis') fetchAnalytics(); }}>
          <TabsList className="bg-transparent border-b border-gray-100 rounded-none h-auto p-0 mb-8 w-full justify-start gap-10">
            <TabsTrigger 
              value="notes" 
              className="px-4 py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:text-blue-600 text-gray-400 font-bold text-base transition-all"
            >
              <div className="flex items-center gap-2"><BookOpen size={18}/> Notes</div>
            </TabsTrigger>
            <TabsTrigger 
              value="exams" 
              className="px-4 py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:text-blue-600 text-gray-400 font-bold text-base transition-all"
            >
              <div className="flex items-center gap-2"><ClipboardList size={18}/> {isAdmin ? "Assessments" : "Exams"}</div>
            </TabsTrigger>
            <TabsTrigger 
              value="analysis" 
              className="px-4 py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:text-blue-600 text-gray-400 font-bold text-base transition-all"
            >
              <div className="flex items-center gap-2"><TrendingUp size={18}/> Performance</div>
            </TabsTrigger>
            <TabsTrigger 
              value="people" 
              className="px-4 py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:text-blue-600 text-gray-400 font-bold text-base transition-all"
            >
              <div className="flex items-center gap-2"><User size={18}/> People</div>
            </TabsTrigger>
          </TabsList>

          {/* Notes Tab Content */}
          <TabsContent value="notes" className="mt-0">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black text-gray-900">Course Materials</h3>
                {isAdmin && (
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-100">
                    <Plus size={18} className="mr-2" /> Upload Note
                  </Button>
                )}
             </div>
             {classroom.materials.length === 0 ? (
               <Card className="bg-white border-none shadow-xl shadow-gray-200/50 rounded-[2rem] p-20 text-center">
                  <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-6">
                    <BookOpen size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">No materials yet</h4>
                  <p className="text-gray-400 font-medium max-w-xs mx-auto">Your teacher hasn't uploaded any study materials yet. Stay tuned!</p>
               </Card>
             ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {classroom.materials.map((m: any, i: number) => (
                   <Card key={i} className="border-none shadow-xl shadow-gray-200/50 rounded-[2rem] hover:shadow-2xl hover:shadow-blue-600/5 transition-all duration-300 group">
                     <CardContent className="p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                           <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                              <FileText size={24}/>
                           </div>
                           <div>
                             <h4 className="font-bold text-gray-900 truncate max-w-[200px]">{m.title}</h4>
                             <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{new Date(m.createdAt).toLocaleDateString()}</p>
                           </div>
                        </div>
                        <Button variant="ghost" className="text-blue-600 font-bold hover:bg-blue-50 rounded-xl">View PDF</Button>
                     </CardContent>
                   </Card>
                 ))}
               </div>
             )}
          </TabsContent>

          {/* Exams Tab Content */}
          <TabsContent value="exams" className="mt-0">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black text-gray-900">{isAdmin ? "All Assessments" : "Scheduled Exams"}</h3>
                {isAdmin && (
                  <Button 
                    onClick={() => router.push(`/classroom/${id}/create-exam`)}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-100"
                  >
                    <Plus size={18} className="mr-2" /> New Exam
                  </Button>
                )}
             </div>
             {exams.length === 0 ? (
               <Card className="bg-white border-none shadow-xl shadow-gray-200/50 rounded-[2rem] p-20 text-center">
                  <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center text-indigo-600 mx-auto mb-6">
                    <ClipboardList size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">No exams scheduled</h4>
                  <p className="text-gray-400 font-medium max-w-xs mx-auto">There are no upcoming assessments for this classroom at the moment.</p>
               </Card>
             ) : (
               <div className="space-y-6">
                 {exams.map((exam: any) => (
                   <Card key={exam._id} className="border-none shadow-xl shadow-gray-200/50 rounded-[2rem] overflow-hidden group hover:shadow-2xl hover:shadow-blue-600/5 transition-all duration-300">
                     <CardContent className="p-0">
                        <div className="flex flex-col md:flex-row items-center md:items-stretch">
                           <div className={cn(
                             "w-full md:w-4 flex flex-col justify-center items-center py-4 md:py-0",
                             exam.type === 'mcq' ? "bg-blue-600" : exam.type === 'dsa' ? "bg-orange-500" : "bg-indigo-600"
                           )}>
                              <div className="hidden md:block -rotate-90 whitespace-nowrap text-[10px] font-black text-white uppercase tracking-widest px-8">
                                {exam.type}
                              </div>
                           </div>
                           <div className="flex-1 p-8 flex flex-col md:flex-row justify-between items-center gap-6">
                              <div>
                                 <div className="flex items-center gap-3 mb-3">
                                    <Badge className={cn(
                                       "rounded-lg font-bold border-none px-3 uppercase tracking-wider text-[10px]",
                                       exam.type === 'mcq' ? "bg-blue-50 text-blue-600" : exam.type === 'dsa' ? "bg-orange-50 text-orange-600" : "bg-indigo-50 text-indigo-600"
                                    )}>
                                       {exam.type} Assessment
                                    </Badge>
                                    <span className="text-gray-300">•</span>
                                    <div className="flex items-center gap-1.5 text-gray-400 text-xs font-bold">
                                       <Clock size={14}/> {exam.duration} Minutes
                                    </div>
                                 </div>
                                 <h4 className="text-2xl font-black text-gray-900 mb-2">{exam.title}</h4>
                                 <div className="flex items-center gap-6 text-sm font-medium text-gray-500">
                                    <div className="flex items-center gap-2"><Calendar size={16} className="text-blue-500"/> {new Date(exam.startTime).toLocaleDateString()}</div>
                                    <div className="flex items-center gap-2"><Clock size={16} className="text-blue-500"/> {new Date(exam.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                                 </div>
                              </div>
                              <div className="text-center md:text-right">
                                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Availability</p>
                                 <Button 
                                   onClick={() => router.push(`/exam/${exam._id}`)}
                                   className={cn(
                                     "h-12 px-10 rounded-2xl font-black text-sm shadow-xl transition-all hover:scale-105 active:scale-95",
                                     isAdmin ? "bg-gray-900 hover:bg-gray-800 text-white shadow-gray-200" : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-100"
                                   )}
                                 >
                                   {isAdmin ? 'View Analytics' : 'Take Examination'}
                                 </Button>
                              </div>
                           </div>
                        </div>
                     </CardContent>
                   </Card>
                 ))}
               </div>
             )}
          </TabsContent>

          {/* Analysis Tab Content */}
          <TabsContent value="analysis" className="mt-0">
             <div className="flex items-center justify-between mb-8">
                <div>
                   <h3 className="text-2xl font-black text-gray-900 tracking-tight">Performance Analysis</h3>
                   <p className="text-gray-500 font-medium">In-depth insights into classroom metrics</p>
                </div>
                {analyticsLoading && <div className="text-blue-600 font-bold flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full text-sm animate-pulse">Refining Data...</div>}
             </div>

             {analyticsData.length === 0 && !analyticsLoading ? (
               <Card className="bg-white border-none shadow-xl shadow-gray-200/50 rounded-[2rem] p-20 text-center">
                  <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-6">
                    <TrendingUp size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Crunching numbers...</h4>
                  <p className="text-gray-400 font-medium max-w-xs mx-auto">Complete more assessments to generate detailed performance insights.</p>
               </Card>
             ) : isAdmin ? (
                /* Admin View: Student List in Modern Table */
                <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2rem] overflow-hidden">
                   <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                           <tr className="border-b border-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest bg-gray-50/50">
                              <th className="py-6 px-8">Student</th>
                              <th className="py-6 px-8">Participation</th>
                              <th className="py-6 px-8 text-center">Mastery Score</th>
                              <th className="py-6 px-8 text-right">Actions</th>
                           </tr>
                        </thead>
                        <tbody>
                           {analyticsData.map((student: any) => (
                             <tr key={student._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors group">
                                <td className="py-6 px-8">
                                   <div className="flex items-center gap-3">
                                      <Avatar className="h-10 w-10 border-2 border-white ring-1 ring-gray-100">
                                         <AvatarFallback className="bg-blue-50 text-blue-600 font-black">{student.name?.charAt(0) || "S"}</AvatarFallback>
                                      </Avatar>
                                      <div>
                                         <p className="text-base font-bold text-gray-900">{student.name}</p>
                                         <p className="text-xs font-medium text-gray-400">{student.email}</p>
                                      </div>
                                   </div>
                                </td>
                                <td className="py-6 px-8">
                                   <div className="flex items-center gap-2">
                                      <div className="flex-1 h-2 bg-gray-100 rounded-full max-w-[100px]">
                                         <div 
                                           className="h-full bg-blue-600 rounded-full" 
                                           style={{ width: `${Math.min(100, (student.totalExams / Math.max(1, exams.length)) * 100)}%` }}
                                         />
                                      </div>
                                      <span className="text-sm font-bold text-gray-700">{student.totalExams} Exams</span>
                                   </div>
                                </td>
                                <td className="py-6 px-8 text-center">
                                   <Badge className={cn(
                                      "rounded-full px-4 py-1 font-black shadow-sm",
                                      student.totalScore/student.totalMaxScore > 0.8 ? "bg-green-50 text-green-600" : student.totalScore/student.totalMaxScore > 0.6 ? "bg-blue-50 text-blue-600" : "bg-orange-50 text-orange-600"
                                   )}>
                                      {((student.totalScore / student.totalMaxScore) * 100).toFixed(1)}%
                                   </Badge>
                                </td>
                                <td className="py-6 px-8 text-right">
                                   <Button 
                                      variant="ghost" 
                                      onClick={() => router.push(`/analytics?studentId=${student._id}`)}
                                      className="text-blue-600 font-bold hover:bg-blue-50 rounded-xl"
                                   >
                                      Full Report
                                   </Button>
                                </td>
                             </tr>
                           ))}
                        </tbody>
                      </table>
                   </div>
                </Card>
             ) : (
                /* Student View: Refined Charts */
                <div className="space-y-8">
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2rem] p-8 flex items-center gap-6">
                         <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600">
                            <Award size={32}/>
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Average Grade</p>
                            <h3 className="text-3xl font-black text-gray-900 tracking-tighter">
                               {(analyticsData.reduce((acc, curr) => acc + (curr.score / curr.maxScore), 0) / Math.max(1, analyticsData.length) * 100).toFixed(1)}%
                            </h3>
                         </div>
                      </Card>
                      <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2rem] p-8 flex items-center gap-6">
                         <div className="bg-indigo-50 w-16 h-16 rounded-2xl flex items-center justify-center text-indigo-600">
                            <ClipboardList size={32}/>
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Exams Cleared</p>
                            <h3 className="text-3xl font-black text-gray-900 tracking-tighter">{analyticsData.length}</h3>
                         </div>
                      </Card>
                      <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2rem] p-8 flex items-center gap-6">
                         <div className="bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center text-green-600">
                            <TrendingUp size={32}/>
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Status</p>
                            <h3 className="text-3xl font-black text-green-600 tracking-tighter">On Track</h3>
                         </div>
                      </Card>
                   </div>

                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2rem] p-8">
                         <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-10">Score Progression</h4>
                         <div className="h-[280px]">
                            <ResponsiveContainer width="100%" height="100%">
                               <LineChart data={analyticsData.map(s => ({ 
                                 name: s.examId.title.substring(0, 10), 
                                 percentage: (s.score / s.maxScore) * 100 
                               }))}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} fontWeight={700} tickLine={false} axisLine={false} />
                                  <YAxis stroke="#94a3b8" fontSize={10} fontWeight={700} tickLine={false} axisLine={false} domain={[0, 100]} />
                                  <Tooltip 
                                     contentStyle={{ backgroundColor: '#fff', border: 'none', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                                     itemStyle={{ color: '#2563eb', fontWeight: 700 }}
                                  />
                                  <Line type="monotone" dataKey="percentage" stroke="#2563eb" strokeWidth={4} dot={{ r: 6, fill: '#2563eb', strokeWidth: 3, stroke: '#fff' }} activeDot={{ r: 8 }} />
                               </LineChart>
                            </ResponsiveContainer>
                         </div>
                      </Card>

                      <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2rem] p-8">
                         <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-10">Subject Mastery</h4>
                         <div className="h-[280px]">
                            <ResponsiveContainer width="100%" height="100%">
                               <BarChart data={analyticsData.map(s => ({ 
                                 name: s.examId.type.toUpperCase(), 
                                 percentage: (s.score / s.maxScore) * 100 
                               }))}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} fontWeight={700} tickLine={false} axisLine={false} />
                                  <YAxis stroke="#94a3b8" fontSize={10} fontWeight={700} tickLine={false} axisLine={false} domain={[0, 100]} />
                                  <Tooltip 
                                     contentStyle={{ backgroundColor: '#fff', border: 'none', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                                     itemStyle={{ color: '#10b981', fontWeight: 700 }}
                                  />
                                  <Bar dataKey="percentage" fill="#10b981" radius={[8, 8, 0, 0]} barSize={40} />
                               </BarChart>
                            </ResponsiveContainer>
                         </div>
                      </Card>
                   </div>
                </div>
             )}
          </TabsContent>

          {/* People Tab (New layout for People) */}
          <TabsContent value="people" className="mt-0">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {classroom.students.map((student: any) => (
                  <Card key={student._id} className="border-none shadow-xl shadow-gray-200/50 rounded-[2rem] p-6 text-center group">
                     <Avatar className="h-20 w-20 mx-auto mb-4 border-4 border-white shadow-lg shadow-blue-100 ring-1 ring-gray-50 transform group-hover:scale-110 transition-transform duration-300">
                        <AvatarFallback className="bg-blue-600 text-white font-black text-xl">{student.name?.charAt(0) || "S"}</AvatarFallback>
                     </Avatar>
                     <h4 className="font-bold text-gray-900 mb-1">{student.name}</h4>
                     <p className="text-xs font-medium text-gray-400 mb-4 truncate px-2">{student.email}</p>
                     <Badge variant="secondary" className="bg-green-50 text-green-600 border-none font-bold rounded-lg px-3">Student</Badge>
                  </Card>
                ))}
             </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}

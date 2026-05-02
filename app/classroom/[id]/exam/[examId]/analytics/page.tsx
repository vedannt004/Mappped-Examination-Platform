"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { ArrowLeft, Users, CheckCircle2, AlertCircle, TrendingUp, ShieldAlert, Award, Search } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ExamAnalytics() {
  const { id: classId, examId } = useParams();
  const { data: session } = useSession();
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchSubmissions();
  }, [examId]);

  const fetchSubmissions = async () => {
    try {
      const res = await fetch(`/api/analytics?examId=${examId}`);
      const result = await res.json();
      if (res.ok) setSubmissions(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <DashboardLayout>
       <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-pulse text-blue-600 font-black">Synthesizing Class Performance...</div>
       </div>
    </DashboardLayout>
  );

  const avgScore = submissions.length ? (submissions.reduce((acc, s) => acc + (s.score / s.maxScore) * 100, 0) / submissions.length).toFixed(1) : 0;
  const highScorer = submissions.length ? [...submissions].sort((a,b) => b.score - a.score)[0] : null;

  const chartData = submissions.map(s => ({
     name: s.studentId?.name || "Unknown",
     score: (s.score / s.maxScore) * 100,
     tabSwitches: s.proctoringLogs.tabSwitches
  }));

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto pb-20 px-4">
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-10">
           <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-bold transition-all group">
              <div className="p-2 rounded-full group-hover:bg-blue-50 transition-colors">
                 <ArrowLeft size={18} />
              </div>
              Back to Classroom
           </button>
           
           <div className="flex items-center gap-3">
              <Badge variant="outline" className="h-10 px-4 rounded-xl border-blue-100 text-blue-600 font-bold bg-white">
                 Live Examination Report
              </Badge>
              <Button size="icon" variant="ghost" className="rounded-full text-gray-400">
                 <Search size={20} />
              </Button>
           </div>
        </div>

        {/* Overview Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
             <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">Performance Intelligence</h1>
             <p className="text-gray-500 font-medium max-w-lg">Advanced insights into student accuracy, engagement, and behavioral proctoring logs.</p>
          </div>
          <div className="flex gap-4">
             <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/50 text-center min-w-[160px]">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Cohort Avg</p>
                <h3 className="text-3xl font-black text-blue-600">{avgScore}%</h3>
             </div>
             <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/50 text-center min-w-[160px]">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Attendance</p>
                <h3 className="text-3xl font-black text-indigo-600">{submissions.length}</h3>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
           <div className="lg:col-span-2 space-y-10">
              {/* Distribution Chart */}
              <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2.5rem] overflow-hidden">
                <CardHeader className="p-8 pb-0">
                   <div className="flex items-center justify-between">
                      <div>
                         <CardTitle className="text-xl font-black text-gray-900 leading-none mb-1">Class Score Distribution</CardTitle>
                         <CardDescription className="text-gray-400 font-medium">Performance normalization across the cohort</CardDescription>
                      </div>
                      <div className="bg-blue-50 p-2 rounded-xl text-blue-600">
                         <TrendingUp size={20} />
                      </div>
                   </div>
                </CardHeader>
                <CardContent className="p-8 pt-12">
                   <div className="h-[400px]">
                      <ResponsiveContainer width="100%" height="100%">
                         <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis 
                              dataKey="name" 
                              axisLine={false} 
                              tickLine={false} 
                              tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                              dy={10}
                            />
                            <YAxis 
                              axisLine={false} 
                              tickLine={false} 
                              tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                              dx={-10}
                            />
                            <Tooltip 
                               cursor={{ fill: '#f8fafc' }}
                               contentStyle={{ 
                                 backgroundColor: 'white', 
                                 borderRadius: '16px', 
                                 border: 'none', 
                                 boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)',
                                 padding: '12px 16px'
                               }}
                            />
                            <Bar dataKey="score" radius={[8, 8, 0, 0]} barSize={45}>
                               {chartData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.score > 70 ? '#10b981' : entry.score > 40 ? '#6366f1' : '#ef4444'} />
                               ))}
                            </Bar>
                         </BarChart>
                      </ResponsiveContainer>
                   </div>
                </CardContent>
              </Card>

              {/* Detailed Breakdown */}
              <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2.5rem] overflow-hidden">
                 <CardHeader className="p-8">
                    <CardTitle className="text-xl font-black text-gray-900 leading-none mb-1">Submissions Ledger</CardTitle>
                    <CardDescription className="text-gray-400 font-medium">Individual scoring and behavioral data</CardDescription>
                 </CardHeader>
                 <CardContent className="p-0">
                    <Table>
                       <TableHeader className="bg-gray-50/50 border-none">
                          <TableRow className="border-none">
                             <TableHead className="pl-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Student</TableHead>
                             <TableHead className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Score</TableHead>
                             <TableHead className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Status</TableHead>
                             <TableHead className="pr-8 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Violations</TableHead>
                          </TableRow>
                       </TableHeader>
                       <TableBody>
                          {submissions.map((s, i) => (
                             <TableRow key={i} className="border-b border-gray-50 hover:bg-blue-50/20 transition-colors group">
                                <TableCell className="pl-8 py-4">
                                   <div className="flex items-center gap-3">
                                      <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                                         <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${s.studentId?.name || "ST"}`} />
                                         <AvatarFallback>{(s.studentId?.name || "ST").substring(0,2).toUpperCase()}</AvatarFallback>
                                      </Avatar>
                                      <div>
                                         <p className="text-sm font-black text-gray-900 leading-none mb-1">{s.studentId?.name || "Student"}</p>
                                         <p className="text-[10px] font-bold text-gray-400">{s.studentId?.email || "No Email"}</p>
                                      </div>
                                   </div>
                                </TableCell>
                                <TableCell className="text-center">
                                   <span className="text-sm font-black text-gray-900">{(s.score / s.maxScore * 100).toFixed(1)}%</span>
                                </TableCell>
                                <TableCell className="text-center">
                                   <Badge className={cn(
                                     "border-none font-black text-[9px] uppercase px-2",
                                     s.score / s.maxScore > 0.7 ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"
                                   )}>
                                      {s.score / s.maxScore > 0.7 ? "Passed" : "Attempted"}
                                   </Badge>
                                </TableCell>
                                <TableCell className="pr-8 text-right">
                                   <span className={cn(
                                     "text-sm font-black",
                                     s.proctoringLogs.tabSwitches > 0 ? "text-red-500" : "text-gray-300"
                                   )}>{s.proctoringLogs.tabSwitches}</span>
                                </TableCell>
                             </TableRow>
                          ))}
                       </TableBody>
                    </Table>
                 </CardContent>
              </Card>
           </div>

           <div className="space-y-10">
              {/* Highlight Card */}
              <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2.5rem] overflow-hidden bg-blue-600 text-white relative">
                 <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Award size={120} />
                 </div>
                 <CardHeader className="p-8 pb-4">
                    <div className="bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                       <CheckCircle2 size={20} className="text-white" />
                    </div>
                    <CardTitle className="text-xl font-black leading-none mb-1">Top Performer</CardTitle>
                    <CardDescription className="text-blue-100/70 font-medium">Highest score achieved in cohort</CardDescription>
                 </CardHeader>
                 <CardContent className="p-8 pt-0">
                    {highScorer ? (
                       <div className="space-y-6">
                          <div className="flex items-center gap-4">
                             <Avatar className="h-16 w-16 border-4 border-white/20 shadow-xl">
                                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${highScorer.studentId?.name || "ST"}`} />
                                <AvatarFallback>HP</AvatarFallback>
                             </Avatar>
                             <div>
                                <h4 className="text-2xl font-black tracking-tight">{highScorer.studentId?.name || "Student"}</h4>
                                <p className="text-blue-100 text-xs font-bold opacity-80">{highScorer.studentId?.email || "No Email"}</p>
                             </div>
                          </div>
                          <div className="bg-white/10 rounded-2xl p-6 flex justify-between items-center border border-white/5">
                             <div>
                                <p className="text-[10px] font-black text-blue-100 uppercase tracking-widest mb-1">Total Score</p>
                                <p className="text-3xl font-black tracking-tight">{(highScorer.score / highScorer.maxScore * 100).toFixed(1)}%</p>
                             </div>
                             <div className="h-12 w-px bg-white/10" />
                             <div className="text-right">
                                <p className="text-[10px] font-black text-blue-100 uppercase tracking-widest mb-1">Accuracy</p>
                                <p className="text-xl font-black">Elite Class</p>
                             </div>
                          </div>
                       </div>
                    ) : (
                       <div className="py-10 text-center text-blue-100 font-bold opacity-50">Pending Results</div>
                    )}
                 </CardContent>
              </Card>

              {/* Proctoring Alerts */}
              <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2.5rem] overflow-hidden">
                 <CardHeader className="p-8 pb-4">
                    <div className="flex items-center gap-3">
                       <div className="bg-red-50 p-2 rounded-xl text-red-600">
                          <ShieldAlert size={20} />
                       </div>
                       <CardTitle className="text-xl font-black text-gray-900 leading-none">Security Brief</CardTitle>
                    </div>
                    <CardDescription className="text-gray-400 font-medium">Real-time behavior violation logs</CardDescription>
                 </CardHeader>
                 <CardContent className="p-8 pt-6">
                    <div className="space-y-4">
                       {submissions.filter(s => s.proctoringLogs.tabSwitches > 0).map((s, i) => (
                          <div key={i} className="flex justify-between items-center bg-red-50/30 p-4 rounded-2xl border border-red-50 hover:bg-red-50/50 transition-colors group">
                             <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                <span className="text-sm font-bold text-gray-700">{s.studentId?.name || "Student"}</span>
                             </div>
                             <Badge className="bg-red-100 text-red-600 border-none font-black text-[9px] uppercase px-2 hover:bg-red-200">
                                {s.proctoringLogs.tabSwitches} Tab Flips
                             </Badge>
                          </div>
                       ))}
                       {submissions.filter(s => s.proctoringLogs.tabSwitches > 0).length === 0 && (
                          <div className="py-10 text-center group">
                             <CheckCircle2 size={40} className="mx-auto text-gray-100 group-hover:text-green-100 transition-colors mb-4" />
                             <p className="text-xs font-black text-gray-300 uppercase tracking-widest">Environment Secured</p>
                             <p className="text-[10px] font-bold text-gray-200">No suspicious activity detected.</p>
                          </div>
                       )}
                    </div>
                 </CardContent>
              </Card>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function Button({ children, size, variant, className, onClick }: any) {
  return (
    <button onClick={onClick} className={cn(
      "font-black transition-all active:scale-95 disabled:opacity-50",
      variant === 'ghost' ? "hover:bg-gray-100" : "bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-100",
      size === 'icon' ? "p-2" : "px-6 py-2",
      className
    )}>
       {children}
    </button>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}

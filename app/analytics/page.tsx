"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, AreaChart, Area } from "recharts";
import { TrendingUp, User, Award, AlertCircle, Calendar, Target, GraduationCap } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AnalyticsPage() {
  const { data: session } = useSession();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (session?.user?.id) {
       fetchAnalytics();
    }
  }, [session]);

  const fetchAnalytics = async () => {
    try {
      const res = await fetch(`/api/analytics?studentId=${session?.user?.id}`);
      const result = await res.json();
      if (res.ok) {
         const chartData = result.map((s: any) => ({
            name: s.examId.title.substring(0, 10),
            score: (s.score / s.maxScore) * 100,
            date: new Date(s.submittedAt).toLocaleDateString()
         }));
         setData(chartData);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <DashboardLayout>
       <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-pulse text-blue-600 font-black">Analyzing Performance Data...</div>
       </div>
    </DashboardLayout>
  );

  const avgScore = data.length ? (data.reduce((acc,curr) => acc+curr.score, 0)/data.length).toFixed(1) : 0;

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto pb-20">
        <div className="flex justify-between items-end mb-10">
           <div>
              <div className="flex items-center gap-3 mb-2">
                 <div className="bg-blue-600 p-2 rounded-xl text-white">
                    <TrendingUp size={24} />
                 </div>
                 <h1 className="text-3xl font-black text-gray-900 tracking-tight">Academic Analytics</h1>
              </div>
              <p className="text-gray-500 font-medium ml-12">Visualize your growth and performance over time</p>
           </div>
           <Badge variant="outline" className="h-10 px-4 rounded-xl border-blue-100 text-blue-600 font-bold bg-white">
              Data Updated Today
           </Badge>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           <StatCard 
            icon={<Award className="text-blue-600"/>} 
            label="Average Accuracy" 
            value={`${avgScore}%`} 
            description="Overall percentile performance"
            trend="+2.4%"
           />
           <StatCard 
            icon={<Target className="text-indigo-600"/>} 
            label="Assessments Completed" 
            value={data.length} 
            description="Total tests participated"
            trend="Active"
           />
           <StatCard 
            icon={<GraduationCap className="text-violet-600"/>} 
            label="Learning Consistency" 
            value="High" 
            description="Dedication to regular practice"
            trend="Top 5%"
           />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
           <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2.5rem] overflow-hidden">
              <CardHeader className="p-8 pb-0">
                 <CardTitle className="text-xl font-black text-gray-900 leading-none mb-1">Growth Trajectory</CardTitle>
                 <CardDescription className="text-gray-400 font-medium">Score trend across last {data.length} assessments</CardDescription>
              </CardHeader>
              <CardContent className="p-8 pt-10">
                 <div className="h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                       <AreaChart data={data}>
                          <defs>
                             <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                             </linearGradient>
                          </defs>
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
                             contentStyle={{ 
                               backgroundColor: 'white', 
                               borderRadius: '16px', 
                               border: 'none', 
                               boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)',
                               padding: '12px 16px'
                             }}
                             labelStyle={{ fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="score" 
                            stroke="#3b82f6" 
                            strokeWidth={4} 
                            fillOpacity={1} 
                            fill="url(#colorScore)" 
                            dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: 'white' }}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                          />
                       </AreaChart>
                    </ResponsiveContainer>
                 </div>
              </CardContent>
           </Card>

           <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2.5rem] overflow-hidden">
              <CardHeader className="p-8 pb-0">
                 <CardTitle className="text-xl font-black text-gray-900 leading-none mb-1">Concept Mastery</CardTitle>
                 <CardDescription className="text-gray-400 font-medium">Performance distribution by assessment</CardDescription>
              </CardHeader>
              <CardContent className="p-8 pt-10">
                 <div className="h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                       <BarChart data={data}>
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
                             itemStyle={{ color: '#6366f1' }}
                          />
                          <Bar dataKey="score" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={40} />
                       </BarChart>
                    </ResponsiveContainer>
                 </div>
              </CardContent>
           </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

function StatCard({ icon, label, value, description, trend }: any) {
  return (
    <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2rem] overflow-hidden group hover:shadow-2xl hover:shadow-blue-100 transition-all duration-300">
       <CardContent className="p-8">
          <div className="flex justify-between items-start mb-6">
             <div className="bg-gray-50 p-4 rounded-2xl group-hover:bg-blue-50 transition-colors">
                {icon}
             </div>
             <Badge className="bg-green-50 text-green-600 border-none font-black text-[9px] px-2 uppercase tracking-tighter">
                {trend}
             </Badge>
          </div>
          <div>
             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{label}</p>
             <h3 className="text-3xl font-black text-gray-900 tracking-tight leading-none mb-3">{value}</h3>
             <p className="text-xs font-medium text-gray-400 leading-tight">{description}</p>
          </div>
       </CardContent>
    </Card>
  );
}

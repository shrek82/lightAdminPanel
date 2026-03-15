
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, FileText, Users, Activity, TrendingUp, Plus, Clock, ArrowUpRight, ShieldCheck 
} from 'lucide-react';
import { Button, Badge, TrendChart } from '../../shared/components';

const Dashboard: React.FC = () => {
  const stats = [
    { label: '今日访客', value: '2,482', change: '+18%', icon: Globe, color: 'bg-blue-500' },
    { label: '新增内容', value: '142', change: '+8.2%', icon: FileText, color: 'bg-primary-500' },
    { label: '活跃用户', value: '856', change: '+12.5%', icon: Users, color: 'bg-emerald-500' },
    { label: '系统负载', value: '18%', change: '-3%', icon: Activity, color: 'bg-amber-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">网站总览</h1>
          <p className="text-slate-500 mt-0.5 flex items-center gap-2 text-sm font-medium">
            <Clock className="w-4 h-4" /> 实时数据更新于 {new Date().toLocaleTimeString()}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2 font-bold shadow-soft">
            <TrendingUp className="w-4 h-4" /> 历史回溯
          </Button>
          <Button variant="primary" size="sm" className="gap-2 font-bold shadow-vibrant">
            <Plus className="w-4 h-4" /> 导出报告
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            key={stat.label}
            className="p-5 bg-white rounded-2xl border border-slate-100 shadow-soft hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-xl ${stat.color} text-white shadow-md group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={`flex items-center gap-0.5 text-[11px] font-black px-2 py-0.5 rounded-full ${stat.change.startsWith('+') ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
                {stat.change} <ArrowUpRight className="w-3 h-3" />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-2xl font-black text-slate-800 mt-0.5 tracking-tight">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-7 rounded-[32px] border border-slate-100 shadow-soft">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h4 className="font-bold text-lg text-slate-800">访问趋势分析</h4>
              <p className="text-slate-400 text-xs font-medium">过去 7 天的全站流量波动数据</p>
            </div>
            <select className="bg-slate-50 border-none text-xs font-bold rounded-lg px-3 py-1.5 outline-none focus:ring-1 focus:ring-primary-100">
              <option>最近7天趋势</option>
              <option>最近30天趋势</option>
            </select>
          </div>
          <TrendChart color="#4f46e5" />
          <div className="flex justify-between mt-5 px-1">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <span key={day} className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{day}</span>
            ))}
          </div>
        </div>

        <div className="bg-indigo-900 p-8 rounded-[32px] text-white shadow-vibrant overflow-hidden relative group">
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/10 shadow-lg">
                <ShieldCheck className="w-6 h-6 text-indigo-300" />
              </div>
              <h4 className="text-xl font-black tracking-tight">系统安全防御</h4>
              <p className="text-indigo-200/80 text-sm mt-3 leading-relaxed font-medium">
                所有核心模块运行正常，AI 行为审计引擎实时监控中。未检测到潜在威胁。
              </p>
            </div>
            <div className="mt-10 space-y-3">
               <div className="bg-white/5 p-4 rounded-xl flex items-center justify-between border border-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-sm font-bold">SSL 证书链状态</span>
                  <Badge color="green">已加密</Badge>
               </div>
               <div className="bg-white/5 p-4 rounded-xl flex items-center justify-between border border-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-sm font-bold">自动化快照</span>
                  <span className="text-[10px] opacity-60 font-black uppercase tracking-widest">2小时前</span>
               </div>
               <Button className="w-full !bg-white !text-indigo-900 !rounded-xl font-black py-4 mt-2 hover:!bg-indigo-50" size="sm">深度资产扫描</Button>
            </div>
          </div>
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-primary-500 rounded-full blur-[100px] opacity-20 group-hover:scale-125 transition-transform duration-1000" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

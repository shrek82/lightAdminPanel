
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Cpu, Database, HardDrive, Zap, Globe, RotateCcw, RefreshCw, Network, ArrowUpRight 
} from 'lucide-react';
import { Button, Badge, TrendChart } from '../../shared/components';

const Monitoring: React.FC = () => {
  const [cpuUsage, setCpuUsage] = useState(42);
  const [memoryUsage, setMemoryUsage] = useState(64);
  const [networkSpeed, setNetworkSpeed] = useState({ up: 1.2, down: 8.5 });
  const [uptime] = useState('14d 6h 12m');

  useEffect(() => {
    const timer = setInterval(() => {
      setCpuUsage(prev => Math.min(95, Math.max(5, prev + (Math.random() - 0.5) * 8)));
      setMemoryUsage(prev => Math.min(98, Math.max(30, prev + (Math.random() - 0.5) * 2)));
      setNetworkSpeed({
        up: parseFloat((Math.random() * 4 + 0.5).toFixed(1)),
        down: parseFloat((Math.random() * 15 + 10).toFixed(1))
      });
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const metrics = [
    { label: 'CPU 负载', value: `${cpuUsage.toFixed(1)}%`, icon: Cpu, color: 'bg-indigo-500', trend: 'healthy' },
    { label: '内存占用', value: `${memoryUsage.toFixed(1)}%`, detail: '10.2 / 16 GB', icon: Database, color: 'bg-emerald-500', trend: 'healthy' },
    { label: '磁盘空间', value: '78%', detail: '390 / 500 GB', icon: HardDrive, color: 'bg-amber-500', trend: 'warning' },
    { label: '核心时钟', value: '3.8 GHz', detail: 'Boost Active', icon: Zap, color: 'bg-rose-500', trend: 'stable' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">系统监控</h1>
          <p className="text-slate-500 mt-0.5 flex items-center gap-2 text-sm font-medium">
            <Globe className="w-4 h-4 text-emerald-500 animate-pulse" /> 全局节点状态正常 | 已连续运行: {uptime}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2 font-bold shadow-soft">
            <RotateCcw className="w-4 h-4" /> 重置仪表盘
          </Button>
          <Button variant="primary" size="sm" className="gap-2 font-bold shadow-vibrant">
            <RefreshCw className="w-4 h-4" /> 导出实时日志
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={metric.label}
            className="p-5 bg-white rounded-[24px] border border-slate-100 shadow-soft hover:shadow-lg transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl ${metric.color} text-white shadow-lg`}>
                <metric.icon className="w-5 h-5" />
              </div>
              <Badge color={metric.trend === 'warning' ? 'yellow' : 'green'}>
                {metric.trend === 'warning' ? '空间紧张' : '状态健康'}
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{metric.label}</p>
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">{metric.value}</h3>
              {metric.detail && <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{metric.detail}</p>}
            </div>
            <div className="mt-4 h-1.5 w-full bg-slate-50 rounded-full overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: metric.value.includes('%') ? metric.value : '100%' }}
                 className={`h-full ${metric.color.replace('bg-', 'bg-opacity-80 bg-')}`}
                 transition={{ duration: 1 }}
               />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-7 rounded-[32px] border border-slate-100 shadow-soft">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="font-bold text-lg text-slate-800">CPU 性能负载曲线</h4>
              <p className="text-slate-400 text-xs font-medium">实时内核波动捕获 (Sampling Rate: 500ms)</p>
            </div>
            <div className="flex gap-3">
              <span className="flex items-center gap-1.5 text-[10px] font-black text-indigo-500 uppercase tracking-tighter">
                <div className="w-2 h-2 rounded-full bg-indigo-500" /> User
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-black text-slate-300 uppercase tracking-tighter">
                <div className="w-2 h-2 rounded-full bg-slate-300" /> System
              </span>
            </div>
          </div>
          <TrendChart color="#6366f1" points="0,70 40,30 80,45 120,60 160,25 200,40 240,10 280,35 320,50 360,20 400,40" />
          <div className="mt-6 grid grid-cols-4 gap-3">
             {[1,2,3,4].map(core => (
               <div key={core} className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center border border-slate-100/50">
                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Core {core}</span>
                 <span className="text-sm font-black text-slate-800">{Math.floor(Math.random() * 40 + 10)}%</span>
               </div>
             ))}
          </div>
        </div>

        <div className="bg-white p-7 rounded-[32px] border border-slate-100 shadow-soft">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="font-bold text-lg text-slate-800">网络吞吐流量统计</h4>
              <p className="text-slate-400 text-xs font-medium">全双工千兆网口即时交换数据</p>
            </div>
            <Network className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-100/50">
                <ArrowUpRight className="w-7 h-7 rotate-180" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">下载速率 (DL)</span>
                  <span className="text-xl font-black text-slate-800 tracking-tight">{networkSpeed.down} <span className="text-[10px] text-slate-400 uppercase font-black ml-1">MB/s</span></span>
                </div>
                <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100/30">
                   <motion.div animate={{ width: `${(networkSpeed.down / 30) * 100}%` }} className="h-full bg-emerald-500 rounded-full" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm border border-blue-100/50">
                <ArrowUpRight className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">上传速率 (UL)</span>
                  <span className="text-xl font-black text-slate-800 tracking-tight">{networkSpeed.up} <span className="text-[10px] text-slate-400 uppercase font-black ml-1">MB/s</span></span>
                </div>
                <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100/30">
                   <motion.div animate={{ width: `${(networkSpeed.up / 8) * 100}%` }} className="h-full bg-blue-500 rounded-full" />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-50 grid grid-cols-2 gap-4">
               <div className="text-center p-3 bg-slate-50/50 rounded-2xl">
                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">今日流出总量</p>
                 <p className="text-base font-black text-slate-800">12.4 GB</p>
               </div>
               <div className="text-center p-3 bg-slate-50/50 rounded-2xl">
                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">今日流入总量</p>
                 <p className="text-base font-black text-slate-800">42.8 GB</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Monitoring;

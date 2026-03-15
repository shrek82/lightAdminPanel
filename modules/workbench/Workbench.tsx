
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar as CalendarIcon, CheckCircle2, Circle, 
  StickyNote, Sparkles, Clock, Plus, MoreVertical, 
  Star, Trash2, MapPin, Users, ChevronLeft, ChevronRight
} from 'lucide-react';
import { Button, Badge } from '../../shared/components.tsx';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  time: string;
}

interface Memo {
  id: string;
  content: string;
  color: string;
  date: string;
}

interface Event {
  id: string;
  title: string;
  time: string;
  duration: string;
  location: string;
  type: 'meeting' | 'work' | 'break';
  attendees?: number;
}

const Workbench: React.FC = () => {
  // 模拟数据状态
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: '全站微服务架构性能压测', completed: false, priority: 'high', time: '10:30' },
    { id: '2', title: 'Nexus UI 3.0 全局风格确认', completed: true, priority: 'high', time: '09:00' },
    { id: '3', title: '优化 API Gateway 速率限制策略', completed: false, priority: 'medium', time: '14:00' },
    { id: '4', title: '导出本周核心业务增长报告', completed: false, priority: 'low', time: '16:30' },
    { id: '5', title: '审核新员工入职账号申请', completed: false, priority: 'medium', time: '17:00' },
  ]);

  const [memos, setMemos] = useState<Memo[]>([
    { id: '1', content: '记得给新的内容编辑器分配管理权限，周一前确认。', color: 'bg-amber-100', date: '今日 08:45' },
    { id: '2', content: '下周三是团队建设日，记得预定大家投票的餐厅。', color: 'bg-indigo-100', date: '昨日 17:20' },
    { id: '3', content: 'GraphQL 节点需要检查缓存穿透的潜在风险。', color: 'bg-emerald-100', date: '2天前' },
    { id: '4', content: '设计团队提议增加一个新的“暗黑模式”配色方案。', color: 'bg-rose-100', date: '3天前' },
  ]);

  const [events] = useState<Event[]>([
    { id: '1', title: '早间站会 (Daily Scrum)', time: '09:30', duration: '30min', location: 'Meeting Room A', type: 'meeting', attendees: 8 },
    { id: '2', title: '核心代码评审', time: '10:30', duration: '1h', location: 'Online / Zoom', type: 'work', attendees: 4 },
    { id: '3', title: '午餐 / 休息', time: '12:00', duration: '1h 30min', location: 'Lounge', type: 'break' },
    { id: '4', title: 'Nexus 开发者大会筹备', time: '14:00', duration: '2h', location: 'Conference Hall', type: 'meeting', attendees: 12 },
  ]);

  // 日历逻辑
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(currentDate.getDate());

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
    setSelectedDay(1); // 切换月份时重置选中日期
  };

  const hasEvent = (day: number) => {
    // 简单的模拟：偶数天有日程
    return day % 2 === 0 || day === 5 || day === 21; 
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteMemo = (id: string) => {
    setMemos(prev => prev.filter(m => m.id !== id));
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="w-full flex flex-col space-y-6 pb-10">
      {/* 顶部欢迎条 - 紧凑版 */}
      <section className="relative overflow-hidden bg-gradient-to-r from-primary-600 to-indigo-600 rounded-[32px] p-8 text-white shadow-vibrant shrink-0">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2 text-indigo-200">
               <Sparkles className="w-4 h-4" />
               <span className="text-xs font-black uppercase tracking-widest">Personal Workbench</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
              早安，Felix！今日有 {events.length} 个日程与 {tasks.length - completedCount} 个待办。
            </h1>
          </div>
          <div className="flex gap-3 shrink-0">
            <div className="text-right hidden md:block">
               <div className="text-xs font-bold text-indigo-200">当前时间</div>
               <div className="text-xl font-black tabular-nums">{new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
            </div>
            <div className="w-12 h-12 bg-white/10 rounded-xl backdrop-blur-sm flex items-center justify-center border border-white/20">
               <Clock className="w-6 h-6" />
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 -mr-10 -mt-10 w-64 h-64 bg-white/10 rounded-full blur-[60px]" />
      </section>

      {/* 三栏布局核心区域 - 调整 grid-cols 比例 */}
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr_1fr] gap-6 items-start h-full">
        
        {/* 左栏：日历 (Calendar) */}
        <div className="space-y-6 w-full flex flex-col">
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-soft p-5 flex flex-col h-full min-h-[500px]">
            {/* 日历头部 */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-500">
                  <CalendarIcon className="w-4 h-4" />
                </div>
                <h3 className="text-base font-black text-slate-900">
                  {currentDate.toLocaleString('default', { month: 'long' })} {currentDate.getFullYear()}
                </h3>
              </div>
              <div className="flex gap-1">
                 <button onClick={() => changeMonth(-1)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"><ChevronLeft className="w-4 h-4" /></button>
                 <button onClick={() => changeMonth(1)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>

            {/* 星期表头 */}
            <div className="grid grid-cols-7 mb-1">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                <div key={day} className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest py-1">
                  {day}
                </div>
              ))}
            </div>

            {/* 日期网格 - 紧凑型 */}
            <div className="grid grid-cols-7 gap-1 mb-4 px-1">
              {/* 空白填充 */}
              {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                <div key={`empty-${i}`} className="h-9" />
              ))}
              
              {/* 日期渲染 */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const isSelected = day === selectedDay;
                const isToday = day === new Date().getDate() && currentDate.getMonth() === new Date().getMonth();
                const hasEventDot = hasEvent(day);

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`h-9 rounded-lg flex flex-col items-center justify-center relative transition-all group
                      ${isSelected ? 'bg-primary-500 text-white shadow-md scale-105 z-10' : 'text-slate-700 hover:bg-slate-50'}
                      ${isToday && !isSelected ? 'bg-indigo-50 text-indigo-600 font-bold' : ''}
                    `}
                  >
                    <span className={`text-xs ${isSelected || isToday ? 'font-bold' : 'font-medium'}`}>{day}</span>
                    {hasEventDot && (
                      <span className={`w-1 h-1 rounded-full mt-0.5 ${isSelected ? 'bg-white/60' : 'bg-rose-400'}`} />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="h-px bg-slate-50 w-full mb-4" />

            {/* 选中日期的行程列表 */}
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-1">
              <div className="flex items-center justify-between mb-3">
                 <h4 className="text-lg font-black text-slate-900">
                   {currentDate.getMonth() + 1}月{selectedDay}日 的行程
                 </h4>
                 <Badge color="blue">{hasEvent(selectedDay) ? '4项安排' : '空闲'}</Badge>
              </div>

              <div className="space-y-2">
                 {hasEvent(selectedDay) ? (
                   events.map((event, index) => (
                     <motion.div 
                       key={event.id}
                       initial={{ opacity: 0, y: 5 }}
                       animate={{ opacity: 1, y: 0 }}
                       transition={{ delay: index * 0.05 }}
                       className="p-3 bg-slate-50 rounded-2xl border border-slate-100 hover:border-primary-100 transition-colors group"
                     >
                        <div className="flex justify-between items-start mb-1">
                           <span className="text-xs font-black text-slate-800">{event.time}</span>
                           <span className="text-[10px] font-bold text-slate-400 uppercase">{event.duration}</span>
                        </div>
                        <h5 className="text-xs font-bold text-slate-700 mb-2 group-hover:text-primary-600 transition-colors line-clamp-1">{event.title}</h5>
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold">
                           <div className={`w-1.5 h-1.5 rounded-full ${event.type === 'meeting' ? 'bg-primary-400' : event.type === 'break' ? 'bg-emerald-400' : 'bg-slate-400'}`} />
                           {event.type === 'meeting' ? '会议' : event.type === 'break' ? '休息' : '工作'}
                           {event.attendees && <span className="flex items-center gap-0.5 ml-auto"><Users className="w-3 h-3" /> {event.attendees}</span>}
                        </div>
                     </motion.div>
                   ))
                 ) : (
                   <div className="flex flex-col items-center justify-center py-6 text-slate-300">
                      <CalendarIcon className="w-6 h-6 mb-2 opacity-50" />
                      <p className="text-[10px] font-bold">暂无行程安排</p>
                      <Button size="sm" variant="ghost" className="mt-2 text-xs text-primary-500 hover:bg-primary-50">添加日程</Button>
                   </div>
                 )}
              </div>
            </div>
          </div>
        </div>

        {/* 中栏：待办清单 (Tasks) */}
        <div className="space-y-6 w-full flex flex-col">
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-soft p-6 flex flex-col h-full min-h-[500px]">
             <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center text-primary-500">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-slate-900">待办清单</h3>
              </div>
              <Button size="sm" variant="ghost" className="!p-2 text-primary-600 bg-primary-50 hover:bg-primary-100 rounded-lg">
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-1">
               <AnimatePresence mode="popLayout">
                {tasks.map((task) => (
                  <motion.div 
                    layout
                    key={task.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`group flex items-start gap-3 p-3.5 rounded-2xl border transition-all ${
                      task.completed 
                        ? 'bg-slate-50/50 border-slate-50 opacity-60' 
                        : 'bg-white border-slate-100 shadow-sm hover:border-primary-200 hover:shadow-md'
                    }`}
                  >
                    <button 
                      onClick={() => toggleTask(task.id)}
                      className={`mt-0.5 shrink-0 transition-colors ${task.completed ? 'text-primary-500' : 'text-slate-300 hover:text-primary-400'}`}
                    >
                      {task.completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <h4 className={`text-sm font-bold leading-tight mb-1.5 ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                        {task.title}
                      </h4>
                      <div className="flex items-center gap-2">
                        <Badge color={task.priority === 'high' ? 'red' : task.priority === 'medium' ? 'yellow' : 'gray'}>
                          {task.priority === 'high' ? 'P1' : task.priority === 'medium' ? 'P2' : 'P3'}
                        </Badge>
                        <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {task.time}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
               </AnimatePresence>
               
               {/* 鼓励文案 */}
               {tasks.every(t => t.completed) && (
                 <div className="text-center py-10 opacity-50">
                    <Sparkles className="w-10 h-10 text-primary-300 mx-auto mb-2" />
                    <p className="text-sm font-bold text-slate-400">太棒了！所有任务已清空</p>
                 </div>
               )}
            </div>
          </div>
        </div>

        {/* 右栏：灵感备忘 (Memos) */}
        <div className="space-y-6 w-full flex flex-col">
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-soft p-6 flex flex-col h-full min-h-[500px]">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500">
                  <StickyNote className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-slate-900">灵感备忘</h3>
              </div>
              <Button size="sm" variant="ghost" className="!p-2 text-slate-400 hover:bg-slate-100 rounded-lg">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-1">
              <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 text-xs font-bold hover:border-amber-300 hover:text-amber-500 hover:bg-amber-50 transition-all flex items-center justify-center gap-2">
                 <Plus className="w-4 h-4" /> 添加便签
              </button>

              {memos.map((memo) => (
                <motion.div 
                  key={memo.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`${memo.color} p-5 rounded-[24px] shadow-sm hover:shadow-md transition-all group relative`}
                >
                  <p className="text-sm font-bold text-slate-700 leading-relaxed mb-8">
                    {memo.content}
                  </p>
                  <div className="absolute bottom-4 left-5 right-4 flex items-center justify-between">
                    <span className="text-[10px] font-black text-black/30 uppercase tracking-widest">{memo.date}</span>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-1.5 bg-black/5 hover:bg-black/10 rounded-lg text-black/40 hover:text-black/60 transition-colors">
                         <Star className="w-3.5 h-3.5" />
                       </button>
                       <button 
                         onClick={() => deleteMemo(memo.id)}
                         className="p-1.5 bg-black/5 hover:bg-rose-500/20 rounded-lg text-black/40 hover:text-rose-600 transition-colors"
                       >
                         <Trash2 className="w-3.5 h-3.5" />
                       </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* 底部装饰 - 每日一句 */}
            <div className="mt-4 pt-4 border-t border-slate-50">
               <p className="text-[10px] text-slate-400 font-medium italic text-center">
                 "Code is like humor. When you have to explain it, it’s bad."
               </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Workbench;

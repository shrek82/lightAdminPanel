
import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, MoreHorizontal, Search, Filter, 
  ArrowLeft, Edit3, Trash2, Eye, Calendar, Mail, Shield, User as UserIcon, Activity, ExternalLink
} from 'lucide-react';
import { Button, Badge, Skeleton } from '../../shared/components';
import { fetchUsers } from '../../shared/api';
import { User } from '../../shared/types';
import UserForm from './UserForm';

const Users: React.FC = () => {
  const queryClient = useQueryClient();
  const [view, setView] = useState<'list' | 'create' | 'edit' | 'detail'>('list');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // 增强的查询逻辑
  const { data: users, isLoading } = useQuery({ 
    queryKey: ['users'], 
    queryFn: async () => {
      try {
        const stored = localStorage.getItem('nexus_users');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) return parsed as User[];
        }
      } catch (e) {
        console.error("Local storage corruption detected", e);
      }
      
      const initial = await fetchUsers();
      localStorage.setItem('nexus_users', JSON.stringify(initial));
      return initial;
    }
  });

  const selectedUser = useMemo(() => users?.find(u => u.id === selectedId), [users, selectedId]);

  const saveMutation = useMutation({
    mutationFn: async (user: User) => {
      await new Promise(r => setTimeout(r, 1000));
      const current = users || [];
      let next;
      if (user.id) {
        next = current.map(u => u.id === user.id ? { ...user } : u);
      } else {
        const newUser = { 
          ...user, 
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString().split('T')[0]
        };
        next = [newUser, ...current];
      }
      localStorage.setItem('nexus_users', JSON.stringify(next));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      setView('list');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await new Promise(r => setTimeout(r, 600));
      const next = users?.filter(u => u.id !== id) || [];
      localStorage.setItem('nexus_users', JSON.stringify(next));
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] })
  });

  if (view === 'list') {
    return (
      <div className="space-y-6 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">成员中心</h1>
            <p className="text-slate-500 mt-0.5 text-sm font-medium italic">Nexus 组织架构实时管理</p>
          </div>
          <div className="flex gap-2">
            <div className="relative group hidden lg:block">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
              <input className="bg-white border border-slate-100 rounded-xl pl-10 pr-5 py-2 text-xs w-64 focus:ring-1 focus:ring-primary-100 outline-none transition-all font-medium shadow-soft" placeholder="检索 ID、姓名或邮箱..." />
            </div>
            <Button variant="outline" size="sm" className="gap-2 font-bold shadow-soft transition-all active:scale-95"><Filter className="w-4 h-4" /> 维度筛选</Button>
            <Button size="sm" className="gap-2 font-bold shadow-vibrant" onClick={() => setView('create')}><Plus className="w-4 h-4" /> 新增成员</Button>
          </div>
        </div>

        <div className="bg-white rounded-[32px] border border-slate-100 shadow-soft overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">身份画像</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">安全等级</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">当前状态</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">入职日期</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">资产管理</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm">
              {isLoading ? Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}><td colSpan={5} className="p-6"><Skeleton className="h-14 w-full rounded-2xl" /></td></tr>
              )) : users?.map(user => (
                <tr key={user.id} className="hover:bg-slate-50/40 group transition-all duration-300">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-slate-50 p-0.5 border border-slate-100 shadow-sm flex-shrink-0 transition-transform group-hover:scale-110 group-hover:rotate-2">
                        <img src={user.avatar} className="w-full h-full rounded-xl" loading="lazy" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-800 flex items-center gap-1.5">
                          {user.username}
                          {user.role === 'ADMIN' && <Shield className="w-3 h-3 text-rose-500" />}
                        </div>
                        <div className="text-[11px] text-slate-400 font-medium">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge color={user.role === 'ADMIN' ? 'red' : user.role === 'EDITOR' ? 'blue' : 'gray'}>
                      {user.role}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-center gap-1">
                      <div className={`w-2 h-2 rounded-full ${user.status === 'active' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-300'}`} />
                      <span className={`text-[10px] font-black uppercase tracking-tighter ${user.status === 'active' ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {user.status === 'active' ? 'Run' : 'Halt'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-500 font-bold text-xs">{user.createdAt}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => { setSelectedId(user.id); setView('detail'); }} className="p-2.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"><Eye className="w-4.5 h-4.5" /></button>
                      <button onClick={() => { setSelectedId(user.id); setView('edit'); }} className="p-2.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all"><Edit3 className="w-4.5 h-4.5" /></button>
                      <button onClick={() => { if(confirm('确定强制离线并注销该用户？')) deleteMutation.mutate(user.id); }} className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"><Trash2 className="w-4.5 h-4.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!isLoading && users?.length === 0 && (
             <div className="py-20 text-center text-slate-400 flex flex-col items-center">
                <UserIcon className="w-12 h-12 mb-4 opacity-20" />
                <p className="font-bold text-sm">数据库空空如也</p>
                <Button size="sm" variant="ghost" onClick={() => setView('create')} className="mt-4">立即录入第一位员工</Button>
             </div>
          )}
        </div>
      </div>
    );
  }

  if (view === 'create' || view === 'edit') {
    return (
      <UserForm 
        mode={view} 
        initialData={view === 'edit' ? selectedUser : undefined}
        onSave={(data) => saveMutation.mutate(data)}
        onCancel={() => setView('list')}
        isPending={saveMutation.isPending}
      />
    );
  }

  if (view === 'detail' && selectedUser) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="w-full space-y-6 pb-20">
        <div className="flex items-center justify-between bg-white p-5 rounded-[24px] border border-slate-100 shadow-soft sticky top-0 z-20 backdrop-blur-md bg-white/90">
          <Button variant="outline" size="sm" className="gap-2 font-bold transition-all active:scale-95" onClick={() => setView('list')}>
            <ArrowLeft className="w-4 h-4" /> 组织树视图
          </Button>
          <div className="flex gap-2">
             <Button variant="outline" size="sm" className="gap-2 font-bold" onClick={() => setView('edit')}>
               <Edit3 className="w-4 h-4" /> 修改档案
             </Button>
             <Button variant="primary" size="sm" className="gap-2 font-bold shadow-vibrant">
               <ExternalLink className="w-4 h-4" /> 导出身份证明
             </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
           <div className="lg:col-span-1 space-y-6">
             <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-soft text-center h-full">
                <div className="w-44 h-44 rounded-[56px] bg-slate-50 p-1 border-4 border-primary-50 shadow-2xl overflow-hidden mx-auto mb-8 transition-transform hover:scale-105 duration-700">
                   <img src={selectedUser.avatar} className="w-full h-full rounded-[52px]" alt="Profile" />
                </div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">{selectedUser.username}</h2>
                <div className="flex justify-center mt-3">
                  <Badge color={selectedUser.role === 'ADMIN' ? 'red' : 'blue'}>{selectedUser.role}</Badge>
                </div>
                <div className="mt-10 grid grid-cols-2 gap-3">
                   <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">贡献排名</div>
                      <div className="text-xl font-black text-slate-800">#42</div>
                   </div>
                   <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">信任等级</div>
                      <div className="text-xl font-black text-emerald-500">L4</div>
                   </div>
                </div>

                <div className="mt-6 bg-slate-900 p-8 rounded-[40px] text-white shadow-xl relative overflow-hidden group text-left">
                  <h4 className="text-sm font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-500" /> 实时活跃追踪
                  </h4>
                  <div className="space-y-5 relative z-10">
                    <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <span className="text-xs font-bold text-slate-400">最后在线位置</span>
                        <span className="text-xs font-black">北京, CN (v4)</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <span className="text-xs font-bold text-slate-400">认证协议</span>
                        <Badge color="blue">OAUTH 2.1</Badge>
                    </div>
                    <div className="flex justify-between items-center pb-2">
                        <span className="text-xs font-bold text-slate-400">终端环境</span>
                        <span className="text-xs font-black opacity-60">MacOS / Chrome</span>
                    </div>
                  </div>
                  <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary-600 rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity" />
                </div>
             </div>
           </div>

           <div className="lg:col-span-2 xl:col-span-3 space-y-6">
              <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-soft h-full">
                 <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-10 border-b border-slate-50 pb-4">详细职能资料</h4>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                   <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-2 mb-2">
                        <Mail className="w-3.5 h-3.5" /> 通讯渠道
                      </label>
                      <div className="text-lg font-black text-slate-800">{selectedUser.email}</div>
                      <div className="text-xs text-slate-400 font-medium">已验证的公司域名邮箱</div>
                   </div>

                   <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-2 mb-2">
                        <Calendar className="w-3.5 h-3.5" /> 契约日期
                      </label>
                      <div className="text-lg font-black text-slate-800">{selectedUser.createdAt}</div>
                      <div className="text-xs text-slate-400 font-medium">成员身份由 Nexus 核心确认</div>
                   </div>

                   <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-2 mb-2">
                        <Shield className="w-3.5 h-3.5" /> 唯一数字标识
                      </label>
                      <div className="text-lg font-black text-primary-600 uppercase">NX-{selectedUser.id.toUpperCase()}</div>
                      <div className="text-xs text-slate-400 font-medium">不可篡改的系统内部 UUID</div>
                   </div>

                   <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-2 mb-2">
                        <Activity className="w-3.5 h-3.5" /> 系统交互状态
                      </label>
                      <div className={`text-lg font-black ${selectedUser.status === 'active' ? 'text-emerald-500' : 'text-slate-400'}`}>
                        {selectedUser.status === 'active' ? '全面接入模式' : '受限访问模式'}
                      </div>
                      <div className="text-xs text-slate-400 font-medium">当前协议握手状态: 100%</div>
                   </div>
                 </div>

                 <div className="mt-16 bg-slate-50 p-8 rounded-[32px] border border-slate-100 flex flex-col md:flex-row gap-8">
                    <div className="flex-1 space-y-4">
                       <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">最近的内容负载 (30D)</h5>
                       <div className="h-2 w-full bg-white rounded-full overflow-hidden border border-slate-200/50">
                          <motion.div initial={{ width: 0 }} animate={{ width: '74%' }} className="h-full bg-primary-500" transition={{ duration: 1.5, ease: "circOut" }} />
                       </div>
                       <div className="flex justify-between text-[11px] font-black text-slate-800">
                          <span>生产力利用率</span>
                          <span>74.2%</span>
                       </div>
                    </div>
                    <div className="flex-1 space-y-4">
                       <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">安全合规评分</h5>
                       <div className="h-2 w-full bg-white rounded-full overflow-hidden border border-slate-200/50">
                          <motion.div initial={{ width: 0 }} animate={{ width: '98%' }} className="h-full bg-emerald-500" transition={{ duration: 1.5, ease: "circOut" }} />
                       </div>
                       <div className="flex justify-between text-[11px] font-black text-emerald-600">
                          <span>风险等级: 极低</span>
                          <span>98/100</span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </motion.div>
    );
  }

  return null;
};

export default Users;

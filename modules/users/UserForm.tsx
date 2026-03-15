
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Loader2, User as UserIcon, Mail, Shield, Activity } from 'lucide-react';
import { Button } from '../../shared/components';
import { User, UserRole } from '../../shared/types';
import { DICEBEAR_VERSION } from '../../shared/api';

interface UserFormProps {
  initialData?: Partial<User>;
  onSave: (user: User) => void;
  onCancel: () => void;
  isPending: boolean;
  mode: 'create' | 'edit';
}

const UserForm: React.FC<UserFormProps> = ({ initialData, onSave, onCancel, isPending, mode }) => {
  // 更加稳健的状态初始化
  const [formData, setFormData] = useState<Partial<User>>(() => {
    if (mode === 'edit' && initialData) {
      return { ...initialData };
    }
    return {
      username: '',
      email: '',
      role: 'VIEWER' as UserRole,
      status: 'active',
      avatar: `https://api.dicebear.com/${DICEBEAR_VERSION}/avataaars/svg?seed=${Math.random().toString(36).substring(7)}`
    };
  });

  // 仅在创建模式下，根据用户名自动切换预览头像
  useEffect(() => {
    if (mode === 'create' && formData.username && formData.username.trim().length > 0) {
      const newAvatar = `https://api.dicebear.com/${DICEBEAR_VERSION}/avataaars/svg?seed=${encodeURIComponent(formData.username)}`;
      setFormData(prev => ({ ...prev, avatar: newAvatar }));
    }
  }, [formData.username, mode]);

  // Fix: Make event parameter optional to match Button's onClick signature which is () => void
  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (formData.username && formData.email) {
      onSave(formData as User);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="w-full space-y-6"
    >
      <div className="flex items-center justify-between">
         <div className="flex items-center gap-4">
           <button 
             onClick={onCancel} 
             className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-primary-500 hover:border-primary-100 shadow-soft transition-all"
           >
             <ArrowLeft className="w-5 h-5" />
           </button>
           <div>
             <h2 className="text-2xl font-black text-slate-900 tracking-tight">
               {mode === 'edit' ? '编辑账户档案' : '录入新成员'}
             </h2>
             <p className="text-slate-400 text-xs font-medium">完善资料以分配系统权限</p>
           </div>
         </div>
         <div className="flex gap-2">
           <Button variant="outline" size="md" onClick={onCancel} className="font-bold">返回列表</Button>
           <Button 
             variant="primary" 
             size="md" 
             className="gap-2 shadow-vibrant font-bold" 
             disabled={isPending || !formData.username || !formData.email}
             onClick={handleSubmit}
           >
             {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
             {mode === 'edit' ? '更新资料' : '确认创建'}
           </Button>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 左侧预览卡片 */}
        <div className="lg:col-span-4 xl:col-span-3">
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-soft flex flex-col items-center text-center sticky top-6">
            <div className="relative mb-6">
              <div className="w-32 h-32 rounded-[40px] bg-slate-50 p-1 border-2 border-primary-100 shadow-lg overflow-hidden">
                <img src={formData.avatar} className="w-full h-full rounded-[36px]" alt="Preview" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-xl shadow-md border border-slate-100 text-primary-500">
                <Shield className="w-5 h-5" />
              </div>
            </div>
            <h3 className="text-xl font-black text-slate-800">{formData.username || '新成员'}</h3>
            <p className="text-sm text-slate-400 font-medium truncate w-full">{formData.email || 'pending@nexus.system'}</p>
            
            <div className="mt-8 pt-8 border-t border-slate-50 w-full space-y-3">
               <div className="flex justify-between items-center bg-slate-50/50 p-3 rounded-xl">
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">权限等级</span>
                 <span className="text-[11px] font-black text-primary-600 px-2 py-1 bg-white border border-primary-50 rounded-md shadow-sm">{formData.role}</span>
               </div>
               <div className="flex justify-between items-center bg-slate-50/50 p-3 rounded-xl">
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">账户状态</span>
                 <span className={`text-[11px] font-black px-2 py-1 rounded-md shadow-sm ${formData.status === 'active' ? 'text-emerald-600 bg-white border-emerald-50' : 'text-slate-400 bg-white border-slate-50'}`}>
                   {formData.status === 'active' ? 'ACTIVE' : 'INACTIVE'}
                 </span>
               </div>
            </div>
          </div>
        </div>

        {/* 右侧编辑区域 */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-6">
          <form className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-soft space-y-8 h-full">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-3">
                 <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                   <UserIcon className="w-3.5 h-3.5" /> 全名 / 昵称
                 </label>
                 <input 
                   type="text" 
                   required
                   value={formData.username} 
                   onChange={e => setFormData({ ...formData, username: e.target.value })}
                   placeholder="输入姓名..."
                   className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-base font-bold text-slate-800 outline-none ring-1 ring-slate-100 focus:ring-primary-400 transition-all placeholder:text-slate-300" 
                 />
               </div>
               <div className="space-y-3">
                 <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                   <Mail className="w-3.5 h-3.5" /> 商务邮箱
                 </label>
                 <input 
                   type="email" 
                   required
                   value={formData.email} 
                   onChange={e => setFormData({ ...formData, email: e.target.value })}
                   placeholder="example@nexus.com"
                   className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-base font-bold text-slate-800 outline-none ring-1 ring-slate-100 focus:ring-primary-400 transition-all placeholder:text-slate-300" 
                 />
               </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5" /> 角色分权
                  </label>
                  <div className="relative">
                    <select 
                      value={formData.role}
                      onChange={e => setFormData({ ...formData, role: e.target.value as UserRole })}
                      className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm font-black outline-none ring-1 ring-slate-100 focus:ring-primary-400 transition-all appearance-none cursor-pointer"
                    >
                      <option value="ADMIN">超级管理员 (ADMIN)</option>
                      <option value="EDITOR">内容编辑 (EDITOR)</option>
                      <option value="VIEWER">普通访客 (VIEWER)</option>
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                       <Activity className="w-4 h-4" />
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5" /> 账号激活状态
                  </label>
                  <div className="flex gap-2 p-1.5 bg-slate-50 rounded-2xl h-[60px]">
                     {['active', 'inactive'].map(s => (
                       <button 
                         key={s}
                         type="button"
                         onClick={() => setFormData({ ...formData, status: s as any })}
                         className={`flex-1 flex items-center justify-center text-xs font-black rounded-xl transition-all ${formData.status === s ? 'bg-white shadow-sm text-primary-600' : 'text-slate-400 hover:text-slate-600'}`}
                       >
                         {s === 'active' ? '在线运行' : '锁定停用'}
                       </button>
                     ))}
                  </div>
                </div>
             </div>

             <div className="pt-8 border-t border-slate-50">
                <div className="p-5 bg-primary-50/50 rounded-2xl border border-primary-100/50 flex gap-4">
                   <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary-600 shrink-0">
                      <Shield className="w-6 h-6" />
                   </div>
                   <div className="space-y-1">
                      <h4 className="text-xs font-black text-primary-900 uppercase tracking-widest">系统安全审计</h4>
                      <p className="text-xs text-primary-700 font-medium leading-relaxed">
                        Nexus 身份验证系统会自动为新成员分配临时安全令牌。
                        请告知用户在首次登录后前往“系统设置”完善多因子验证 (MFA)。
                      </p>
                   </div>
                </div>
             </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default UserForm;

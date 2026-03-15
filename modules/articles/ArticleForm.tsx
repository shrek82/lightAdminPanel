
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { Button } from '../../shared/components';
import { Article } from '../../shared/types';

interface ArticleFormProps {
  initialData?: Partial<Article>;
  onSave: (article: Article) => void;
  onCancel: () => void;
  isPending: boolean;
  mode: 'create' | 'edit';
}

const ArticleForm: React.FC<ArticleFormProps> = ({ initialData, onSave, onCancel, isPending, mode }) => {
  const [formData, setFormData] = useState<Partial<Article>>(
    initialData || { title: '', excerpt: '', content: '', author: '管理员', category: '常规', status: 'draft' }
  );

  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
         <div className="flex items-center gap-4">
           <button onClick={onCancel} className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-slate-600 shadow-soft">
             <ArrowLeft className="w-5 h-5" />
           </button>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight">
             {mode === 'edit' ? '编辑文章' : '撰写新文章'}
           </h2>
         </div>
         <div className="flex gap-2">
           <Button variant="outline" size="md" onClick={onCancel}>取消</Button>
           <Button variant="primary" size="md" className="gap-2 shadow-vibrant" disabled={isPending} onClick={() => onSave(formData as Article)}>
             {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} 保存并发布
           </Button>
         </div>
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-soft space-y-6">
         <div className="space-y-2">
           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">文章标题</label>
           <input type="text" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-xl font-black text-slate-800 outline-none ring-1 ring-slate-100 focus:ring-primary-400 transition-all" />
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">所属分类</label>
              <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-bold outline-none ring-1 ring-slate-100 focus:ring-primary-400 transition-all">
                {['技术架构', '设计系统', '团队管理', '行业动态', '常规'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">发布状态</label>
              <div className="flex gap-2 p-1 bg-slate-50 rounded-xl">
                 {['draft', 'published'].map(s => (
                   <button key={s} onClick={() => setFormData({ ...formData, status: s as any })} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${formData.status === s ? 'bg-white shadow-sm text-primary-600' : 'text-slate-400'}`}>
                     {s === 'draft' ? '草稿' : '发布'}
                   </button>
                 ))}
              </div>
            </div>
         </div>
         <div className="space-y-2">
           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">文章摘要</label>
           <textarea rows={2} value={formData.excerpt} onChange={e => setFormData({ ...formData, excerpt: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 text-sm font-medium text-slate-600 outline-none ring-1 ring-slate-100 focus:ring-primary-400 transition-all resize-none" />
         </div>
         <div className="space-y-2">
           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">正文内容</label>
           <textarea rows={15} value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-base text-slate-800 outline-none ring-1 ring-slate-100 focus:ring-primary-400 transition-all min-h-[400px]" />
         </div>
      </div>
    </motion.div>
  );
};

export default ArticleForm;

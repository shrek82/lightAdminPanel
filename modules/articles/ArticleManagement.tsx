
import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Plus, Eye, Edit3, Trash2, Calendar, ArrowLeft, FileText } from 'lucide-react';
import { Button, Badge, Skeleton } from '../../shared/components';
import { fetchArticles, DICEBEAR_VERSION } from '../../shared/api';
import { Article } from '../../shared/types';
import ArticleForm from './ArticleForm';

const ArticleManagement: React.FC = () => {
  const queryClient = useQueryClient();
  const [view, setView] = useState<'list' | 'create' | 'edit' | 'detail'>('list');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { data: articles, isLoading } = useQuery({ queryKey: ['articles'], queryFn: fetchArticles });

  const selectedArticle = useMemo(() => articles?.find(a => a.id === selectedId), [articles, selectedId]);

  const saveMutation = useMutation({
    mutationFn: async (article: Article) => {
      await new Promise(r => setTimeout(r, 800));
      const current = articles || [];
      let next;
      if (article.id) {
        next = current.map(a => a.id === article.id ? { ...article, updatedAt: new Date().toISOString().split('T')[0] } : a);
      } else {
        const newArt = { ...article, id: Math.random().toString(36).substr(2, 9), createdAt: new Date().toISOString().split('T')[0], updatedAt: new Date().toISOString().split('T')[0] };
        next = [newArt, ...current];
      }
      localStorage.setItem('nexus_articles', JSON.stringify(next));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
      setView('list');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await new Promise(r => setTimeout(r, 500));
      const next = articles?.filter(a => a.id !== id) || [];
      localStorage.setItem('nexus_articles', JSON.stringify(next));
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['articles'] })
  });

  if (view === 'list') {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">文章管理</h1>
            <p className="text-slate-500 mt-0.5 text-sm font-medium">内容生产与分发中心</p>
          </div>
          <Button size="sm" className="gap-2" onClick={() => setView('create')}><Plus className="w-4 h-4" /> 发布文章</Button>
        </div>
        <div className="bg-white rounded-[24px] border border-slate-100 shadow-soft overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">文章标题</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">状态</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading ? [1,2].map(i => <tr key={i}><td colSpan={3} className="p-6"><Skeleton className="h-10 w-full" /></td></tr>) : 
                articles?.map(article => (
                  <tr key={article.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800">{article.title}</div>
                      <div className="text-[10px] text-slate-400 font-medium">{article.category} · {article.updatedAt}</div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge color={article.status === 'published' ? 'green' : 'gray'}>{article.status === 'published' ? '已发布' : '草稿'}</Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => { setSelectedId(article.id); setView('detail'); }} className="p-2 text-slate-400 hover:text-primary-500 hover:bg-primary-50 rounded-lg"><Eye className="w-4 h-4" /></button>
                        <button onClick={() => { setSelectedId(article.id); setView('edit'); }} className="p-2 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-lg"><Edit3 className="w-4 h-4" /></button>
                        <button onClick={() => { if(confirm('删除？')) deleteMutation.mutate(article.id); }} className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (view === 'create' || view === 'edit') {
    return (
      <ArticleForm 
        mode={view} initialData={view === 'edit' ? selectedArticle : undefined}
        onSave={(data) => saveMutation.mutate(data)} onCancel={() => setView('list')}
        isPending={saveMutation.isPending}
      />
    );
  }

  if (view === 'detail' && selectedArticle) {
    return (
      <div className="space-y-6">
        <Button variant="outline" size="sm" className="gap-2" onClick={() => setView('list')}><ArrowLeft className="w-4 h-4" /> 返回</Button>
        <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-soft">
          <h1 className="text-4xl font-black text-slate-900 mb-6">{selectedArticle.title}</h1>
          <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{selectedArticle.content}</p>
        </div>
      </div>
    );
  }

  return null;
};

export default ArticleManagement;

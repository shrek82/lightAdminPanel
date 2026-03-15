
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, Search, Filter, Image as ImageIcon, FileText, Film, 
  MoreVertical, Trash2, Download, HardDrive, Grid, List 
} from 'lucide-react';
import { Button, Badge } from '../../shared/components.tsx';
import MediaUpload from './MediaUpload';

interface MediaFile {
  id: string;
  name: string;
  type: 'image' | 'video' | 'document';
  size: string;
  date: string;
  url: string; // For images, use a placeholder or dicebear/unsplash
  dimensions?: string;
}

const MediaManagement: React.FC = () => {
  const [view, setView] = useState<'list' | 'upload'>('list');
  const [filter, setFilter] = useState<'all' | 'image' | 'video' | 'document'>('all');
  const [files, setFiles] = useState<MediaFile[]>([
    { id: '1', name: 'dashboard-preview.jpg', type: 'image', size: '2.4 MB', date: '2024-03-15', url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80', dimensions: '1920x1080' },
    { id: '2', name: 'Q1-Financial-Report.pdf', type: 'document', size: '4.8 MB', date: '2024-03-14', url: '' },
    { id: '3', name: 'product-demo-v2.mp4', type: 'video', size: '145 MB', date: '2024-03-12', url: '', dimensions: '1080p' },
    { id: '4', name: 'team-offsite-01.jpg', type: 'image', size: '3.1 MB', date: '2024-03-10', url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&q=80', dimensions: '2400x1600' },
    { id: '5', name: 'logo-brand-kit.zip', type: 'document', size: '12 MB', date: '2024-03-08', url: '' },
    { id: '6', name: 'hero-background.png', type: 'image', size: '1.2 MB', date: '2024-03-05', url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=500&q=80', dimensions: '1200x800' },
    { id: '7', name: 'user-research-data.csv', type: 'document', size: '856 KB', date: '2024-03-01', url: '' },
    { id: '8', name: 'marketing-clip.mp4', type: 'video', size: '64 MB', date: '2024-02-28', url: '', dimensions: '720p' },
  ]);

  const filteredFiles = files.filter(f => filter === 'all' || f.type === filter);

  const handleDelete = (id: string) => {
    if (confirm('确定要删除该文件吗？此操作无法撤销。')) {
      setFiles(files.filter(f => f.id !== id));
    }
  };

  const handleUploadComplete = (newFiles: MediaFile[]) => {
    setFiles(prev => [...newFiles, ...prev]);
    setView('list');
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'image': return <ImageIcon className="w-6 h-6 text-purple-500" />;
      case 'video': return <Film className="w-6 h-6 text-rose-500" />;
      default: return <FileText className="w-6 h-6 text-blue-500" />;
    }
  };

  if (view === 'upload') {
    return <MediaUpload onCancel={() => setView('list')} onComplete={handleUploadComplete} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">媒体资源库</h1>
          <p className="text-slate-500 mt-0.5 text-sm font-medium">统一管理全站图片、视频与文档资产</p>
        </div>
        <div className="flex gap-2">
           <div className="relative group hidden sm:block">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
              <input className="bg-white border border-slate-100 rounded-xl pl-10 pr-5 py-2 text-xs w-56 focus:ring-1 focus:ring-primary-100 outline-none transition-all font-medium shadow-soft" placeholder="搜索文件名..." />
            </div>
          <Button 
            variant="primary" 
            size="sm" 
            className="gap-2 font-bold shadow-vibrant"
            onClick={() => setView('upload')}
          >
            <Upload className="w-4 h-4" /> 上传文件
          </Button>
        </div>
      </div>

      {/* Storage Stats */}
      <div className="w-full">
         <div className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-soft flex flex-col justify-center">
            <div className="flex justify-between items-end mb-3">
               <div>
                  <h4 className="text-sm font-black text-slate-800 flex items-center gap-2">
                     <HardDrive className="w-4 h-4 text-slate-400" /> 云存储空间
                  </h4>
                  <p className="text-xs text-slate-400 font-medium mt-1">总容量 1TB，已使用 45%</p>
               </div>
               <span className="text-2xl font-black text-slate-800">460.8 <span className="text-sm text-slate-400">GB</span></span>
            </div>
            <div className="h-3 w-full bg-slate-50 rounded-full overflow-hidden flex">
               <div className="h-full bg-purple-500 w-[30%]" />
               <div className="h-full bg-rose-500 w-[10%]" />
               <div className="h-full bg-blue-500 w-[5%]" />
            </div>
            <div className="flex gap-4 mt-4">
               <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase">
                  <div className="w-2 h-2 rounded-full bg-purple-500" /> 图片 (30%)
               </div>
               <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase">
                  <div className="w-2 h-2 rounded-full bg-rose-500" /> 视频 (10%)
               </div>
               <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase">
                  <div className="w-2 h-2 rounded-full bg-blue-500" /> 文档 (5%)
               </div>
            </div>
         </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {[
          { id: 'all', label: '全部文件' },
          { id: 'image', label: '图片资源' },
          { id: 'video', label: '视频' },
          { id: 'document', label: '文档' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              filter === tab.id 
                ? 'bg-slate-800 text-white shadow-md' 
                : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Files Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
         <AnimatePresence mode="popLayout">
            {filteredFiles.map((file, i) => (
               <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                  key={file.id}
                  className="group bg-white rounded-2xl border border-slate-100 shadow-soft overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
               >
                  <div className="aspect-square bg-slate-50 relative overflow-hidden flex items-center justify-center p-4">
                     {file.type === 'image' ? (
                        <img src={file.url} alt={file.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                     ) : (
                        <div className="scale-150 opacity-50 grayscale group-hover:grayscale-0 group-hover:scale-125 transition-all duration-300">
                           {getIcon(file.type)}
                        </div>
                     )}
                     
                     {/* Overlay Actions */}
                     <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                        <button className="p-2 bg-white/90 rounded-xl hover:bg-white text-slate-800 shadow-sm transition-transform hover:scale-110">
                           <Download className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(file.id)} className="p-2 bg-white/90 rounded-xl hover:bg-rose-50 text-rose-500 hover:text-rose-600 shadow-sm transition-transform hover:scale-110">
                           <Trash2 className="w-4 h-4" />
                        </button>
                     </div>
                     
                     {/* Type Badge */}
                     <div className="absolute top-3 left-3">
                        <span className={`text-[10px] font-black px-2 py-1 rounded-md text-white shadow-sm uppercase ${
                           file.type === 'image' ? 'bg-purple-500/80' : 
                           file.type === 'video' ? 'bg-rose-500/80' : 'bg-blue-500/80'
                        } backdrop-blur-sm`}>
                           {file.dimensions || file.type}
                        </span>
                     </div>
                  </div>
                  
                  <div className="p-4">
                     <h5 className="text-xs font-bold text-slate-800 truncate mb-1" title={file.name}>{file.name}</h5>
                     <div className="flex justify-between items-center text-[10px] font-medium text-slate-400">
                        <span>{file.size}</span>
                        <span>{file.date}</span>
                     </div>
                  </div>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </div>
  );
};

export default MediaManagement;


import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, CloudUpload, X, File, Image as ImageIcon, Film, 
  FileText, CheckCircle2, AlertCircle, Loader2 
} from 'lucide-react';
import { Button } from '../../shared/components';

interface MediaUploadProps {
  onCancel: () => void;
  onComplete: (files: any[]) => void;
}

interface UploadFile {
  id: string;
  file: File;
  preview: string;
  title: string;
  description: string;
  progress: number;
  status: 'pending' | 'uploading' | 'success' | 'error';
}

const MediaUpload: React.FC<MediaUploadProps> = ({ onCancel, onComplete }) => {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 清理对象 URL 以防内存泄漏
  useEffect(() => {
    return () => {
      files.forEach(f => {
        if (f.preview) URL.revokeObjectURL(f.preview);
      });
    };
  }, []);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation(); setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation(); setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation(); setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFiles(Array.from(e.dataTransfer.files));
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(Array.from(e.target.files));
    }
    // 重置 input value 以便允许重复选择同一文件
    if (e.target) e.target.value = '';
  };

  const addFiles = (newFiles: File[]) => {
    const uploadFiles: UploadFile[] = newFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : '',
      title: file.name.split('.').slice(0, -1).join('.') || file.name,
      description: '',
      progress: 0,
      status: 'pending'
    }));
    setFiles(prev => [...prev, ...uploadFiles]);
  };

  const updateFile = (id: string, field: 'title' | 'description', value: string) => {
     setFiles(prev => prev.map(f => f.id === id ? { ...f, [field]: value } : f));
  };

  const removeFile = (id: string) => {
    setFiles(prev => {
      const file = prev.find(f => f.id === id);
      if (file?.preview) URL.revokeObjectURL(file.preview);
      return prev.filter(f => f.id !== id);
    });
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <ImageIcon className="w-8 h-8 text-purple-500" />;
    if (type.startsWith('video/')) return <Film className="w-8 h-8 text-rose-500" />;
    return <FileText className="w-8 h-8 text-blue-500" />;
  };

  const startUpload = async () => {
    setIsUploading(true);
    const totalFiles = files.length;
    const completedFiles: any[] = [];

    for (let i = 0; i < totalFiles; i++) {
      const file = files[i];
      setFiles(prev => prev.map((f, index) => index === i ? { ...f, status: 'uploading' } : f));
      
      // 模拟上传进度
      for (let p = 0; p <= 100; p += 20) {
        await new Promise(r => setTimeout(r, 100));
        setFiles(prev => prev.map((f, index) => index === i ? { ...f, progress: p } : f));
      }

      setFiles(prev => prev.map((f, index) => index === i ? { ...f, status: 'success' } : f));
      
      completedFiles.push({
        id: file.id,
        name: file.title || file.file.name, // 使用编辑后的标题
        description: file.description, // 虽然列表页可能不展示，但数据已保存
        type: file.file.type.split('/')[0] === 'image' ? 'image' : file.file.type.split('/')[0] === 'video' ? 'video' : 'document',
        size: formatSize(file.file.size),
        date: new Date().toISOString().split('T')[0],
        url: file.preview || '', 
        dimensions: 'Unknown'
      });
    }

    setIsUploading(false);
    setTimeout(() => {
      onComplete(completedFiles);
    }, 500);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* 顶部导航 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onCancel} className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-slate-600 shadow-soft transition-all" disabled={isUploading}>
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">资源上传与编辑</h1>
            <p className="text-slate-500 mt-0.5 text-sm font-medium">编辑标题和简介，完善资源元数据</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="md" onClick={onCancel} disabled={isUploading}>取消</Button>
          <Button variant="primary" size="md" className="gap-2 shadow-vibrant" onClick={startUpload} disabled={files.length === 0 || isUploading}>
            {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CloudUpload className="w-4 h-4" />}
            {isUploading ? '正在处理...' : '确认发布'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧主区域：显示空状态或编辑列表 */}
        <div className="lg:col-span-2 space-y-6">
          {files.length === 0 ? (
            <div 
              className={`border-3 border-dashed rounded-[32px] p-10 flex flex-col items-center justify-center text-center transition-all duration-300 min-h-[400px] cursor-pointer
                ${isDragging ? 'border-primary-500 bg-primary-50/50 scale-[1.01]' : 'border-slate-200 bg-white hover:border-primary-300 hover:bg-slate-50'}`}
              onDragEnter={handleDragEnter} onDragOver={handleDragEnter} onDragLeave={handleDragLeave} onDrop={handleDrop} onClick={() => fileInputRef.current?.click()}
            >
              <input type="file" ref={fileInputRef} className="hidden" multiple onChange={handleFileSelect} />
              <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-6 transition-colors ${isDragging ? 'bg-primary-100 text-primary-600' : 'bg-slate-100 text-slate-400'}`}>
                 <CloudUpload className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-slate-800 mb-2">点击或拖拽文件至此</h3>
              <p className="text-slate-400 text-sm font-medium max-w-xs leading-relaxed">支持 JPG, PNG, MP4, PDF 等。<br />单文件最大支持 500MB。</p>
            </div>
          ) : (
             <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                   {files.map((file) => (
                      <motion.div 
                        layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} key={file.id} 
                        className="bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm relative group overflow-hidden"
                      >
                         {/* 底部进度条 */}
                         {file.status === 'uploading' && (
                            <div className="absolute bottom-0 left-0 h-1 bg-primary-500 transition-all duration-300" style={{ width: `${file.progress}%` }} />
                         )}
                         
                         <div className="flex gap-5">
                            {/* 缩略图区域 */}
                            <div className="w-24 h-24 shrink-0 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center overflow-hidden">
                               {file.preview ? (
                                  <img src={file.preview} alt="preview" className="w-full h-full object-cover" />
                               ) : (
                                  getFileIcon(file.file.type)
                               )}
                            </div>
                            
                            {/* 编辑区域 */}
                            <div className="flex-1 space-y-3 min-w-0">
                               <div className="flex justify-between items-start gap-4">
                                  <div className="space-y-1 flex-1">
                                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">资源标题</label>
                                     <input 
                                        type="text" value={file.title} 
                                        onChange={(e) => updateFile(file.id, 'title', e.target.value)}
                                        className="w-full bg-slate-50 border-none rounded-lg px-3 py-2 text-sm font-bold text-slate-800 focus:ring-1 focus:ring-primary-500 outline-none transition-all placeholder:text-slate-300"
                                        placeholder="输入标题..."
                                        disabled={isUploading}
                                     />
                                  </div>
                                  <button onClick={() => removeFile(file.id)} disabled={isUploading} className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors">
                                     <X className="w-5 h-5" />
                                  </button>
                               </div>
                               <div className="space-y-1">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">简介描述</label>
                                  <textarea 
                                     value={file.description}
                                     onChange={(e) => updateFile(file.id, 'description', e.target.value)}
                                     rows={2}
                                     className="w-full bg-slate-50 border-none rounded-lg px-3 py-2 text-xs font-medium text-slate-600 focus:ring-1 focus:ring-primary-500 outline-none transition-all resize-none placeholder:text-slate-300"
                                     placeholder="添加描述..."
                                     disabled={isUploading}
                                  />
                               </div>
                            </div>
                         </div>
                         <div className="mt-3 flex items-center gap-3 text-[10px] font-bold text-slate-400 pl-[116px]">
                            <span>{formatSize(file.file.size)}</span>
                            {file.status === 'uploading' && <span className="text-primary-500">上传中 {file.progress}%</span>}
                            {file.status === 'success' && <span className="text-emerald-500 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> 上传成功</span>}
                         </div>
                      </motion.div>
                   ))}
                </AnimatePresence>
             </div>
          )}
        </div>

        {/* 右侧边栏：统计与添加 */}
        <div className="lg:col-span-1 space-y-6">
           {files.length > 0 && (
             <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-soft sticky top-6">
                 <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4">上传清单</h3>
                 <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                       <span className="text-slate-500 font-bold">文件数量</span>
                       <span className="font-black text-slate-800">{files.length}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                       <span className="text-slate-500 font-bold">总大小</span>
                       <span className="font-black text-slate-800">{formatSize(files.reduce((acc, f) => acc + f.file.size, 0))}</span>
                    </div>
                    
                    <div className="pt-4 border-t border-slate-50">
                       <div 
                         className="border-2 border-dashed border-slate-200 hover:border-primary-400 hover:bg-primary-50 rounded-2xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all group"
                         onDragEnter={handleDragEnter} onDragOver={handleDragEnter} onDragLeave={handleDragLeave} onDrop={handleDrop} onClick={() => fileInputRef.current?.click()}
                       >
                          <CloudUpload className="w-6 h-6 text-slate-300 group-hover:text-primary-500 mb-2 transition-colors" />
                          <span className="text-xs font-bold text-slate-400 group-hover:text-primary-600">添加更多文件</span>
                       </div>
                    </div>
                 </div>
             </motion.div>
           )}
           
           {files.length === 0 && (
              <div className="bg-indigo-50 p-6 rounded-[32px] border border-indigo-100 text-indigo-900/80 text-sm font-medium leading-relaxed">
                 <h4 className="font-black text-indigo-900 mb-2 flex items-center gap-2"><AlertCircle className="w-4 h-4" /> 提示</h4>
                 <p>您可以一次性拖入多个文件。图片会自动生成预览，支持在上传前对文件名和描述进行批量编辑。</p>
              </div>
           )}
        </div>
      </div>
    </motion.div>
  );
};

export default MediaUpload;

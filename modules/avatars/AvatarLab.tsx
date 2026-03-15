
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wand2, Sparkles, Loader2, RotateCcw, Download, Copy } from 'lucide-react';
import JSZip from 'jszip';
import { Button } from '../../shared/components';
import { AVATAR_STYLES, DICEBEAR_VERSION } from '../../shared/api';

const AvatarLab: React.FC = () => {
  const [config, setConfig] = useState({
    style: 'avataaars',
    count: 60,
    prefix: 'nexus'
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [items, setItems] = useState<string[]>([]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const timestamp = Date.now();
      const newItems = Array.from({ length: config.count }, (_, i) => {
        return `https://api.dicebear.com/${DICEBEAR_VERSION}/${config.style}/svg?seed=${config.prefix}-${i}-${timestamp}`;
      });
      setItems(newItems);
      setIsGenerating(false);
    }, 600);
  };

  const handleDownload = async () => {
    if (items.length === 0) return;
    setIsGenerating(true);
    setDownloadProgress(0);
    const zip = new JSZip();
    const folder = zip.folder(`Nexus-AvatarLab-${config.style}`);
    
    try {
      const batchSize = 10;
      for (let i = 0; i < items.length; i += batchSize) {
        const batch = items.slice(i, i + batchSize);
        await Promise.all(batch.map(async (url, idx) => {
          try {
            const response = await fetch(url);
            if (response.ok) {
              const svgText = await response.text();
              folder?.file(`avatar-${i + idx}.svg`, svgText);
            }
          } catch (err) {}
        }));
        setDownloadProgress(Math.min(i + batchSize, items.length));
      }
      const content = await zip.generateAsync({ type: 'blob' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(content);
      link.download = `AvatarLab-${config.style}.zip`;
      link.click();
      URL.revokeObjectURL(link.href);
    } catch (e) {
      alert('下载出错');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Wand2 className="w-7 h-7 text-primary-500" />
            头像实验室
          </h1>
          <p className="text-slate-500 mt-0.5 text-sm font-medium">高性能批量生产引擎，为您的用户提供海量视觉方案</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setItems([])} className="gap-2 font-bold shadow-soft">
          <RotateCcw className="w-4 h-4" /> 重置
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-soft space-y-5 sticky top-20">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">选择风格</label>
              <select 
                value={config.style}
                onChange={(e) => setConfig({...config, style: e.target.value})}
                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-bold outline-none ring-1 ring-slate-100 focus:ring-primary-400 transition-all"
              >
                {AVATAR_STYLES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">生成数量</label>
                <span className="text-xs font-black text-primary-500">{config.count}</span>
              </div>
              <input 
                type="range" min="10" max="200" step="10"
                value={config.count} 
                onChange={(e) => setConfig({...config, count: parseInt(e.target.value)})}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Seed 前缀</label>
              <input 
                type="text" 
                value={config.prefix}
                onChange={(e) => setConfig({...config, prefix: e.target.value})}
                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-bold outline-none ring-1 ring-slate-100 focus:ring-primary-400 transition-all"
                placeholder="例如: nexus-user"
              />
            </div>

            <Button 
              className="w-full py-4 !rounded-2xl gap-2 text-base font-black shadow-vibrant" 
              onClick={handleGenerate}
              disabled={isGenerating}
            >
              {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              开始生成
            </Button>
            
            {items.length > 0 && (
              <Button 
                variant="secondary"
                className="w-full py-4 !rounded-2xl gap-2 text-base font-black shadow-lg" 
                onClick={handleDownload}
                disabled={isGenerating}
              >
                <Download className="w-5 h-5" />
                {isGenerating ? `打包中 ${downloadProgress}` : '打包下载 (ZIP)'}
              </Button>
            )}
          </div>
        </div>

        <div className="lg:col-span-3">
          {items.length === 0 ? (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center bg-white rounded-[32px] border border-dashed border-slate-200">
               <Wand2 className="w-16 h-16 text-slate-100 mb-6" />
               <h3 className="text-xl font-black text-slate-800">渲染预览区</h3>
               <p className="text-slate-400 text-sm mt-3 max-w-xs text-center font-medium leading-relaxed">配置参数后，Nexus 高性能渲染引擎将为您即时生成数百个高清头像。</p>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3">
              <AnimatePresence>
                {items.map((url, i) => (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: Math.min(i * 0.005, 0.5) }}
                    key={`${url}-${i}`} 
                    className="bg-white p-1.5 rounded-2xl border border-slate-100 shadow-soft hover:shadow-lg hover:-translate-y-1 transition-all group relative overflow-hidden"
                  >
                    <img src={url} className="w-full aspect-square rounded-xl bg-slate-50" loading="lazy" />
                    <button 
                      onClick={() => navigator.clipboard.writeText(url)}
                      className="absolute inset-0 bg-primary-600/60 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-2xl transition-all text-white backdrop-blur-sm"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AvatarLab;

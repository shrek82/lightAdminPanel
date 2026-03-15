
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Copy, Sparkles, Wand2 } from 'lucide-react';
import { Button } from '../../shared/components';
import { AVATAR_STYLES, DICEBEAR_VERSION } from '../../shared/api';

const AvatarGallery: React.FC<{ onNavigateToLab: () => void }> = ({ onNavigateToLab }) => {
  const [selectedStyle, setSelectedStyle] = useState('avataaars');
  const [randomKey, setRandomKey] = useState(0);

  const seeds = useMemo(() => {
    return Array.from({ length: 48 }, (_, i) => `Seed-${i + 1}-${randomKey}`);
  }, [randomKey]);

  const copyUrl = (seed: string) => {
    const url = `https://api.dicebear.com/${DICEBEAR_VERSION}/${selectedStyle}/svg?seed=${seed}`;
    navigator.clipboard.writeText(url);
    // 这里可以加一个简单的 Toast 通知
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Sparkles className="w-7 h-7 text-primary-500" />
            艺术头像库
          </h1>
          <p className="text-slate-500 mt-0.5 font-medium text-sm">选择不同的艺术风格，探索无限可能</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="!rounded-xl gap-2 !bg-indigo-50 !border-indigo-100 !text-indigo-600 font-bold" onClick={onNavigateToLab}>
            <Wand2 className="w-4 h-4" /> 进入实验室
          </Button>
          <Button variant="outline" size="sm" className="!rounded-xl gap-2 font-bold shadow-soft" onClick={() => setRandomKey(k => k + 1)}>
            <RefreshCw className="w-4 h-4" /> 刷新种子
          </Button>
        </div>
      </div>

      <div className="bg-white/50 p-4 rounded-[24px] border border-slate-100 shadow-soft backdrop-blur-sm overflow-hidden">
        <div className="flex flex-wrap gap-2.5">
          {AVATAR_STYLES.map(style => (
            <button
              key={style.id}
              onClick={() => setSelectedStyle(style.id)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${selectedStyle === style.id ? 'bg-primary-500 text-white shadow-vibrant scale-105' : 'text-slate-500 hover:bg-white hover:text-slate-800'}`}
            >
              {style.name}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-3">
        <AnimatePresence mode="popLayout">
          {seeds.map((seed, i) => (
            <motion.div
              key={`${selectedStyle}-${seed}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: Math.min(i * 0.005, 0.4) }}
              className="group bg-white p-2 rounded-2xl border border-slate-100 shadow-soft hover:shadow-lg transition-all relative overflow-hidden"
            >
              <div className="w-full aspect-square rounded-xl bg-slate-50 p-0.5 group-hover:scale-105 transition-transform duration-500">
                <img src={`https://api.dicebear.com/${DICEBEAR_VERSION}/${selectedStyle}/svg?seed=${seed}`} className="w-full h-full rounded-xl" loading="lazy" />
              </div>
              <button 
                className="absolute top-1.5 right-1.5 p-1.5 bg-white/90 shadow-sm text-slate-400 hover:text-primary-500 rounded-lg opacity-0 group-hover:opacity-100 transition-all border border-slate-50 backdrop-blur-md"
                onClick={() => copyUrl(seed)}
              >
                <Copy className="w-3 h-3" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default AvatarGallery;

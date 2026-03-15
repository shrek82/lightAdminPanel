
import React, { useState, useMemo, Suspense, createContext, useContext } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Activity, FileText, Users as UsersIcon, Image as ImageIcon, Wand2, 
  Puzzle, Palette, Settings, LogOut, Menu, ChevronRight, Bell, ShieldCheck, Loader2,
  Briefcase, Film
} from 'lucide-react';

import { User } from './shared/types.ts';

// 按需加载模块 - 添加 .tsx 后缀确保在浏览器 ESM 环境中正确解析
const Dashboard = React.lazy(() => import('./modules/dashboard/Dashboard.tsx'));
const Workbench = React.lazy(() => import('./modules/workbench/Workbench.tsx'));
const SystemMonitoring = React.lazy(() => import('./modules/monitoring/Monitoring.tsx'));
const ArticleManagement = React.lazy(() => import('./modules/articles/ArticleManagement.tsx'));
const MediaManagement = React.lazy(() => import('./modules/media/MediaManagement.tsx'));
const UserManagement = React.lazy(() => import('./modules/users/Users.tsx'));
const AvatarGallery = React.lazy(() => import('./modules/avatars/AvatarGallery.tsx'));
const AvatarLab = React.lazy(() => import('./modules/avatars/AvatarLab.tsx'));

// 上下文定义
const NavigationContext = createContext<{ activeTab: string; setActiveTab: (tab: string) => void } | null>(null);

const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) throw new Error('NavigationProvider missing');
  return context;
};

const queryClient = new QueryClient();

// 侧边栏菜单配置
const MENU_ITEMS = [
  { id: 'dashboard', label: '总览面板', icon: LayoutDashboard },
  { id: 'workbench', label: '个人工作台', icon: Briefcase },
  { id: 'monitoring', label: '系统监控', icon: Activity },
  { id: 'articles', label: '文章管理', icon: FileText },
  { id: 'media', label: '媒体管理', icon: Film },
  { id: 'users', label: '用户管理', icon: UsersIcon },
  { id: 'avatars', label: '头像画廊', icon: ImageIcon },
  { id: 'avatar-generator', label: '实验室', icon: Wand2 },
  { id: 'plugins', label: '插件扩展', icon: Puzzle },
  { id: 'design', label: '设计系统', icon: Palette },
  { id: 'settings', label: '系统设置', icon: Settings },
];

const Layout: React.FC = () => {
  const { activeTab, setActiveTab } = useNavigation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const activeItem = useMemo(() => MENU_ITEMS.find(i => i.id === activeTab), [activeTab]);

  return (
    <div className="flex h-screen w-full bg-[#fcfdfe] overflow-hidden text-slate-900">
      <motion.aside 
        animate={{ width: sidebarOpen ? 210 : 64 }} 
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="glass-effect border-r border-slate-100 flex flex-col z-50 h-full shadow-xl shrink-0"
      >
        <div className="p-4 mb-2 flex items-center gap-3 h-16 shrink-0">
          <div className="w-9 h-9 bg-gradient-to-tr from-primary-600 to-indigo-400 rounded-lg flex items-center justify-center shadow-vibrant shrink-0">
            <ShieldCheck className="text-white w-5 h-5" />
          </div>
          {sidebarOpen && <span className="text-lg font-black tracking-tight text-slate-900 truncate">Nexus</span>}
        </div>
        
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto custom-scrollbar">
          {MENU_ITEMS.map((item) => (
            <button 
              key={item.id} 
              onClick={() => setActiveTab(item.id)} 
              className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-all relative group ${
                activeTab === item.id 
                  ? 'text-primary-600 bg-primary-50/50 font-bold' 
                  : 'text-slate-500 hover:bg-slate-50/80 hover:text-slate-800'
              }`}
            >
              <item.icon className={`w-5 h-5 shrink-0 ${activeTab === item.id ? 'scale-110' : ''}`} />
              {sidebarOpen && <span className="text-sm truncate">{item.label}</span>}
              {activeTab === item.id && (
                <motion.div layoutId="nav-glow" className="absolute inset-0 bg-primary-100/10 rounded-xl -z-10 border border-primary-100/20" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-slate-50 shrink-0">
          <button className="w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-rose-500 hover:bg-rose-50 font-bold text-sm transition-colors truncate">
            <LogOut className="w-5 h-5 shrink-0" /> {sidebarOpen && <span>退出系统</span>}
          </button>
        </div>
      </motion.aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 glass-effect border-b border-slate-100 px-6 flex items-center justify-between z-40 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2.5 text-slate-500 hover:bg-slate-50 rounded-lg border border-slate-100 transition-colors">
              <Menu className="w-4.5 h-4.5" />
            </button>
            <div className="hidden md:flex items-center gap-2 text-xs font-bold text-slate-300">
               <span className="uppercase tracking-widest">Nexus</span>
               <ChevronRight className="w-3.5 h-3.5" />
               <span className="text-primary-500 uppercase tracking-widest">{activeItem?.label || 'Workbench'}</span>
            </div>
          </div>
          <div className="flex items-center gap-5">
             <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
               <Bell className="w-5 h-5" />
               <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
             </button>
             <div className="flex items-center gap-3 pl-3 border-l border-slate-100">
               <div className="text-right hidden sm:block">
                 <div className="text-xs font-black text-slate-800 leading-none">Admin Felix</div>
                 <div className="text-[10px] text-primary-500 font-bold uppercase tracking-widest mt-1">Superuser</div>
               </div>
               <div className="w-9 h-9 rounded-lg bg-slate-100 p-0.5 border border-slate-200 shadow-sm overflow-hidden">
                 <img src="https://api.dicebear.com/9.x/avataaars/svg?seed=Felix" className="w-full h-full rounded-md" />
               </div>
             </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto px-6 py-8 bg-[#f8fafc]/30">
          <Suspense fallback={<div className="flex items-center justify-center h-full"><Loader2 className="animate-spin text-primary-500 w-10 h-10" /></div>}>
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeTab} 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -10 }} 
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="w-full h-full"
              >
                {activeTab === 'dashboard' && <Dashboard />}
                {activeTab === 'workbench' && <Workbench />}
                {activeTab === 'monitoring' && <SystemMonitoring />}
                {activeTab === 'articles' && <ArticleManagement />}
                {activeTab === 'media' && <MediaManagement />}
                {activeTab === 'users' && <UserManagement />}
                {activeTab === 'avatars' && <AvatarGallery onNavigateToLab={() => setActiveTab('avatar-generator')} />}
                {activeTab === 'avatar-generator' && <AvatarLab />}
                {['design', 'plugins', 'settings'].includes(activeTab) && (
                  <div className="flex flex-col items-center justify-center py-32 bg-white rounded-[40px] border border-dashed border-slate-200 w-full">
                     <div className="p-6 bg-slate-50 rounded-full mb-6">
                       <ShieldCheck className="w-12 h-12 text-slate-200" />
                     </div>
                     <h3 className="text-2xl font-black text-slate-800 tracking-tight">{activeTab.toUpperCase()} 模块开发中</h3>
                     <p className="text-slate-400 mt-2 text-sm font-medium">核心团队正在通过 AI 引擎优化该功能模块</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </Suspense>
        </section>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  return (
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <NavigationContext.Provider value={{ activeTab, setActiveTab }}>
          <Layout />
        </NavigationContext.Provider>
      </QueryClientProvider>
    </React.StrictMode>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}

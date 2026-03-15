
import { User, Article } from './types';

export const DICEBEAR_VERSION = '9.x';

export const AVATAR_STYLES = [
  { id: 'avataaars', name: '人物' },
  { id: 'bottts', name: '机器人' },
  { id: 'pixel-art', name: '像素' },
  { id: 'lorelei', name: '手绘' },
  { id: 'micah', name: '插画' },
  { id: 'miniavs', name: '迷你' },
  { id: 'open-peeps', name: '街头' },
  { id: 'personas', name: '极简' },
  { id: 'big-smile', name: '大笑' },
  { id: 'croodles', name: '涂鸦' },
  { id: 'fun-emoji', name: '表情' },
  { id: 'icons', name: '图标' },
  { id: 'identicon', name: '矩阵' },
  { id: 'initials', name: '字母' },
  { id: 'shapes', name: '几何' }
];

const INITIAL_ARTICLES: Article[] = [
  { id: '1', title: '现代微服务架构深度解析', excerpt: '探讨在云原生时代，微服务如何助力企业实现快速迭代与伸缩...', content: '微服务架构内容...', author: '张晓明', status: 'published', category: '技术架构', createdAt: '2024-03-15', updatedAt: '2024-03-15' },
  { id: '2', title: 'Nexus 设计系统 v2.5 发布说明', excerpt: '全新升级的视觉语言...', content: '设计系统更新内容...', author: '管理员', status: 'published', category: '设计系统', createdAt: '2024-03-10', updatedAt: '2024-03-12' },
  { id: '3', title: '高效远程办公团队的十个习惯', excerpt: '随着全球办公模式的转变...', content: '习惯内容...', author: '李华', status: 'draft', category: '团队管理', createdAt: '2024-03-05', updatedAt: '2024-03-05' },
];

export const fetchUsers = async (): Promise<User[]> => {
  await new Promise(r => setTimeout(r, 800));
  return [
    { id: '1', username: '张晓明', email: 'xm.zhang@nexus.com', role: 'ADMIN', status: 'active', avatar: `https://api.dicebear.com/${DICEBEAR_VERSION}/avataaars/svg?seed=Felix`, createdAt: '2023-10-01' },
    { id: '2', username: '李华', email: 'h.li@nexus.com', role: 'EDITOR', status: 'active', avatar: `https://api.dicebear.com/${DICEBEAR_VERSION}/avataaars/svg?seed=Aria`, createdAt: '2023-11-15' },
    { id: '3', username: '王强', email: 'q.wang@nexus.com', role: 'VIEWER', status: 'inactive', avatar: `https://api.dicebear.com/${DICEBEAR_VERSION}/avataaars/svg?seed=Jack`, createdAt: '2023-12-05' },
    { id: '4', username: '陈芳', email: 'f.chen@nexus.com', role: 'EDITOR', status: 'active', avatar: `https://api.dicebear.com/${DICEBEAR_VERSION}/avataaars/svg?seed=Molly`, createdAt: '2024-01-20' },
    { id: '5', username: '赵敏', email: 'm.zhao@nexus.com', role: 'EDITOR', status: 'active', avatar: `https://api.dicebear.com/${DICEBEAR_VERSION}/avataaars/svg?seed=Sasha`, createdAt: '2024-02-10' },
  ];
};

export const fetchArticles = async (): Promise<Article[]> => {
  await new Promise(r => setTimeout(r, 600));
  const stored = localStorage.getItem('nexus_articles');
  return stored ? JSON.parse(stored) : INITIAL_ARTICLES;
};


import React from 'react';
import { motion } from 'framer-motion';

export const Button: React.FC<{
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit';
}> = ({ children, variant = 'primary', size = 'md', className = '', type = 'button', ...props }) => {
  const base = "inline-flex items-center justify-center rounded-lg font-medium transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none";
  const variants = {
    primary: "bg-primary-500 text-white hover:bg-primary-600 shadow-vibrant",
    secondary: "bg-emerald-500 text-white hover:bg-emerald-600",
    outline: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
    ghost: "text-slate-600 hover:bg-slate-100",
    danger: "bg-rose-500 text-white hover:bg-rose-600",
  };
  const sizes = { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2 text-sm", lg: "px-6 py-3 text-base" };
  return <button type={type} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>{children}</button>;
};

export const Badge: React.FC<{ children: React.ReactNode; color?: 'blue' | 'green' | 'red' | 'gray' | 'yellow' }> = ({ children, color = 'gray' }) => {
  const colors = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    green: "bg-emerald-50 text-emerald-600 border-emerald-100",
    red: "bg-rose-50 text-rose-600 border-rose-100",
    gray: "bg-slate-50 text-slate-600 border-slate-100",
    yellow: "bg-amber-50 text-amber-600 border-amber-100",
  };
  return <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${colors[color]}`}>{children}</span>;
};

export const Skeleton: React.FC<{ className?: string }> = ({ className = "" }) => <div className={`animate-pulse bg-slate-200 rounded ${className}`} />;

export const TrendChart: React.FC<{ color?: string, points?: string }> = ({ color = "#6366f1", points = "0,80 50,40 100,60 150,20 200,50 250,10 300,45 350,30 400,70" }) => {
  const areaPoints = `0,100 ${points} 400,100`;
  return (
    <div className="relative h-24 w-full mt-3 overflow-hidden rounded-xl">
      <svg viewBox="0 0 400 100" className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`chartGradient-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.polyline initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }} fill="none" stroke={color} strokeWidth="3" points={points} />
        <motion.polygon initial={{ opacity: 0 }} animate={{ opacity: 1 }} fill={`url(#chartGradient-${color.replace('#','')})`} points={areaPoints} />
      </svg>
    </div>
  );
};

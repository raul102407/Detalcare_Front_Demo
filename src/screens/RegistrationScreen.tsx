import { User, ClipboardList, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export default function RegistrationScreen() {
  const [step, setStep] = useState(1);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);

  const toggleCondition = (id: string) => {
    setSelectedConditions(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const conditions = [
    { id: 'pain', label: '牙疼' },
    { id: 'cavity', label: '蛀牙/补牙' },
    { id: 'braces', label: '牙齿矫正' },
    { id: 'scaling', label: '洗牙' },
    { id: 'implant', label: '种植牙' },
    { id: 'bleeding', label: '牙龈出血' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-32 px-4 pt-4"
    >
      {/* Step Indicator */}
      <div className="mb-8 px-4">
        <div className="flex items-center justify-between relative px-2">
          <div className="absolute top-5 left-0 w-full h-[2px] bg-surface-container-high z-0"></div>
          <div 
            className="absolute top-5 left-0 h-[2px] bg-primary z-0 transition-all duration-500" 
            style={{ width: step === 1 ? '50%' : '100%' }}
          ></div>
          
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-500 shadow-md",
              step >= 1 ? "bg-primary text-white" : "bg-surface-container-high text-on-surface-variant"
            )}>
              <User className="w-5 h-5" />
            </div>
            <span className={cn("text-[11px] font-bold", step >= 1 ? "text-primary" : "text-on-surface-variant")}>基本信息</span>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className={cn(
              "w-10 h-10 rounded-full border-2 border-white flex items-center justify-center transition-colors duration-500",
              step >= 2 ? "bg-primary text-white shadow-md" : "bg-surface-container-high text-on-surface-variant"
            )}>
              <ClipboardList className="w-5 h-5" />
            </div>
            <span className={cn("text-[11px] font-bold", step >= 2 ? "text-primary" : "text-on-surface-variant")}>牙齿状况</span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Section 1: Basic Info */}
        <div className="bento-card p-4 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center">
              <User className="text-primary w-5 h-5" />
            </div>
            <h2 className="font-bold text-base">基本信息</h2>
          </div>
          
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">姓名</label>
              <input className="w-full px-4 py-2.5 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-surface-bright text-sm" placeholder="请输入您的姓名" type="text" />
            </div>
            
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">手机号</label>
              <div className="flex gap-2">
                <input className="flex-1 px-4 py-2.5 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-surface-bright text-sm" placeholder="请输入手机号" type="tel" />
                <button className="px-4 py-2.5 bg-surface-container-high text-primary text-xs font-bold rounded-lg active:scale-95 transition-transform">获取验证码</button>
              </div>
            </div>
            
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">验证码</label>
              <input className="w-full px-4 py-2.5 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-surface-bright text-sm" placeholder="请输入 6 位验证码" type="text" />
            </div>
            
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">年龄</label>
              <input className="w-full px-4 py-2.5 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-surface-bright text-sm" placeholder="请输入您的年龄" type="number" />
            </div>
          </div>
        </div>

        {/* Section 2: Dental Health */}
        <div className="bento-card p-4 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center">
              <ShieldCheck className="text-primary w-5 h-5" />
            </div>
            <h2 className="font-bold text-base">牙齿健康状况</h2>
          </div>
          
          <p className="text-sm text-on-surface-variant mb-2">请选择您的牙齿现状（可多选）：</p>
          <div className="grid grid-cols-2 gap-2">
            {conditions.map(cond => (
              <label 
                key={cond.id} 
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all",
                  selectedConditions.includes(cond.id) ? "border-primary bg-primary/5" : "border-outline-variant bg-surface-bright"
                )}
              >
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded text-primary border-outline-variant focus:ring-primary focus:ring-offset-0"
                  checked={selectedConditions.includes(cond.id)}
                  onChange={() => toggleCondition(cond.id)}
                />
                <span className="text-xs font-medium">{cond.label}</span>
              </label>
            ))}
          </div>

          <div className="space-y-1 mt-4">
            <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">其他描述</label>
            <textarea className="w-full px-4 py-2.5 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-surface-bright text-sm resize-none" placeholder="请详细描述您的症状或既往病史..." rows={3}></textarea>
          </div>
        </div>

        {/* Privacy Policy */}
        <div className="flex items-start gap-3 px-1">
          <input className="mt-1 w-4 h-4 rounded text-primary border-outline-variant focus:ring-primary" id="privacy" type="checkbox" />
          <label className="text-[11px] font-medium text-on-surface-variant leading-relaxed" htmlFor="privacy">
            我已阅读并同意<span className="text-primary font-bold">《服务条款》</span>和<span className="text-primary font-bold">《隐私政策》</span>，允许处理我的医疗相关数据。
          </label>
        </div>

        {/* Submit */}
        <button className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform flex items-center justify-center gap-2">
          完成注册 <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
}

import { Stethoscope, Scissors, HeartPulse, Calendar, Clock, QrCode } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { APPOINTMENTS } from '../constants';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export default function AppointmentsScreen() {
  const [activeTab, setActiveTab] = useState('appointments');
  const [filter, setFilter] = useState('all');

  const filteredAppointments = APPOINTMENTS.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-32 px-4 pt-4 space-y-6"
    >
      {/* Sub Tabs */}
      <div className="flex bg-surface-container-low p-1 rounded-xl">
        <button 
          onClick={() => setActiveTab('appointments')}
          className={cn(
            "flex-1 py-2 px-4 text-center rounded-lg font-bold text-sm transition-all",
            activeTab === 'appointments' ? "bg-white text-primary shadow-sm" : "text-on-surface-variant hover:bg-white/50"
          )}
        >
          我的预约
        </button>
        <button 
          onClick={() => setActiveTab('orders')}
          className={cn(
            "flex-1 py-2 px-4 text-center rounded-lg font-bold text-sm transition-all",
            activeTab === 'orders' ? "bg-white text-primary shadow-sm" : "text-on-surface-variant hover:bg-white/50"
          )}
        >
          我的订单
        </button>
      </div>

      {activeTab === 'appointments' ? (
        <>
          {/* Status Chips */}
          <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
            {['all', 'confirmed', 'pending', 'completed'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-[12px] font-bold whitespace-nowrap transition-colors",
                  filter === f ? "bg-primary text-white" : "bg-surface-container text-on-surface-variant"
                )}
              >
                {f === 'all' ? '全部' : f === 'confirmed' ? '已确认' : f === 'pending' ? '待确认' : '已完成'}
              </button>
            ))}
          </div>

          {/* Appointment List */}
          <div className="space-y-4">
            {filteredAppointments.map(app => (
              <div key={app.id} className="bg-white rounded-xl p-4 shadow-sm border border-surface-container-highest/50">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
                      {app.service.includes('洗牙') ? <Scissors className="text-primary w-5 h-5" /> : 
                       app.service.includes('矫正') ? <Stethoscope className="text-primary w-5 h-5" /> : 
                       <HeartPulse className="text-primary w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-base leading-tight">{app.clinic}</h4>
                      <p className="text-[12px] text-on-surface-variant mt-0.5">{app.service}</p>
                    </div>
                  </div>
                  <span className={cn(
                    "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                    app.status === 'confirmed' ? "bg-blue-50 text-blue-600" :
                    app.status === 'pending' ? "bg-orange-50 text-orange-600" :
                    "bg-green-50 text-green-600"
                  )}>
                    {app.status === 'confirmed' ? '已确认' : app.status === 'pending' ? '待确认' : '已完成'}
                  </span>
                </div>
                
                <div className="flex gap-4 py-3 border-y border-slate-50">
                  <div className="flex items-center gap-2">
                    <Calendar className="text-outline w-4 h-4" />
                    <span className="text-[12px] text-on-surface font-medium">{app.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="text-outline w-4 h-4" />
                    <span className="text-[12px] text-on-surface font-medium">{app.time}</span>
                  </div>
                </div>

                <div className="flex gap-3 mt-4">
                  {app.status === 'confirmed' && (
                    <>
                      <button className="flex-1 py-2 border border-outline-variant text-on-surface-variant rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors">改期</button>
                      <button className="flex-1 py-2 border border-error/20 text-error rounded-lg text-xs font-bold hover:bg-error-container transition-colors">取消</button>
                    </>
                  )}
                  {app.status === 'pending' && (
                    <button className="w-full py-2 border border-outline-variant text-on-surface-variant rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors">取消预约</button>
                  )}
                  {app.status === 'completed' && (
                    <button className="w-full py-2 bg-primary text-white rounded-lg text-xs font-bold hover:brightness-110 transition-all">查看总结与发票</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-6">
          <div className="mb-4">
            <h3 className="text-lg font-bold">订单历史预览</h3>
            <p className="text-sm text-on-surface-variant mt-1">来自直播环节的有效产品与购买项目</p>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-l-primary flex gap-4">
            <div className="w-20 h-20 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuY8D9ZPLpmpXDaiXVyFQj2W9ZjtJHRaG3dEBl6aAPsBjywBYxwzPBAVkcf6B-vw7cV6ge5qpXdsN-mPhbfS0qF538vLdCbBzophA-8Ik3nx1Cs38iRPSimn-rpl95pCvWu3YthoiIuO-0ok62KLbq408BU8Y3mPKpojno_EeOWKz4OlAGFPR2IfHcMqIgZPOrNvI8WQJ7QcdUkpMxuRyG3kCBKox91K90zdyEn5Uis4qYBdB3K2j1gL_Tq7zoGuQjY2qd7bdekmE" alt="Product" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-sm line-clamp-1">专业深度洁牙代金券</h4>
                <span className="px-1.5 py-0.5 bg-primary-fixed text-primary rounded text-[9px] font-bold">已支付</span>
              </div>
              <p className="text-lg font-bold text-primary">$129.00</p>
              <div className="mt-2 flex justify-between items-end">
                <span className="text-[10px] text-on-surface-variant leading-tight">有效期至<br/>2023年12月31日</span>
                <button className="flex items-center gap-1 px-3 py-1.5 bg-primary-container text-white rounded-lg text-[11px] font-bold shadow-sm active:scale-95 transition-transform">
                  <QrCode className="w-4 h-4" /> 立即核销
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

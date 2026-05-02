import { Edit2, Share2, Check, Flag, Calendar, BookOpen, Receipt, Settings, HeartPulse, Headphones } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function ProfileScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="pb-32 px-4 space-y-6 pt-4"
    >
      {/* User Header */}
      <section className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full border-2 border-primary-container p-0.5">
            <img 
              className="w-full h-full rounded-full object-cover shadow-sm" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9AE1Pj-HKb4dMgvaNtYLSazKX7_a42X1Z659C83d8-dJZbhU1OP9cWk_OYC8LFSWrTy8XnkVcRPZbFuFtnf-LON03-kR8T2-iL97eJwOhza58ibTXMp-pQeNv6GjWJRHFk4JGBKOtM6c4YfPbUyHYYWxZLaWqahionrKwhQFuRNXG8Tfkwy_KlHoC1JFZoNeWuh0r6p4wExzY49zGldKwqA9UrzrEQtT2mTS0wMnsh4lXWQOqQdx7GlCGX0nk7oi3MHkzQuBL-F4" 
              alt="Alex Thompson" 
            />
          </div>
          <div>
            <h2 className="text-xl font-bold text-on-surface">Alex Thompson</h2>
            <p className="text-sm text-on-surface-variant">患者 ID: #DC8829</p>
          </div>
        </div>
        <button className="bg-surface-container-low p-2 rounded-xl text-primary hover:bg-surface-container transition-colors">
          <Edit2 className="w-5 h-5" />
        </button>
      </section>

      {/* Points Card */}
      <section className="bg-primary-container rounded-xl p-6 text-on-primary shadow-lg overflow-hidden relative">
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[12px] text-white/80 font-medium">当前积分</span>
            <span className="bg-white/20 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">白银会员</span>
          </div>
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-4xl font-bold">2,450</span>
            <span className="text-sm opacity-80">积分</span>
          </div>
          <button className="inline-flex items-center gap-2 bg-white text-primary px-4 py-2 rounded-lg text-xs font-bold hover:bg-surface-container-highest transition-all active:scale-95">
            <Share2 className="w-4 h-4" /> 邀请好友
          </button>
        </div>
      </section>

      {/* Treatment Timeline */}
      <section className="bg-white rounded-xl p-6 shadow-sm border border-slate-50">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg">治疗进度</h3>
          <span className="bg-primary/10 text-primary text-[10px] px-2 py-1 rounded-full font-bold">75% 已完成</span>
        </div>
        <div className="space-y-0">
          {/* Step 1 */}
          <div className="timeline-item flex gap-4 pb-8 relative">
            <div className="timeline-line shrink-0">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center relative z-10 shadow-sm">
                <Check className="w-5 h-5" />
              </div>
            </div>
            <div className="pt-1">
              <p className="font-bold text-on-surface">初诊</p>
              <p className="text-xs text-on-surface-variant">完成于 2023年10月12日</p>
            </div>
          </div>
          {/* Step 2 */}
          <div className="timeline-item flex gap-4 pb-8 relative">
            <div className="timeline-line shrink-0">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center relative z-10 shadow-sm">
                <Check className="w-5 h-5" />
              </div>
            </div>
            <div className="pt-1">
              <p className="font-bold text-on-surface">治疗方案</p>
              <p className="text-xs text-on-surface-variant">定稿于 2023年10月15日</p>
            </div>
          </div>
          {/* Step 3 */}
          <div className="timeline-item flex gap-4 pb-8 relative">
            <div className="timeline-line shrink-0">
              <div className="w-8 h-8 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center relative z-10 shadow-md">
                <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="pt-1">
              <p className="font-bold text-primary">治疗中</p>
              <p className="text-sm text-on-surface-variant">已预约深度洁牙</p>
              <div className="mt-2 inline-flex items-center gap-2 bg-primary/5 text-primary px-3 py-1 rounded-lg border border-primary/10">
                <Calendar className="w-4 h-4" />
                <span className="text-[10px] font-bold">下一次：10月28日 10:00</span>
              </div>
            </div>
          </div>
          {/* Step 4 */}
          <div className="timeline-item flex gap-4 relative">
            <div className="timeline-line shrink-0">
              <div className="w-8 h-8 rounded-full bg-surface-container text-outline flex items-center justify-center relative z-10">
                <Flag className="w-5 h-5" />
              </div>
            </div>
            <div className="pt-1">
              <p className="font-bold text-outline">治疗完成</p>
              <p className="text-xs text-outline-variant">预计 2023年12月</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu List */}
      <section className="space-y-2">
        <h3 className="text-[10px] font-bold text-on-surface-variant px-1 uppercase tracking-widest">常规设置</h3>
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-50">
          <Link to="/appointments" className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="font-medium">我的预约</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 bg-error text-white text-[10px] flex items-center justify-center rounded-full font-bold">1</span>
              <Settings className="w-5 h-5 text-outline rotate-[-90deg]" />
            </div>
          </Link>
          <div className="h-[1px] bg-slate-50 mx-4"></div>
          <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center">
                <Receipt className="w-6 h-6" />
              </div>
              <div className="text-left">
                <span className="font-medium block leading-tight">我的订单</span>
                <span className="text-[10px] text-orange-500 font-bold uppercase">2 个直播活动</span>
              </div>
            </div>
            <Settings className="w-5 h-5 text-outline rotate-[-90deg]" />
          </button>
          <div className="h-[1px] bg-slate-50 mx-4"></div>
          <Link to="/registration" className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
                <HeartPulse className="w-6 h-6" />
              </div>
              <span className="font-medium">更新牙齿状况</span>
            </div>
            <Settings className="w-5 h-5 text-outline rotate-[-90deg]" />
          </Link>
          <div className="h-[1px] bg-slate-50 mx-4"></div>
          <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
                <Settings className="w-6 h-6" />
              </div>
              <span className="font-medium">设置</span>
            </div>
            <Settings className="w-5 h-5 text-outline rotate-[-90deg]" />
          </button>
        </div>
      </section>

      {/* Help/Support */}
      <section className="bg-surface-container-high rounded-xl p-4 flex items-center gap-4 border border-surface-variant/30">
        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
          <Headphones className="text-primary w-6 h-6" />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-sm text-on-surface">需要帮助？</h4>
          <p className="text-xs text-on-surface-variant">我们的牙科助手 24/7 为您服务。</p>
        </div>
        <button className="text-primary font-bold text-xs">立即咨询</button>
      </section>
    </motion.div>
  );
}

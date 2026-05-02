import { MapPin, ChevronDown, Sparkle, Stethoscope, Scissors, ArrowRight, Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export default function BookingScreen() {
  const [selectedProject, setSelectedProject] = useState('scaling');
  const [selectedDate, setSelectedDate] = useState(3);
  const [selectedTime, setSelectedTime] = useState('09:00 AM');

  const projects = [
    { id: 'scaling', label: '洗牙', icon: Scissors },
    { id: 'filling', label: '补牙', icon: Stethoscope },
    { id: 'implants', label: '种植', icon: Sparkle },
  ];

  const timeSlots = {
    morning: ['09:00 上午', '10:30 上午', '11:00 上午'],
    afternoon: ['09:00 上午', '04:00 PM', '10:30 上午'], // Mock times consistent with UI
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="pb-32 px-4 space-y-8 pt-4"
    >
      {/* Clinic Selector */}
      <section className="space-y-2">
        <h2 className="font-bold text-lg px-1">选择门店</h2>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-primary/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-primary">总店/中心店</p>
              <p className="text-xs text-outline font-medium">中心区健康路123号</p>
            </div>
          </div>
          <ChevronDown className="text-primary w-5 h-5" />
        </div>
      </section>

      {/* Project Selection */}
      <section className="space-y-2">
        <h2 className="font-bold text-lg px-1">选择项目</h2>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
          {projects.map((project) => {
            const isActive = selectedProject === project.id;
            const Icon = project.icon;
            return (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project.id)}
                className={cn(
                  "flex-shrink-0 w-28 p-4 rounded-xl flex flex-col items-center gap-2 transition-all active:scale-95",
                  isActive ? "bg-primary text-white shadow-md" : "bg-white text-on-surface border border-slate-100"
                )}
              >
                <Icon className={isActive ? "w-8 h-8" : "w-8 h-8 text-primary"} />
                <span className="text-xs font-bold">{project.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Date Picker */}
      <section className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-bold text-lg">选择日期</h2>
          <p className="text-primary text-xs font-bold">2024年5月</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <div className="grid grid-cols-7 gap-1 mb-4 text-center text-[10px] font-bold text-outline uppercase tracking-widest">
            {['一', '二', '三', '四', '五', '六', '日'].map(d => <div key={d}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {[...Array(12)].map((_, i) => {
              const day = i + 1;
              const isSelected = selectedDate === day;
              const isUnavailable = day === 11 || day === 12; // Just for visual demo
              
              if (day <= 2) return <div key={day} className="h-10 opacity-0" />;

              return (
                <button
                  key={day}
                  disabled={isUnavailable}
                  onClick={() => setSelectedDate(day)}
                  className={cn(
                    "h-10 rounded-lg flex flex-col items-center justify-center transition-all",
                    isSelected ? "bg-primary text-white shadow-md font-bold scale-110" : "hover:bg-slate-50",
                    isUnavailable && "text-slate-300 cursor-not-allowed"
                  )}
                >
                  <span className="text-sm">{day - 2}</span>
                  {isUnavailable && <div className="w-1 h-1 rounded-full bg-error mt-0.5" />}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Time Slot Selector */}
      <section className="space-y-4">
        <h2 className="font-bold text-lg px-1">选择时间段</h2>
        <div className="space-y-6">
          <div className="space-y-3">
            <span className="text-[12px] font-bold text-outline flex items-center gap-2 uppercase tracking-wider">
              <Sun className="w-4 h-4" /> 上午
            </span>
            <div className="grid grid-cols-3 gap-3">
              {timeSlots.morning.map(time => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={cn(
                    "py-3 border rounded-lg text-xs font-bold text-center transition-all",
                    selectedTime === time ? "bg-surface-container-low border-primary text-primary" : "bg-white border-slate-100 hover:bg-slate-50"
                  )}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <span className="text-[12px] font-bold text-outline flex items-center gap-2 uppercase tracking-wider">
              <Moon className="w-4 h-4" /> 下午
            </span>
            <div className="grid grid-cols-3 gap-3">
              {timeSlots.afternoon.map(time => (
                <button
                  key={time}
                  disabled={time === '04:00 PM'}
                  onClick={() => setSelectedTime(time)}
                  className={cn(
                    "py-3 border rounded-lg text-xs font-bold text-center transition-all",
                    selectedTime === time ? "bg-surface-container-low border-primary text-primary" : "bg-white border-slate-100 hover:bg-slate-50",
                    time === '04:00 PM' && "bg-slate-50 text-slate-300 cursor-not-allowed border-none"
                  )}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Remark */}
      <section className="space-y-2">
        <h2 className="font-bold text-lg px-1">给医生的备注</h2>
        <div className="relative">
          <textarea 
            className="w-full p-4 bg-white rounded-xl border border-slate-100 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none shadow-sm placeholder:text-slate-300 text-sm" 
            placeholder="描述任何症状或特殊要求..." 
            rows={3}
          ></textarea>
          <div className="absolute right-3 bottom-3 text-[10px] text-outline font-bold">0/200</div>
        </div>
      </section>

      {/* Submit Button */}
      <div className="pt-2">
        <button className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3">
          提交预约 <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
}

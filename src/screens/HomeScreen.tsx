import { Search, Calendar, MessageSquare, FileText, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LIVE_SESSIONS, DENTAL_PROJECTS } from '../constants';
import { motion } from 'motion/react';

export default function HomeScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-32 px-4"
    >
      {/* Search Bar */}
      <section className="py-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="text-slate-400 w-5 h-5" />
          </div>
          <input 
            className="w-full h-12 pl-10 pr-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary-container text-sm transition-all outline-none" 
            placeholder="搜索项目或门店..." 
            type="text" 
          />
        </div>
      </section>

      {/* Quick Actions */}
      <section className="mb-8">
        <div className="grid grid-cols-3 gap-3">
          <Link to="/booking" className="flex flex-col items-center p-4 bg-white rounded-xl shadow-sm border border-slate-50 active:scale-95 transition-transform">
            <div className="w-12 h-12 bg-primary-fixed-dim rounded-full flex items-center justify-center mb-2">
              <Calendar className="text-primary w-6 h-6" />
            </div>
            <span className="text-[12px] font-medium text-center">预约挂号</span>
          </Link>
          <button className="flex flex-col items-center p-4 bg-white rounded-xl shadow-sm border border-slate-50 active:scale-95 transition-transform">
            <div className="w-12 h-12 bg-surface-container-highest rounded-full flex items-center justify-center mb-2">
              <MessageSquare className="text-on-primary-fixed-variant w-6 h-6" />
            </div>
            <span className="text-[12px] font-medium text-center">直播咨询</span>
          </button>
          <button className="flex flex-col items-center p-4 bg-white rounded-xl shadow-sm border border-slate-50 active:scale-95 transition-transform">
            <div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center mb-2">
              <FileText className="text-on-secondary-fixed w-6 h-6" />
            </div>
            <span className="text-[12px] font-medium text-center">牙医档案</span>
          </button>
        </div>
      </section>

      {/* Live Now Banner */}
      <section className="mb-8">
        <Link to="/live/1" className="block relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg group">
          <img 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
            src={LIVE_SESSIONS[0].thumbnail} 
            alt="Live Stream"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-tertiary-container text-white px-3 py-1 rounded-full animate-pulse">
            <span className="w-2 h-2 bg-white rounded-full"></span>
            <span className="text-[10px] font-bold">正在直播</span>
          </div>
          
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h2 className="text-xl font-bold mb-1">{LIVE_SESSIONS[0].title}</h2>
            <p className="text-sm opacity-80 line-clamp-1">{LIVE_SESSIONS[0].description}</p>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 bg-tertiary-container/90 rounded-full flex items-center justify-center shadow-xl">
              <Play className="text-white w-8 h-8 fill-current" />
            </div>
          </div>
        </Link>
      </section>

      {/* Upcoming Live Sessions */}
      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-on-surface">预告直播</h3>
          <button className="text-primary text-xs font-medium">查看全部</button>
        </div>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar -mx-4 px-4">
          {LIVE_SESSIONS.slice(1).map(session => (
            <div key={session.id} className="flex-shrink-0 w-72 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
              <div className="flex gap-4 mb-4">
                <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <img className="w-full h-full object-cover" src={session.thumbnail} alt={session.title} />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-bold text-sm leading-tight mb-1">{session.title}</h4>
                  <p className="text-on-surface-variant text-[12px]">{session.timeInfo}</p>
                </div>
              </div>
              <button className="w-full py-2 bg-surface-container-low text-primary text-xs font-bold rounded-lg hover:bg-primary-container hover:text-white transition-colors">查看详情</button>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Dental Projects */}
      <section>
        <h3 className="font-bold text-on-surface mb-4">特色项目</h3>
        <div className="grid grid-cols-2 gap-3">
          {DENTAL_PROJECTS.map(project => (
            <div key={project.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-50">
              <div className="relative h-32 w-full">
                <img className="w-full h-full object-cover" src={project.image} alt={project.title} />
                {project.isHot && (
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-primary text-[10px] font-bold">热门</div>
                )}
              </div>
              <div className="p-3">
                <h4 className="font-bold text-[14px] line-clamp-1 mb-1">{project.title}</h4>
                <div className="flex items-center justify-between">
                  <span className="text-tertiary font-bold text-[16px]">{project.price}</span>
                  <span className="text-[10px] text-on-surface-variant">{project.unit}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}

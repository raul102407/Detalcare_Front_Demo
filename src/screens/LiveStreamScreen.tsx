import { X, Bell, Share2, Heart, Send, Sparkles, ShoppingBag, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export default function LiveStreamScreen() {
  const navigate = useNavigate();
  const [likes, setLikes] = useState(4800);
  const [messages, setMessages] = useState([
    { id: 1, user: 'System', text: '欢迎来到直播咨询！请保持讨论的专业性并专注于牙齿健康。', isSystem: true },
    { id: 2, user: 'Mark J.', text: '美白建议非常有帮助！我已经看到效果了。' },
    { id: 3, user: 'Linda Wu', text: '美白套装对敏感牙齿有效吗？', isQuestion: true },
    { id: 4, user: 'DentalCare Mod', text: '是的，Linda！我们的配方含有硝酸钾，可以防止过敏。', isAdmin: true },
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col max-w-md mx-auto h-screen overflow-hidden">
      {/* Top Overlay */}
      <header className="absolute top-0 left-0 right-0 z-50 flex justify-between items-center px-4 py-4 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-primary/50 p-0.5 overflow-hidden">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFh0b0D5LO2oxiJVU-J-io_cWHvZ1V6Vr1L6bFZ3Fb18jaobLxX1v-zr3K5grnrtRayQw1pn401z26HAcyoN-eiZRgvhaa7S_PtV1hWcZ3wbX_-Z4ulccd3nxXdU19XDZu_Id_cJR0CDVlbi2HAsn04DjKNsQoiaLr9fYK5DItu6OE4Fzt0toBpaWgy7ebTyMY34s5wApexT1uZIKu_w-LdZFVbxlyWsTQYHzCXRRtww4_0Ahv7Sht0EBaIZYsWIGHUC8kDk1Nmyk" 
              alt="Doctor" 
            />
          </div>
          <div>
            <h2 className="text-white text-sm font-bold shadow-sm">DentalCare</h2>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-error rounded-full animate-pulse"></span>
              <span className="text-[10px] text-error font-bold uppercase tracking-wider">直播中 • 1.2k</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white">
            <Bell className="w-5 h-5" />
          </button>
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Video Background */}
      <div className="flex-1 relative bg-slate-900 overflow-hidden">
        <img 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJjT8X1eSl0bM7q-gMrwkQiUUkI83tTJ6i6RqppY10mJYKpy9bsDbjBN1-7J-F8wwxNJrRN7azCpMa8oxpU86CTnAnmQ3-fS6nMu0_IR6d4WikkTog9swp7HiZcr9xn6iz1h1rkAWBcYvWgOUNyk1BKb3juF7uPIx83lzu4me2yLmANbSQGBTPHZz0NgUpa0I-QKz6t54m1NgxgYYIV9XbviyEeoxcZHEatti7iGr3t3PmP7CMBwUnULX1GjwX_oFjQHXNBY_ySYo" 
          alt="Video Feed"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>

        {/* Featured Question Overlay */}
        <motion.div 
          initial={{ opacity: 0, y: -20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          className="absolute top-24 left-1/2 w-[90%] z-20"
        >
          <div className="bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-xl border-l-4 border-primary">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="text-primary w-4 h-4" />
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">精选提问</span>
            </div>
            <p className="text-sm font-bold text-on-surface">“为了达到最佳效果，我应该多久更换一次矫治器？”</p>
            <div className="flex items-center gap-2 mt-3">
              <div className="w-5 h-5 rounded-full bg-slate-200 overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzs2Dp6n-iBIuPjKVwrxlQfaJdJQ_EmWMFltFgygAYDyggSjXuoBpdtUhujGEu1H-gSakIwlnBQsUE8PXVFTZAueFJhdZnUe2D3bgQJjkb8eRiur8-eudzytH1IWjfRx9PcP9q6FaK5Q97y4m6P-EP-tDIp3RDn56Ts6NQP1Lv9KfjzOtWnGjUr0-2z2CbVUPqvu6C-f9G5EXUW4XEfsywxb6TU2a8lcqwNcLVs0fy3eqqtrG0sHWAqPu5lBeOrJFBd6L8z-I6KtY" alt="user" />
              </div>
              <span className="text-[10px] text-outline font-medium">124 人正在输入...</span>
            </div>
          </div>
        </motion.div>

        {/* Right Action Buttons */}
        <div className="absolute right-4 bottom-32 flex flex-col gap-5 z-30">
          <button className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white active:scale-95 transition-transform">
            <Share2 className="w-5 h-5" />
          </button>
          <div className="flex flex-col items-center">
            <motion.button 
              whileTap={{ scale: 1.5 }}
              onClick={() => setLikes(l => l + 1)}
              className="w-12 h-12 rounded-full bg-tertiary flex items-center justify-center text-white shadow-lg active:scale-90 transition-transform"
            >
              <Heart className="w-6 h-6 fill-current" />
            </motion.button>
            <span className="text-[10px] text-white font-bold mt-1.5 drop-shadow-md">{(likes / 1000).toFixed(1)}k</span>
          </div>
        </div>

        {/* Product Card Popup */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-6 left-4 right-4 z-30"
        >
          <div className="bg-white rounded-xl p-3 flex gap-3 shadow-2xl border border-slate-100 items-center">
            <div className="w-16 h-16 rounded-lg bg-surface-container-low flex-shrink-0 overflow-hidden">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFbNtt79caLPW0zHpL1uSe6TQhEzk_UwLKciClhNyxzZ0tw0YHvsqx5jFzTB2cFyiGbOP5V9dVp1vC5nOsSntLOwXfSsBfGwdXW3pSltrHo1yZNtKitnVLNDzR_4I2vPfGGnqUU3mJe17dGYGTulNE-g9cW449hKle4C1ntWua82f-S2-QmDLJbyMNSX3qMY4iz2sJjlQX0rJr0BMDJxtQDeXKeZ5AsBJCJF6sMtt3kzTwYxGg7dw6rkCHK8oC3yjbVrTawm0j2jk" 
                alt="Product" 
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-on-surface truncate">专业美白强效套装</h4>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold text-tertiary">$129.00</span>
                <span className="text-[10px] text-outline line-through uppercase tracking-tighter">限量专享</span>
              </div>
            </div>
            <button className="bg-tertiary hover:bg-tertiary-container text-white px-4 py-2 rounded-lg font-bold text-xs shadow-md active:scale-95 transition-all">立即购买</button>
          </div>
        </motion.div>
      </div>

      {/* Chat Area - Bottom Sheet Styled */}
      <motion.section 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        className="h-1/2 bg-white flex flex-col rounded-t-[24px] z-40 shadow-[0_-10px_30px_rgba(0,0,0,0.1)]"
      >
        <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto mt-3 mb-1"></div>
        {/* Chat Tabs */}
        <div className="px-5 py-2 border-b border-slate-50 flex justify-between items-center">
          <div className="flex gap-6">
            <button className="text-primary font-bold border-b-2 border-primary pb-2 text-sm">社区聊天</button>
            <button className="text-outline font-bold pb-2 text-sm">问答 (24)</button>
          </div>
          <span className="text-[10px] text-outline font-medium tracking-tight">124 人正在输入...</span>
        </div>

        {/* Chat Scrollbox */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 custom-scrollbar">
          {messages.map(msg => (
            <div key={msg.id} className={cn("flex gap-3", msg.isSystem && "justify-center")}>
              {!msg.isSystem && (
                <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0 overflow-hidden">
                  <img src="https://i.pravatar.cc/100" alt="avatar" />
                </div>
              )}
              <div className={cn("max-w-[80%]", msg.isSystem && "w-full")}>
                {msg.isSystem ? (
                  <div className="bg-surface-container-low rounded-lg p-3 text-center">
                    <p className="text-[11px] text-primary font-bold leading-relaxed">{msg.text}</p>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn("text-xs font-bold", msg.isAdmin ? "text-primary" : "text-on-surface")}>{msg.user}</span>
                      {msg.isQuestion && <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded-[4px] text-[8px] font-black uppercase">提问</span>}
                    </div>
                    <div className={cn(
                      "rounded-2xl p-3 text-sm",
                      msg.isAdmin ? "bg-primary text-white rounded-tl-none shadow-md" : 
                      msg.isQuestion ? "bg-blue-50 border border-blue-100 text-on-primary-fixed-variant font-medium rounded-tl-none" :
                      "bg-surface-container-low text-on-surface-variant rounded-tl-none"
                    )}>
                      {msg.text}
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
          <div ref={chatEndRef}></div>
        </div>

        {/* Input Bar */}
        <div className="px-5 py-4 border-t border-slate-50 bg-white">
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-surface-container rounded-full px-4 py-2.5 flex items-center gap-2">
              <input 
                className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-outline font-medium" 
                placeholder="说点好听的..." 
                type="text" 
              />
              <button className="text-outline">
                <SmileIcon className="w-5 h-5" />
              </button>
            </div>
            <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg active:scale-95 transition-all">
              <Send className="w-5 h-5 fill-current" />
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

function SmileIcon(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" x2="9.01" y1="9" y2="9" />
      <line x1="15" x2="15.01" y1="9" y2="9" />
    </svg>
  );
}

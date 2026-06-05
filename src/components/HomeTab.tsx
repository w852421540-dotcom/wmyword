import { ArrowRight, Sparkles, BookOpen, Clock, Heart, Eye } from 'lucide-react';
import { ARTICLES, VIDEOS } from '../data';
import { Article, Video } from '../types';
import userAvatar from '../assets/images/user_avatar_1780162754685.png';

interface HomeTabProps {
  setActiveTab: (tab: string) => void;
  onSelectArticle: (article: Article) => void;
  onSelectVideo: (video: Video) => void;
}

export default function HomeTab({ setActiveTab, onSelectArticle, onSelectVideo }: HomeTabProps) {
  // Get latest 3 articles & 3 videos
  const recentArticles = ARTICLES.slice(0, 3);
  const recentVideos = VIDEOS.slice(0, 3);

  return (
    <div className="space-y-16 py-6 font-sans">
      {/* Hero Intro Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left column text */}
        <div className="md:col-span-7 space-y-6">
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-black text-black tracking-tight leading-tight">
              我是 <br />
              <div className="relative inline-block mt-2 transition-transform duration-200 hover:scale-115 hover:-rotate-1 cursor-pointer active:scale-95">
                <span className="absolute -inset-1 bg-[#ff79c6] border-4 border-black shadow-[3px_3px_0px_0px_#000] -skew-y-1"></span>
                <span className="relative text-white px-4 py-1 block">没u烦恼io</span>
              </div>
              <span className="block mt-2 font-black lg:text-4xl text-2xl">A Promotion and Operations,</span>
              在职 / 练习时长{' '}
              <div className="relative inline-block mt-2 transition-transform duration-200 hover:scale-115 hover:rotate-1 cursor-pointer active:scale-95">
                <span className="absolute -inset-1 bg-[#3b82f6] border-4 border-black shadow-[3px_3px_0px_0px_#000] skew-x-3"></span>
                <span className="relative text-white px-3 py-0.5 block">十年</span>
              </div>
            </h1>
          </div>

          <div className="space-y-4 text-gray-800 font-mono text-base font-bold leading-relaxed">
            <p className="border-l-4 border-black pl-3 py-1 font-extrabold text-[#00f5ff] drop-shadow-[1px_1px_0px_#ff0050] text-[#000000] border-[#00f5ff]">
              Douyin Creator | Digital Writer | Hyperactive Otaku
            </p>
            <p className="text-gray-700">
              Ops & Promotion by day, Vibe Coder by night.{' '}
              <span className="bg-yellow-200 border-2 border-black px-1.5 py-0.5 rounded font-mono text-black font-extrabold">
                _[ ☉_☉ ]_
              </span>
            </p>
            <p className="text-sm tracking-wider uppercase font-black text-pink-600">
              A PASSIONATE FOOOOOL !!!
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setActiveTab('about')}
              className="cursor-pointer group inline-flex items-center gap-2.5 bg-black text-white hover:bg-yellow-300 hover:text-black border-4 border-black px-6 py-3 font-bold text-base shadow-[4px_4px_0px_0px_#ff79c6] hover:shadow-[4px_4px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#000] transition-all"
            >
              <span>More about me / 了解我</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Right column stylized SVG Avatar illustration */}
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-72 h-72 md:w-80 md:h-80 bg-white border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_#000] overflow-hidden flex items-end">
            {/* Grid line effect behind avatar */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>
            
            {/* New high-quality user avatar */}
            <img
              src={userAvatar}
              alt="没u烦恼io"
              className="w-full h-full object-cover relative z-10 transition-transform duration-500 hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Vibe-coded Creations Section */}
      <section className="space-y-6">
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight flex items-center justify-center md:justify-start gap-2">
            Some of My{' '}
            <div className="relative inline-block px-2">
              <span className="absolute -inset-1 bg-[#ff79c6] border-3 h-8 mt-2.5 border-black -skew-x-6"></span>
              <span className="relative text-black">Vibe-coded Creations</span>
            </div>
          </h2>
          <p className="text-sm text-gray-500 font-mono tracking-wide">
            Code byproducts generated during late-night vibe coding sessions. Imperfect, functional, and always interesting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Main interactive product applet entry card */}
          <div className="group border-4 border-black bg-white p-6 shadow-[6px_6px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_0px_#000] transition-all relative flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 bg-black text-white text-xs font-mono font-bold tracking-widest uppercase">
                  # 001
                </span>
                <span className="text-xs font-mono font-semibold text-gray-500">
                  RELEASED ON 2026.01.17
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🍽️</span>
                  <h3 className="text-xl font-bold text-black border-b-2 border-transparent group-hover:border-black inline-block">
                    等会儿吃啥？
                  </h3>
                </div>
                <p className="text-sm font-mono text-gray-700 leading-relaxed">
                  基于 LBS 地理位置自动获取周边餐厅并随机抽取一家 “盲盒” 餐厅，克服中午和晚上的选择困难症！
                </p>
              </div>
            </div>

            <div className="pt-6 flex justify-between items-center">
              <button
                onClick={() => setActiveTab('products')}
                className="cursor-pointer group/btn inline-flex items-center gap-2 border-3 border-black bg-yellow-300 text-black px-4 py-2 font-bold text-sm shadow-[3px_3px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000] transition-all"
              >
                <span>View Product / 前往体验</span>
                <ArrowRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform stroke-[2]" />
              </button>
              <div className="flex gap-1.5 flex-wrap">
                <span className="text-[10px] bg-sky-100 border border-black px-1.5 py-0.5 font-bold font-mono">LBS</span>
                <span className="text-[10px] bg-pink-100 border border-black px-1.5 py-0.5 font-bold font-mono">REACTIVE</span>
              </div>
            </div>
          </div>

          {/* Coming Soon placeholder */}
          <div className="border-4 border-dashed border-gray-400 bg-gray-50 p-6 flex flex-col items-center justify-center text-center space-y-3 min-h-[220px]">
            <Sparkles className="h-8 w-8 text-gray-400 animate-pulse" />
            <div className="space-y-1">
              <h4 className="font-bold text-gray-600 text-base">更多作品开发中...</h4>
              <p className="text-xs font-mono uppercase tracking-widest text-gray-400">COMING SOON</p>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="relative inline-block">
            <span className="absolute -inset-1.5 bg-[#42eba8] border-3 border-black transform skew-x-3"></span>
            <h2 className="relative font-black text-2xl px-4 py-1 text-black bg-white border-3 border-black inline-block">
              Articles / 文章
            </h2>
          </div>
          <button
            onClick={() => setActiveTab('articles')}
            className="cursor-pointer inline-flex items-center gap-1.5 font-bold text-sm hover:text-pink-600 transition-colors"
          >
            <span>Browse all articles / 查看所有文章</span>
            <ArrowRight size={16} strokeWidth={2.5} />
          </button>
        </div>

        {/* Latest articles list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentArticles.map((art) => {
            const isNoLink = !art.url;
            return (
              <div
                key={art.id}
                onClick={() => {
                  if (!isNoLink && art.url) {
                    window.open(art.url, '_blank', 'noopener,noreferrer');
                  }
                }}
                className={`block flex flex-col justify-between border-4 border-black bg-white p-5 shadow-[4px_4px_0px_0px_#000] transition-all group ${
                  isNoLink 
                    ? 'cursor-default' 
                    : 'cursor-pointer hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#ff79c6]'
                }`}
              >
                <div className="space-y-4">
                  <div className="mb-1 flex items-center justify-between border-b pb-2 border-gray-100 flex-wrap gap-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="px-2 py-0.5 bg-pink-100 text-[#ff79c6] text-[10px] font-bold border border-black rounded-sm">
                        {art.category}
                      </span>
                      {isNoLink && (
                        <span className="px-1.5 py-0.5 bg-yellow-200 text-black text-[9px] font-black border border-black rounded-sm shadow-[1px_1px_0_0_#000] animate-pulse">
                          敬请期待
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-mono font-bold text-gray-400 flex items-center gap-1 zoom-90">
                      <Clock size={10} /> {art.date}
                    </span>
                  </div>
                  <h3 className={`font-bold text-black text-[17px] leading-snug line-clamp-1 transition-colors ${isNoLink ? '' : 'group-hover:text-pink-600'}`}>
                    {art.title}
                  </h3>
                  <p className="text-gray-600 text-xs font-mono font-medium line-clamp-2 leading-relaxed">
                    {art.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-dashed border-gray-100 flex items-center justify-between text-[10px] font-mono text-gray-400 font-bold">
                  <span className="flex items-center gap-1">
                    <Eye size={12} /> {art.views} 阅读量
                  </span>
                  {isNoLink ? (
                    <span className="text-gray-400 border border-dashed border-gray-300 px-1 py-0.5 rounded-sm bg-gray-50 scale-95 origin-right">
                      敬请期待
                    </span>
                  ) : (
                    <span className="group-hover:translate-x-1 hover:text-black transition-all flex items-center gap-0.5">
                      READ <ArrowRight size={10} />
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Videos Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="relative inline-block">
            <span className="absolute -inset-1.5 bg-[#ffde59] border-3 border-black transform -skew-x-3"></span>
            <h2 className="relative font-black text-2xl px-4 py-1 text-black bg-white border-3 border-black inline-block">
              Videos / 视频库
            </h2>
          </div>
          <button
            onClick={() => setActiveTab('videos')}
            className="cursor-pointer inline-flex items-center gap-1.5 font-bold text-sm hover:text-blue-600 transition-colors"
          >
            <span>Watch all videos / 观看所有视频</span>
            <ArrowRight size={16} strokeWidth={2.5} />
          </button>
        </div>

        {/* Latest videos list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentVideos.map((vid, idx) => {
            // Colors list to cycle through for brutalist vibes
            const colors = ['bg-[#ffde59]', 'bg-[#ff79c6]', 'bg-[#42eba8]'];
            const randomColor = colors[idx % colors.length];

            return (
              <a
                key={vid.id}
                href={vid.bilibiliUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block cursor-pointer group border-4 border-black bg-white rounded-none shadow-[4px_4px_0px_0px_#000] overflow-hidden hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#3b82f6] transition-all"
              >
                {/* Simulated Thumbnail */}
                <div className={`h-40 ${randomColor} border-b-4 border-black relative flex items-center justify-center p-4 overflow-hidden`}>
                  {/* Retro geometric decor in thumbnail */}
                  <div className="absolute inset-0 bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:12px_12px] opacity-10"></div>
                  
                  {/* Fake "DOUYIN" tag on thumbnail */}
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-black text-white font-mono font-bold border-2 border-black rounded text-[9px] tracking-wider select-none">
                    DOUYIN 🎵
                  </span>

                  <span className="absolute bottom-2 right-2 px-1 text-white font-mono font-bold bg-black rounded text-[9px]">
                    {vid.duration}
                  </span>

                  {/* Character/Icon elements in thumbnail */}
                  <div className="text-center p-3 relative z-10">
                    <span className="font-extrabold text-black font-sans tracking-wide leading-tight bg-white border-2 border-black px-2 py-1 text-sm inline-block shadow-[1.5px_1.5px_0_0_#000] max-w-[190px] break-all">
                      {vid.title}
                    </span>
                  </div>

                  {/* Standard Play button overlay */}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border-3 border-black bg-white group-hover:bg-yellow-300 transition-colors flex items-center justify-center shadow-[2px_2px_0_0_#000] group-hover:scale-110 duration-200">
                      <div className="w-0 h-0 border-t-6 border-b-6 border-l-10 border-t-transparent border-b-transparent border-l-black ml-1"></div>
                    </div>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <h3 className="font-bold text-black group-hover:text-blue-600 font-sans text-sm leading-snug line-clamp-2 transition-colors">
                    {vid.title}
                  </h3>
                  <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 font-bold border-t border-dashed border-gray-100 pt-2">
                    <span className="flex items-center gap-0.5">👁️ {vid.views}</span>
                    <span className="flex items-center gap-0.5">❤️ {vid.likes >= 10000 ? `${(vid.likes / 10000).toFixed(1)}w` : vid.likes}</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}

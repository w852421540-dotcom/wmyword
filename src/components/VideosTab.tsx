import { Search, X, Heart, Play, Share2, ThumbsUp, Database, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import { VIDEOS } from '../data';
import { Video } from '../types';

interface VideosTabProps {
  selectedVideo: Video | null;
  setSelectedVideo: (video: Video | null) => void;
}

interface Bullet {
  id: number;
  text: string;
  top: number;
  delay: number;
  color: string;
}

export default function VideosTab({ selectedVideo, setSelectedVideo }: VideosTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Stats updates inside model simulation
  const [hasLiked, setHasLiked] = useState(false);
  const [hasCoin, setHasCoin] = useState(false);
  const [hasFav, setHasFav] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  // Danmaku simulation
  const [bullets, setBullets] = useState<Bullet[]>([]);

  // Seed bullets when a video is loaded
  useEffect(() => {
    if (selectedVideo) {
      setHasLiked(false);
      setHasCoin(false);
      setHasFav(false);
      setLikeCount(selectedVideo.likes);

      const d_texts = [
        '哈哈哈哈西门太抽象了！',
        '23333333 戳到笑点了',
        '卧槽这居然是产品经理的自我修养？？',
        '建议改成：产品经理练习生！',
        '一键三连奉上，期待下一期！',
        '前排留名！！！',
        '前方高能反应 ⚠️',
        '老学长狂喜（',
        '这个系列太棒了，求继续更新！',
        'AI 编程真的可以这么简单嘛 😂',
        '西门脑回路异于常人！',
        '居然偷偷准备了这么多创意 绝了',
        '纯路人，已被圈粉'
      ];

      const colors = ['#ffffff', '#00ffcc', '#ff79c6', '#ffff00', '#f1f1f1'];

      // Generate random positioning for danmaku targets
      const seeded = Array.from({ length: 25 }, (_, idx) => ({
        id: idx,
        text: d_texts[idx % d_texts.length],
        top: Math.floor(Math.random() * 65) + 5, // Top percentage range: 5% - 70%
        delay: Math.random() * 8, // staggered entrance delay in seconds
        color: colors[idx % colors.length]
      }));

      setBullets(seeded);
    } else {
      setBullets([]);
    }
  }, [selectedVideo]);

  const filteredVideos = VIDEOS.filter((vid) => {
    const matchesSearch = vid.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory ? vid.category === activeCategory : true;
    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(new Set(VIDEOS.map((v) => v.category)));

  const handleSupportCombination = () => {
    if (!hasLiked || !hasCoin || !hasFav) {
      setHasLiked(true);
      setHasCoin(true);
      setHasFav(true);
      if (!hasLiked) setLikeCount((prev) => prev + 1);
    } else {
      setHasLiked(false);
      setHasCoin(false);
      setHasFav(false);
      setLikeCount((prev) => prev - 1);
    }
  };

  return (
    <div className="space-y-8 py-6 font-sans text-black relative">
      {/* Page Title & Slogan */}
      <div className="space-y-2 text-center md:text-left">
        <h1 className="text-4xl font-extrabold tracking-tight leading-none text-black flex flex-wrap items-center justify-center md:justify-start gap-3">
          Video{' '}
          <div className="relative inline-block px-3 py-1">
            <span className="absolute -inset-1 bg-[#ffde59] border-4 border-black shadow-[3px_3px_0px_0px_#000] skew-y-1"></span>
            <span className="relative text-black font-black">Library</span>
          </div>
        </h1>
        <p className="text-sm text-gray-500 font-mono tracking-wide">
          分享抽象唠嗑视频、日常生活vlog、AI 编程的小白进阶史！
        </p>
      </div>

      {/* Constraints Dashboard Control */}
      <div className="space-y-4">
        {/* Search Input bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="搜索视频标题..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border-4 border-black px-6 py-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] text-black font-bold placeholder-gray-400 focus:outline-none focus:ring-0 focus:shadow-[6px_6px_0px_0px_#3b82f6] transition-all"
          />
          <Search className="absolute right-6 top-1/2 -translate-y-1/2 h-6 w-6 text-black stroke-[2.5]" />
        </div>

        {/* Dynamic Category Toggle Pills */}
        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            onClick={() => setActiveCategory(null)}
            className={`cursor-pointer px-4 py-1.5 border-3 border-black text-sm font-bold transition-all ${
              activeCategory === null
                ? 'bg-black text-white shadow-[2px_2px_0px_0px_#ff9233]'
                : 'bg-white text-black hover:bg-gray-50'
            }`}
          >
            全部 / ALL
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`cursor-pointer px-4 py-1.5 border-3 border-black text-xs md:text-sm font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-black text-white shadow-[2px_2px_0px_0px_#3b82f6]'
                  : 'bg-white text-black hover:bg-gray-50'
              }`}
            >
              {cat === '生活碎片🎞' ? '生活碎片 🎞' : 'AI编程 💻'}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List of Videos matching screenshots */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredVideos.length > 0 ? (
          filteredVideos.map((vid, idx) => {
            const colors = ['bg-[#ffd9eb]', 'bg-[#d2f3e5]', 'bg-[#fff0b2]', 'bg-[#bfecff]', 'bg-[#dad3fc]'];
            const customBg = colors[idx % colors.length];

            return (
              <a
                key={vid.id}
                href={vid.bilibiliUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block cursor-pointer group border-4 border-black bg-white rounded-none shadow-[5px_5px_0px_0px_#000] overflow-hidden hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_#3b82f6] transition-all"
              >
                {/* Visual Thumbnail Overlay */}
                <div className={`h-44 ${customBg} border-b-4 border-black relative flex items-center justify-center p-4 overflow-hidden`}>
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] [background-size:16px_16px] opacity-10"></div>
                  
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-black text-white font-mono font-bold border rounded text-[8px] uppercase tracking-wider">
                    {vid.category}
                  </span>

                  <span className="absolute bottom-2 right-2 px-1 bg-black text-white text-[9px] font-mono font-bold rounded">
                    {vid.duration}
                  </span>

                  <div className="text-center p-3 relative z-10 transition-transform duration-300 group-hover:scale-[1.03]">
                    <span className="font-black text-sm text-black bg-white border-2 border-black px-2 py-1 leading-snug inline-block max-w-[200px] shadow-[2px_2px_0_0_#000]">
                      {vid.title}
                    </span>
                  </div>

                  {/* Circle Hover button details */}
                  <div className="absolute inset-0 bg-black/10 flex items-center justify-center opacity-100 transition-all">
                    <div className="w-14 h-14 rounded-full border-4 border-black bg-white group-hover:bg-[#ffde59] shadow-[3px_3px_0_0_#000] flex items-center justify-center group-hover:scale-110 duration-200">
                      <Play className="h-6 w-6 ml-1 text-black fill-black" strokeWidth={2.5} />
                    </div>
                  </div>
                </div>

                {/* Sub title information card */}
                <div className="p-4 space-y-4">
                  <h3 className="font-extrabold text-black group-hover:text-[#3b82f6] text-sm leading-snug line-clamp-2 transition-colors">
                    {vid.title}
                  </h3>
                  <div className="flex justify-between items-center text-[10px] font-mono text-gray-400 font-extrabold border-t border-dashed border-gray-100 pt-2.5">
                    <span>🎬 PLAY COUNT: {vid.views}</span>
                    <span>❤️ LIKES: {vid.likes >= 10000 ? `${(vid.likes / 10000).toFixed(1)}w` : vid.likes}</span>
                  </div>
                </div>
              </a>
            );
          })
        ) : (
          <div className="col-span-full border-4 border-dashed border-gray-300 bg-gray-50 p-12 text-center rounded-2xl space-y-3">
            <X className="mx-auto h-12 w-12 text-gray-400 stroke-[2]" />
            <h3 className="font-bold text-gray-600">未发现匹配视频</h3>
            <p className="text-sm font-mono text-gray-400">换个关键词试试看吧。</p>
          </div>
        )}
      </div>

      {/* Channels Promotion Panel CTA box */}
      <section className="border-4 border-black bg-white p-6 md:p-8 shadow-[6px_6px_0px_0px_#000] rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-xl md:text-2xl font-black text-black">
            想看更多有趣唠嗑内容？
          </h3>
          <p className="text-sm font-mono font-medium text-gray-600 max-w-xl">
            在 <span className="text-[#00f5ff] font-black bg-black px-1.5 py-0.5 rounded shadow-[1.5px_1.5px_0_0_#ff0050] inline-block">抖音 (Douyin)</span> 关注我，不定期更新关于左右脑自博、日常生活抽象脱口秀和 vibe coding 各种好玩的小白知识点！
          </p>
        </div>
        <a
          href="https://douyin.com"
          target="_blank"
          rel="noreferrer"
          className="cursor-pointer shrink-0 text-center inline-flex items-center gap-2 border-3 border-black bg-black text-white hover:bg-yellow-300 hover:text-black px-6 py-3 font-extrabold text-sm shadow-[4px_4px_0px_0px_#00f5ff] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all select-none"
        >
          <span>前往我的 抖音 主页</span>
          <Play size={14} className="fill-[#00f5ff] text-[#ff0050]" />
        </a>
      </section>

      {/* Simulated Premium Bilibili Video Player Modal with Bullet danmaku comments! */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-3xl bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-3xl overflow-hidden flex flex-col max-h-[90vh] animate-[scale-in_0.2s_ease-out]">
            
            {/* Modal header */}
            <div className="bg-[#ffbb00] p-4 border-b-4 border-black flex items-center justify-between relative">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-black border border-black rounded flex items-center justify-center font-sans text-[8px] font-black text-[#00f5ff] shadow-[0.5px_0.5px_0px_#ff0050]">DY</div>
                <span className="font-mono font-black text-xs text-black tracking-widest bg-white border-2 border-black px-2 py-0.5 shadow-[1.5px_1.5px_0_0_#000]">
                  DOUYIN PLAYER / 抽象播放器
                </span>
              </div>
              <button
                onClick={() => setSelectedVideo(null)}
                className="cursor-pointer border-3 border-black bg-white text-black p-1 hover:bg-black hover:text-white shadow-[2px_2px_0_0_#000] hover:shadow-none active:translate-x-[1px] active:translate-y-[1px] transition-all rounded-full"
                title="关闭"
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            </div>

            {/* Video view core screen with animated custom bullet chat flying! */}
            <div className="bg-[#121214] aspect-video border-b-4 border-black relative overflow-hidden select-none select-none">
              
              {/* Flying Danmuku bullets simulation area */}
              <div className="absolute inset-0 z-20 pointer-events-none">
                {bullets.map((b) => (
                  <div
                    key={b.id}
                    className="absolute font-sans font-black text-xs md:text-sm drop-shadow-[1.5px_1.5px_0_rgba(0,0,0,1)] whitespace-nowrap"
                    style={{
                      top: `${b.top}%`,
                      left: '100%',
                      color: b.color,
                      animation: `danmaku-slide 9s linear infinite`,
                      animationDelay: `${b.delay}s`
                    }}
                  >
                    {b.text}
                  </div>
                ))}
              </div>

              {/* Grid paper decorative template underneath for video visualization */}
              <div className="absolute inset-0 bg-[#ffd142]/8 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] z-0 flex items-center justify-center">
                
                {/* Playing simulation visualization graphic */}
                <div className="text-center space-y-4 max-w-md p-4 relative z-10 animate-pulse">
                  <div className="w-16 h-16 rounded-full bg-white border-3 border-black flex items-center justify-center mx-auto shadow-[3px_3px_0_0_#000]">
                    <Play className="h-8 w-8 ml-1 text-black fill-black" strokeWidth={2.5} />
                  </div>
                  <div className="space-y-1">
                    <span className="px-2 py-0.5 bg-yellow-300 text-black text-[10px] font-mono border border-black font-extrabold uppercase">
                      NOW PLAYING / 正在播放
                    </span>
                    <h3 className="text-white text-base md:text-lg font-black tracking-tight leading-snug">
                      {selectedVideo.title}
                    </h3>
                  </div>
                </div>

              </div>

              {/* Bottom stylized Bilibili progress timeline */}
              <div className="absolute bottom-0 inset-x-0 bg-black/60 backdrop-blur-xxs px-4 py-2 flex items-center justify-between text-[10px] font-mono font-bold text-white z-30">
                <div className="flex items-center gap-2 w-full mr-4">
                  <span>01:10</span>
                  <div className="h-2 w-full bg-gray-700/80 rounded-full overflow-hidden border border-black relative">
                    <div className="h-full bg-[#00f5ff] w-2/5"></div>
                  </div>
                  <span>{selectedVideo.duration}</span>
                </div>
                <span>自动弹幕</span>
              </div>
            </div>

            {/* Video detailed metadata cards + Support CTA */}
            <div className="p-5 font-sans space-y-5 bg-white overflow-y-auto">
              <div className="space-y-1 border-b border-gray-100 pb-3">
                <div className="flex gap-2">
                  <span className="px-2 py-0.5 bg-sky-100 text-[#3b82f6] text-[10px] border border-black font-bold">
                    {selectedVideo.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-gray-400">VIEWS: {selectedVideo.views}</span>
                </div>
                <h3 className="font-black text-xl text-black">
                  {selectedVideo.title}
                </h3>
              </div>

              {/* Give complex一键三连 action trigger layout */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50 border-3 border-black p-4 shadow-[3px_3px_0_0_#000]">
                <div className="space-y-1 text-left">
                  <h4 className="font-extrabold text-sm text-black">支持一波UP主！</h4>
                  <p className="text-[11px] font-mono text-gray-500 font-semibold leading-none">
                    一键三连可以让帅气的西门产出更多高质量（沙雕）干货！
                  </p>
                </div>
                
                <div className="flex gap-2 w-full sm:w-auto items-stretch justify-end">
                  {/* Combos CTA to highlight high-interactive details */}
                  <button
                    onClick={handleSupportCombination}
                    className={`cursor-pointer inline-flex items-center gap-1 text-xs font-black border-2 border-black px-3 py-1.5 shadow-[1.5px_1.5px_0_0_#000] active:translate-x-[1px] active:translate-y-[1px] transition-all hover:bg-yellow-300 ${
                      hasLiked && hasCoin && hasFav ? 'bg-pink-100 text-pink-600' : 'bg-white text-black'
                    }`}
                  >
                    🚀 一键三连
                  </button>

                  {/* LIKE */}
                  <button
                    onClick={() => {
                      setHasLiked(!hasLiked);
                      setLikeCount((prev) => (hasLiked ? prev - 1 : prev + 1));
                    }}
                    className={`cursor-pointer border-2 border-black p-1.5 flex items-center justify-center rounded shadow-[1.5px_1.5px_0_0_#000] transition-colors ${
                      hasLiked ? 'bg-pink-500 text-white border-black' : 'bg-white text-black hover:bg-gray-50'
                    }`}
                    title="点赞"
                  >
                    <ThumbsUp size={16} />
                  </button>

                  {/* COIN */}
                  <button
                    onClick={() => setHasCoin(!hasCoin)}
                    className={`cursor-pointer border-2 border-black p-1.5 flex items-center justify-center rounded shadow-[1.5px_1.5px_0_0_#000] transition-colors ${
                      hasCoin ? 'bg-sky-500 text-white border-black' : 'bg-white text-black hover:bg-gray-50'
                    }`}
                    title="投币"
                  >
                    <Database size={16} />
                  </button>

                  {/* FAV */}
                  <button
                    onClick={() => setHasFav(!hasFav)}
                    className={`cursor-pointer border-2 border-black p-1.5 flex items-center justify-center rounded shadow-[1.5px_1.5px_0_0_#000] transition-colors ${
                      hasFav ? 'bg-yellow-400 text-black border-black' : 'bg-white text-black hover:bg-gray-50'
                    }`}
                    title="收藏"
                  >
                    <Star size={16} />
                  </button>
                </div>
              </div>

              {/* Comments details overview */}
              <div className="space-y-2 border-t border-dashed border-gray-100 pt-3 text-xs font-mono font-bold text-gray-500">
                <span className="block text-black font-black uppercase text-[10px] tracking-wide mb-1">
                  💡 STACK DATA / 视频数据
                </span>
                <div className="grid grid-cols-3 gap-2 text-center text-black">
                  <div className="bg-gray-100 border border-black p-2">
                    <div className="text-gray-400 text-[9px] mb-0.5">LIKES</div>
                    <div className="font-black text-sm">
                      {likeCount >= 10000 ? `${(likeCount / 10000).toFixed(1)}w` : likeCount}
                    </div>
                  </div>
                  <div className="bg-gray-100 border border-black p-2">
                    <div className="text-gray-400 text-[9px] mb-0.5">COINS</div>
                    <div className="font-black text-sm">
                      {(() => {
                        const count = hasCoin ? selectedVideo.likes * 2 + 104 : selectedVideo.likes * 2;
                        return count >= 10000 ? `${(count / 10000).toFixed(1)}w` : count;
                      })()}
                    </div>
                  </div>
                  <div className="bg-gray-100 border border-black p-2">
                    <div className="text-gray-400 text-[9px] mb-0.5">FAVS</div>
                    <div className="font-black text-sm">
                      {(() => {
                        const count = selectedVideo.likes + (hasFav ? 1 : 0);
                        return count >= 10000 ? `${(count / 10000).toFixed(1)}w` : count;
                      })()}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom inject CSS rule style for Danmaku moving lines */}
            <style>{`
              @keyframes danmaku-slide {
                0% { transform: translateX(0); }
                100% { transform: translateX(-140vw); }
              }
            `}</style>

          </div>
        </div>
      )}
    </div>
  );
}

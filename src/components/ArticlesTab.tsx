import { Search, ArrowRight, X, Clock, Eye, Share2, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ARTICLES } from '../data';
import { Article } from '../types';

interface ArticlesTabProps {
  selectedArticle: Article | null;
  setSelectedArticle: (article: Article | null) => void;
}

export default function ArticlesTab({ selectedArticle, setSelectedArticle }: ArticlesTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 4;

  // Reset to first page when filtering
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeCategory]);

  // Filter articles based on search query or category
  const filteredArticles = ARTICLES.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory ? art.category === activeCategory : true;
    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(new Set(ARTICLES.map((art) => art.category)));

  // Pagination calculations
  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedArticles = filteredArticles.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Mock click handlers inside article reader
  const handleShare = (art: Article) => {
    alert(`分享连接已复制: ${window.location.origin}/article/${art.id} (这只是模拟实现)`);
  };

  return (
    <div className="space-y-8 py-6 font-sans text-black relative">
      {/* Title & Slogan */}
      <div className="space-y-2 text-center md:text-left">
        <h1 className="text-4xl font-extrabold tracking-tight leading-none text-black flex flex-wrap items-center justify-center md:justify-start gap-3">
          The{' '}
          <div className="relative inline-block px-3 py-1">
            <span className="absolute -inset-1 bg-[#42eba8] border-4 border-black shadow-[3px_3px_0px_0px_#000] -skew-x-3"></span>
            <span className="relative text-black font-black">Journal</span>
          </div>
        </h1>
        <p className="text-sm text-gray-500 font-mono tracking-wide">
          不经常更新的经验贴和碎碎念，总有一款适合你
        </p>
      </div>

      {/* Control Panel (Search with filters) */}
      <div className="space-y-4">
        {/* Search bar container */}
        <div className="relative">
          <input
            type="text"
            placeholder="搜索文章标题或关键词..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border-4 border-black px-6 py-4 rounded-2xl shadow-[4px_4px_0px_0px_#000] text-black font-bold placeholder-gray-400 focus:outline-none focus:ring-0 focus:shadow-[6px_6px_0px_0px_#ff79c6] transition-all"
          />
          <Search className="absolute right-6 top-1/2 -translate-y-1/2 h-6 w-6 text-black stroke-[2.5]" />
        </div>

        {/* Categories checklist capsules */}
        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            onClick={() => setActiveCategory(null)}
            className={`cursor-pointer px-4 py-1.5 border-3 border-black text-sm font-bold transition-all ${
              activeCategory === null
                ? 'bg-black text-white shadow-[2px_2px_0px_0px_#42eba8]'
                : 'bg-white text-black hover:bg-gray-50'
            }`}
          >
            全部 / ALL
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`cursor-pointer px-4 py-1.5 border-3 border-black text-sm font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-black text-white shadow-[2px_2px_0px_0px_#ff79c6]'
                  : 'bg-white text-black hover:bg-gray-50'
              }`}
            >
              # {cat}
            </button>
          ))}
        </div>
      </div>

      {/* List layout of Articles matching screenshots exactly */}
      <div className="space-y-6">
        {paginatedArticles.length > 0 ? (
          paginatedArticles.map((art, index) => {
            // High fidelity cover backgrounds representing local illustration cards
            const covers = [
              'bg-[#ffd142]', // Warm orange/yellow
              'bg-[#bfdf3a]', // Grass
              'bg-[#bfecff]', // Sky
              'bg-[#ffd9eb]', // Rose
              'bg-[#dad3fc]'  // Violet
            ];
            const coverColor = art.coverColor || covers[(startIndex + index) % covers.length];

            const isNoLink = !art.url;

            return (
              <div
                key={art.id}
                onClick={() => {
                  if (!isNoLink && art.url) {
                    window.open(art.url, '_blank', 'noopener,noreferrer');
                  }
                }}
                className={`block grid grid-cols-1 md:grid-cols-12 border-4 border-black bg-white rounded-2xl shadow-[6px_6px_0px_0px_#000] overflow-hidden transition-all group ${
                  isNoLink 
                    ? 'cursor-default' 
                    : 'cursor-pointer hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px]'
                }`}
              >
                {/* Left decorative grid picture card */}
                <div className={`md:col-span-4 h-48 md:h-full ${coverColor} border-b-4 md:border-b-0 md:border-r-4 border-black relative flex items-center justify-center p-6 overflow-hidden`}>
                  {/* Grid papers */}
                  <div className="absolute inset-0 bg-[radial-gradient(#000000_1.5px,transparent_1.5px)] [background-size:16px_16px] opacity-15"></div>
                  
                  {/* Decorative book stack inside vector */}
                  <div className={`text-center relative z-10 transition-transform duration-300 ${!isNoLink && 'group-hover:scale-105'}`}>
                    <span className="text-5xl drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
                      {art.emoji || '📚'}
                    </span>
                    <div className="mt-2 font-mono text-[10px] font-black uppercase tracking-widest text-black bg-white border-2 border-black px-2 py-0.5 shadow-[1.5px_1.5px_0_0_#000]">
                      STORY {startIndex + index + 1}
                    </div>
                  </div>
                </div>

                {/* Right text summary block */}
                <div className="md:col-span-8 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 bg-black text-white text-[10px] font-mono font-bold tracking-wider uppercase">
                        {art.category}
                      </span>
                      {isNoLink && (
                        <span className="px-2 py-0.5 bg-yellow-200 border-2 border-black text-black text-[9px] font-black tracking-wider uppercase shadow-[1px_1px_0_0_#000] animate-pulse">
                          敬请期待
                        </span>
                      )}
                      <span className="text-xs font-mono font-bold text-gray-400 flex items-center gap-1">
                        <Clock size={12} /> {art.date}
                      </span>
                    </div>
                    <h3 className={`text-xl font-bold font-sans text-black transition-colors line-clamp-1 ${isNoLink ? '' : 'group-hover:text-pink-600'}`}>
                      {art.title}
                    </h3>
                    <p className="text-gray-700 font-mono text-sm line-clamp-2 leading-relaxed">
                      {art.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-dashed border-gray-100">
                    <div className="flex gap-4 text-xs font-mono font-semibold text-gray-400">
                      <span>👁️ {art.views} views</span>
                      <span>⏱️ 预计阅读 {art.readTime}</span>
                    </div>
                    
                    {isNoLink ? (
                      <span className="bg-gray-100 text-gray-500 border-2 border-dashed border-gray-400 px-3 py-1.5 text-xs font-black font-sans shadow-[2.5px_2.5px_0_0_#000] rotate-1 select-none">
                        敬请期待
                      </span>
                    ) : (
                      <button className="cursor-pointer border-3 border-black bg-white hover:bg-black rounded-full p-2 h-10 w-10 flex items-center justify-center shadow-[2.5px_2.5px_0_0_#000] hover:text-white hover:shadow-none transition-all">
                        <ArrowRight size={18} className="stroke-[2.5]" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="border-4 border-dashed border-gray-300 bg-gray-50 p-12 text-center rounded-2xl space-y-3">
            <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="font-bold text-gray-600">没有找到相关文章</h3>
            <p className="text-sm font-mono text-gray-400">试试其他检索词或者查看全部栏目吧！</p>
          </div>
        )}
      </div>

      {/* Styled Neo-Brutalist Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_#000] gap-4">
          <div className="text-xs sm:text-sm font-mono font-black text-black">
            第 <span className="bg-[#42eba8] border-2 border-black px-2 py-0.5 shadow-[1.5px_1.5px_0px_0px_#000]">{currentPage}</span> 页 / 共 {totalPages} 页 (显示 {filteredArticles.length} 篇中的第 {startIndex + 1} - {Math.min(startIndex + ITEMS_PER_PAGE, filteredArticles.length)} 篇)
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className={`cursor-pointer inline-flex items-center gap-1 border-3 border-black px-3 py-1.5 font-black text-xs shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000] transition-all ${
                currentPage === 1 
                  ? 'bg-gray-100 text-gray-400 opacity-50 cursor-not-allowed shadow-none active:translate-x-0 active:translate-y-0' 
                  : 'bg-white hover:bg-black hover:text-white'
              }`}
            >
              <ChevronLeft size={14} strokeWidth={2.5} />
              <span>上一页 / PREV</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`cursor-pointer w-8 h-8 flex items-center justify-center border-3 border-black font-black text-xs shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000] transition-all ${
                  currentPage === pageNum
                    ? 'bg-yellow-300 text-black shadow-[1px_1px_0px_0px_#000]'
                    : 'bg-white hover:bg-black hover:text-white'
                }`}
              >
                {pageNum}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`cursor-pointer inline-flex items-center gap-1 border-3 border-black px-3 py-1.5 font-black text-xs shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000] transition-all ${
                currentPage === totalPages 
                  ? 'bg-gray-100 text-gray-400 opacity-50 cursor-not-allowed shadow-none active:translate-x-0 active:translate-y-0' 
                  : 'bg-white hover:bg-black hover:text-white'
              }`}
            >
              <span>下一页 / NEXT</span>
              <ChevronRight size={14} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      )}

      {/* Embedded Reading Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-2xl bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-3xl overflow-hidden flex flex-col max-h-[85vh] animate-[scale-in_0.2s_ease-out]">
            
            {/* Modal sticky top banner header */}
            <div className="bg-[#42eba8] p-4 border-b-4 border-black flex items-center justify-between relative">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-400 border border-black inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-400 border border-black inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-sky-400 border border-black inline-block"></span>
                <span className="ml-2 font-mono font-black text-xs uppercase text-black tracking-widest bg-white border-2 border-black px-2 py-0.5 shadow-[1.5px_1.5px_0_0_#000]">
                  READER MODE / 墨墨阅读
                </span>
              </div>
              <button
                onClick={() => setSelectedArticle(null)}
                className="cursor-pointer border-3 border-black bg-white text-black p-1 hover:bg-black hover:text-white shadow-[2px_2px_0_0_#000] hover:shadow-none active:translate-x-[1px] active:translate-y-[1px] transition-all rounded-full"
                title="关闭"
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            </div>

            {/* Modal scrollable core text body */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 text-black select-text">
              {/* Cover intro strip */}
              <div className="space-y-3 border-b-4 border-blackpb-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 bg-yellow-300 text-black text-xs font-bold border-2 border-black">
                    {selectedArticle.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-gray-500">
                    发布日期: {selectedArticle.date}
                  </span>
                  <span className="text-xs font-mono font-bold text-gray-500">•</span>
                  <span className="text-xs font-mono font-bold text-gray-500">
                    预计字数 / 时间: {selectedArticle.readTime}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3.5xl font-black font-sans leading-tight">
                  {selectedArticle.title}
                </h2>
              </div>

              {/* Rich contents renderer */}
              <article className="prose max-w-none text-gray-800 font-sans text-sm md:text-base leading-relaxed space-y-4">
                {selectedArticle.content.split('\n\n').map((para, idx) => {
                  if (para.startsWith('# ')) {
                    return null; // hide duplicate heading
                  }
                  if (para.startsWith('> ')) {
                    return (
                      <blockquote key={idx} className="border-l-4 border-black pl-4 py-2 bg-yellow-50 border-3 border-black/15 font-mono p-4 rounded text-black font-bold">
                        {para.replace('> ', '')}
                      </blockquote>
                    );
                  }
                  return (
                    <p key={idx} className="font-medium">
                      {para}
                    </p>
                  );
                })}
              </article>
            </div>

            {/* Modal bottom sharing buttons action bar */}
            <div className="p-4 bg-gray-50 border-t-4 border-black flex items-center justify-between text-xs font-mono font-bold text-gray-500">
              <span className="flex items-center gap-1">
                <Eye size={12} /> {selectedArticle.views} 人读过
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleShare(selectedArticle)}
                  className="cursor-pointer inline-flex items-center gap-1.5 border-2 border-black bg-white text-black px-3 py-1.5 shadow-[2px_2px_0_0_#000] hover:translate-x-[-1px] hover:-translate-y-[-1px] hover:shadow-[3.5px_3.5px_0_0_#000] active:translate-x-[1px] active:translate-y-[1px] transition-all"
                >
                  <Share2 size={12} /> 分享
                </button>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="cursor-pointer border-2 border-black bg-black text-white px-4 py-1.5 hover:bg-yellow-300 hover:text-black transition-colors"
                >
                  我知道了
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
